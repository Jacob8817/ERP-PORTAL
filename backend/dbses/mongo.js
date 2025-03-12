const mongoose = require('mongoose')


const uri = 'mongodb://localhost:3000/datastudent';


const connectDB=async() => {
    await mongoose.connect(uri, {
    
    }).then(() => {
        console.log('Connected to Mongo');
    }).catch((err) => {
        console.error('Error connecting to Mongo', err);
    });
    
}
module.exports = connectDB 