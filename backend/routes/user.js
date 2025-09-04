const express = require('express');
const router = express.Router();
const zod = require('zod');
const { User, Account } = require('../database/db');
const jwt = require('jsonwebtoken');
const JWT_SECRET = require('../config');
const bcrypt= require('bcrypt');
const authMidlleware = require('../middlewares/middlewares');

const signUpSchema = zod.object({
    userName : zod.string().email(),
    firstName : zod.string(),
    lastName:zod.string(),
    password : zod.string()
});

const updateSchema = zod.object({
    userName : zod.string().email(),
    firstName : zod.string(),
    lastName : zod.string(),
    password : zod.string()
});

const singInSchema = zod.object({
    userName : zod.string().email(),
    password : zod.string()
});


router.post("/signUp", async(req,res) => {

    const { success } = signUpSchema.safeParse(req.body)
    if (!success) {
        return res.status(411).json({
            message: "Email already taken / Incorrect inputs"
        })
    }

    const existingUser = await User.findOne({
        username: req.body.userName
    })

    if (existingUser) {
        return res.status(411).json({
            message: "Email already taken/Incorrect inputs"
        })
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    console.log(hashedPassword)

    const user = await User.create({
        userName: req.body.userName,
        password: hashedPassword,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
    })
    const userId = user._id;

    await Account.create({
        userId,
        balance: 1 + Math.random() * 10000
    })

    const token = jwt.sign({
        userId
    }, JWT_SECRET);

    res.json({
        message: "User created successfully",
        token: token
    })
});


router.put("/", authMidlleware, async(req,res) => {
    const { userName, Newpassword, NewlastName, NewfirstName} = req.body;

    const {success} = updateSchema.safeParse(req.body);

    if(!success){
        return res.status(404).json({
            message : "user doesnt exist"
        });
    }

    const user = User.findOne({userName});

    if(!user){
  return res.status(404).send("User doesnt exist");
    }

    const hashedPassword = user.password;
    if(Newpassword){
        hashedPassword = await bcrypt.hash(Newpassword,10);
    }

    await User.updateOne({userName}, {
         $set : {
            firstName : NewfirstName,
            lastName : NewlastName,
            password : hashedPassword
         }
    });

    res.status(200).json({
        message : "Updated Successfully"
    })
});

router.get("/bulk", async(req,res) => {
    const filter = req.query.filter || "";

    const users = await User.find({
        $or : [{
        firstName : {
            "$regex" : filter
        }
        },
    {
        lastName : {
            "$regex" : filter
        }
    }]
    });

    res.json({
        user : users.map(user => ({
                userName : user.userName,
                firstName : user.firstName,
                lastName : user.lastName,
                _id : user._id
        }))
    })
});


router.post('/signIn', async(req,res) => {
     const { userName, password } = req.body;
    const {success} = singInSchema.safeParse({userName,password});

    if(!success){
        return res.status(411).json({
            message : " Incorrect iputs"
        })
    }
    
    const user = await User.findOne({
        userName : userName
    });
    
    if(user){
        const token = jwt.sign({userId : user._id}, JWT_SECRET);
        return res.json({token : token});
    }
     else {
    return res.status(401).json({ message: "Invalid username or password" });
  }
})

module.exports = router;