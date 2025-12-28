require("dotenv").config();
const mongoose = require("mongoose");

const port = process.env.Port || 3000;

const connectDB = async (app) => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        .then(()=>{
            console.log("MongoDB connected successfully")
            app.listen(port, () => {
                console.log(`Server is running on port ${port}`);
            })
        }   
        )
        .catch((err) => {  
            console.log("MongoDB connection failed", err);
        });
    }
    catch(err){
        console.log("Error:", err);
    }}

module.exports = connectDB;