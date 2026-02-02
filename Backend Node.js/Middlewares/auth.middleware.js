const jwt = require('jsonwebtoken');
const User = require('../Models/user.model');

exports.authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'no token provided' });
        }

        const token = authHeader.split(' ')[1];
        let decoded;
        try {
            //register data
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            return res.status(403).json({ error: 'invalid token' });
        }

        const userId = decoded.id || decoded.userId || decoded._id;
        if (!userId) return res.status(403).json({ error: 'invalid token payload' });

        const user = await User.findById(userId).select('-password');
        if (!user) return res.status(401).json({ error: 'user not found' });

        req.user = user;
        return next();
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};