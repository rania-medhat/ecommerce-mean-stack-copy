//before any route needs role token
const User = require('../Models/user.model');

exports.authorize = (...allowedroles) => (req, res, next) => {
    try {
        if (!req.user) return res.status(401).json({ message: 'unauthenticated' });
        if (allowedroles.includes(req.user.role)) return next();
        return res.status(403).json({ message: 'access denied invalid user role' });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};