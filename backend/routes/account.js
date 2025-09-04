const express = require('express');
const authMidlleware = require('../middlewares/middlewares');
const { Account } = require('../database/db');
const { default: mongoose } = require('mongoose');
const app = express();
const router = express.Router();


router.get("/balance",authMidlleware, async(req,res) => {
          try {
             
    const account = await Account.findOne({ userId: req.userId });

    
    if (!account) {
      return res.status(404).json({ error: "Account not found" });
    }

    return res.json({
      balance: account.balance,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});


router.post("/transfer", authMidlleware, async(req,res) => {
    const session = await mongoose.startSession();

    session.startTransaction();

    const {amount, to} = req.body;

    const account = await Account.findOne({userId : req.userId}).session(session);


    if(!account || account.balance < amount) {
        await session.abortTransaction();
        return res.status(400).json({
            message : "Insufficient balance"
        });
    }
    
    const toAccount = await Account.findOne({userId : to}).session(session);
    
    if(!toAccount){
        await session.abortTransaction();
    return res.status(400).json({
            message : "Invalid Account"
        });
    }

    await Account.updateOne({userId : req.userId}, {$inc : {balance : -amount}}).session(session);
    await Account.updateOne({userId: to},{$inc:{balance:amount}}).session(session);
    
    await session.commitTransaction();
    res.json({
            message : "Transfer successful"
    });
});
    module.exports = router;