require("dotenv").config();

const connectDB = require("../config/db");
const app = require("./app");

const PORT = process.env.PORT || 7000;

const startServer = async()=>{
    try{
        await connectDB();

        app.listen(PORT,()=>{
            console.log("Server is running Successfully");
        });

    }
    catch(error){
        console.log(error.message);
        process.exit(1);
    }
};

startServer();