const Purchase=require('../Models/purchase.model');
const mongoose=require('mongoose');

exports.getSalesReport = async (req, res) => {
  const { startDate, endDate } = req.query;

  const matchStage = {};
  if (startDate || endDate) {
    matchStage.purchasedAt = {};
    if (startDate) matchStage.purchasedAt.$gte = new Date(startDate);
    if (endDate) matchStage.purchasedAt.$lte = new Date(endDate);
  }

  const summary = await Purchase.aggregate([
    { $match: matchStage },

    // join order
    {
      $lookup: {
        //mongo
        from: 'orders',
        //attr in purchase
        localField: 'order',
        foreignField: '_id',
        as: 'order'
      }
    },
    { $unwind: '$order' },

    // explode items
    { $unwind: '$order.items' },

    // join product
    {
      $lookup: {
        //mongo
        from: 'products',
        //attr in purchase
        localField: 'order.items.product',
        foreignField: '_id',
        as: 'product'
      }
    },
    { $unwind: '$product' },

    // compute totals
    {
      $addFields: {
        totalPrice: {
          $multiply: [
            '$order.items.priceAtPurchase',
            '$order.items.quantity'
          ]
        },
        quantity: '$order.items.quantity'
      }
    },

    {
      $facet: {
        overAllStat: [
          {
            //table
            $group: {
              _id: null,
              totalSalesAmount: { $sum: '$totalPrice' },
              totalQuantitySold: { $sum: '$quantity' },
              totalPurchases: { $addToSet: '$order._id' }
            }
          },
          {
            $addFields: {
              totalPurchases: { $size: '$totalPurchases' }
            }
          }
        ],

        topProducts: [
          {
            $group: {
              _id: '$product._id',
              name: { $first: '$product.name' },
              revenue: { $sum: '$totalPrice' },
              quantitySold: { $sum: '$quantity' },
              imgURL: { $first: '$product.imgURL' }
            }
          },
          //desc
          { $sort: { revenue: -1 } },
          { $limit: 5 }
        ],

        salesByUser: [
          {
            $group: {
              _id: '$user',
              totalSpent: { $sum: '$totalPrice' },
              totalQuantity: { $sum: '$quantity' },
              totalPurchases: { $addToSet: '$order._id' }
            }
          },
          {
            $addFields: {
              totalPurchases: { $size: '$totalPurchases' }
            }
          },
          //desc
          { $sort: { totalSpent: -1 } },
          { $limit: 5 }
        ],

        monthlySales: [
          {
            $group: {
              _id: {
                year: { $year: '$purchasedAt' },
                month: { $month: '$purchasedAt' }
              },
              totalRevenue: { $sum: '$totalPrice' },
              quantity: { $sum: '$quantity' }
            }
          },
          {
            $sort: {
                //asc
              '_id.year': 1,
              '_id.month': 1
            }
          }
        ]
      }
    }
  ]);

  res.status(200).json({
    message: `sales report from ${startDate} to ${endDate}`,
    data: summary
  });
};
