const mongoose = require('mongoose');
const { string, number } = require('zod');


let connection_url = "mongodb+srv://abhisheksoni2002feb:aNBqrEjrbR7TA8EO@cluster0.le7bgpw.mongodb.net/paytm";

mongoose.connect(connection_url);


//mongoose scehma 
const userSchema = new mongoose.Schema({
    userName: {
        type : String,
        required : true
    },
    firstName :{
    type :String,
    required : true
    },
    lastName : {
        type : String,
        required : true
    },
    password : {
        type : String,
        required : true
    } 
});


const accountScehma = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required :true
    },
    balance : {
        type : Number,
        required : true
    }
});


const User = mongoose.model('User',userSchema);
const Account = mongoose.model('Account', accountScehma);

module.exports = {
    User,
    Account
}