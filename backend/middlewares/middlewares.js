const jwt = require('jsonwebtoken');
const JWT_SECRET = require('../config');

const authMidlleware = (req,res,next) => {
    try{
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(403).json({});
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.userId = decoded.userId || decoded.UserId;

        next();
    } catch (err) {
        return res.status(403).json({});
    }
    }

    catch(err){
        return res.status(400).send("Invalid token");
    }
};

module.exports = authMidlleware;