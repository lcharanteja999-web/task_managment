const mongoose = require("mongoose");

const connectDB = async(req,res)=>{

    try{
        const mongoUri = process.env.MONGODB_URI;

        if(!mongoUri){
            throw new Error("Invalid mongo creadentials");
        }

        await mongoose.connect(mongoUri);
        console.log("MongoDB connected Successfully");
    }
    catch(error){
        console.log("Database connection failed",error.message);
        process.exit(1);
    }
    
};

module.exports = connectDB;