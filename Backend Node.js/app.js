const dotenv=require('dotenv');
dotenv.config();
const port=process.env.PORT;
const express=require('express');
const app=express();
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

//cors
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true,
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

const connectDB = require('./configurations/mongodb.config');

// Setup routes
app.use('/uploads',express.static('uploads'))
app.use('/api', require('./Routes/user.routes'));
app.use('/api/address', require('./Routes/address.routes'));
app.use('/api/product',require('./Routes/product.routes'));
app.use('/api/category',require('./Routes/category.routes'));
app.use('/api/cart',require('./Routes/cart.routes'));
app.use('/api/order',require('./Routes/order.routes'));
app.use('/api/payment',require('./Routes/payment.routes'));
app.use('/api/purchase',require('./Routes/purchase.routes'));
app.use('/api/report',require('./Routes/report.routes'));

// Connect to DB and start server
connectDB().then(() => {
  app.listen(port, () =>
    console.log(`Server running on port ${port}`)
  );
}).catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});


