const validTask = async(req,res,next)=>{

    const {title,description,status,priority} = req.body;

    if(!title || !description || !status || !priority){
        return res.status(400).json({
            success:flase,
            messaage:"All tasks are required"
        });

        next();
    }
}

const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;  //When the frontend sends a request to a protected route, it sends the JWT token in the request headers.

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: "Access denied. No token provided"
            });
        }

        const token = authHeader.split(' ')[1];  //now we have extracted only the JWT token.

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = {verifyToken,validTask};