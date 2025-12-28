require('dotenv').config();
const JWT= require('jsonwebtoken');

const generateToken = (user) => {
    const token = JWT.sign({_id: user._id, Email: user.Email, Role: user.Role}, process.env.JWT_KEY, {expiresIn: '1h'});
    return token;
}

const verifyToken = (req, res, next) => {
    try{
        //get the token from cookies and verify it
        const token = req.cookies?.token
        if(!token){
            return res.status(401).json({message: 'No token provided, Please login first'});
        }

        //Decode the token
        const decoded = JWT.verify(token, process.env.JWT_KEY);
        //set the user to the decoded token
        req.user = decoded;
        next();   
    }
    catch(err){
        return res.status(401).json({message: 'Invalid token', err});
    }
}

const AllowRole = (...roles) => {
    return (req, res, next) => {    
    if(!req.user||!roles.includes(req.user.Role)){
        return res.status(401).json({message: 'You are not authorized to access this route'});
    }
    next();
}

}

module.exports = { generateToken, verifyToken, AllowRole };