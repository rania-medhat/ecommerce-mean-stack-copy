const User=require('../Models/user.model');
const jwt=require('jsonwebtoken');

exports.register = (role) => async (req, res) => {
    try {
        let { name, email, phone, password } = req.body;
        email = email?.toLowerCase();
        const user = await User.create({ name, email, phone, password, role });
        res.status(201).json({ message: 'registered', data: user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ error: 'email and password are required' });

        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ error: 'wrong email' });

        const isCorrect = await user.correctPassword(password);
        if (!isCorrect) return res.status(401).json({ error: 'wrong password' });

        const token = jwt.sign({ name: user.name, id: user._id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRESIN,
        });

        return res.status(200).json({ message: 'logged in', token });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

exports.getAllUsers=async (req ,res)=>{
const users=await User.find().select('-password')
res.status(200).json(users)
}