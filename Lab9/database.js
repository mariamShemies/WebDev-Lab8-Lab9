import mongoose  from "mongoose";

const url ='mongodb://localhost:27017/lab9';



const databaseConnect = async () => {
    try {
        await mongoose.connect(url);
        console.log("Successful Connection to MongoDB");
    } catch (error) {
        console.log(error);
    }
};

export default databaseConnect;