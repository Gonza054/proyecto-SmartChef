const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.user = await User.findById(decoded.userId).select('-password');
            
            next();
        } catch (error) {
            return res.status(401).json({ success: false, message: 'No autorizado, token inválido' });
        }
    }

    if (!token) {
        return res.status(401).json({ success: false, message: 'No autorizado, no hay token' });
    }
};