import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config(); // Load environment variables

 const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            // useNewUrlParser: true, // Deprecated in Mongoose 6+
            // useUnifiedTopology: true, // Deprecated in Mongoose 6+
            // useCreateIndex: true, // Deprecated in Mongoose 6+
            // useFindAndModify: false // Deprecated in Mongoose 6+
        });
        const connection = mongoose.connection;
        connection.on('connected', ()=>{
            console.log('Database connected  successfully')
        })  
        
        connection.on('error', (error)=>{
            console.log(`error occurred during connection as ${error}`)
        })
        // console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.log(`Error occurred' , ${error.message}`);
        //process.exit(1); // Exit process with failure
    }
};

export default connectDB;


