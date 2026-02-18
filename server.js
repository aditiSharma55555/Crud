const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const Signup = require('./models/signup.model');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());


// ✅ GET ALL USERS
app.get('/api/signup', async (req, res) => {

    try {

        const user = await Signup.find();

        if(user.length === 0){
            return res.status(404).json({ message: "No user found" });
        }

        res.status(200).json({ user });

    }
    catch(error){

        res.status(500).json({
            message: "Error fetching users",
            error: error.message
        });

    }

});



// ✅ POST USER
app.post('/api/signup', async (req, res) => {

    try{

        const newUser = await Signup.create(req.body);

        res.status(201).json(newUser);

    }
    catch(error){

        res.status(500).json({
            message: error.message
        });

    }

});



/* ================= PASTE HERE ================= */


// ✅ GET USER BY ID

app.get('/api/signup/:id', async (req, res) => {

    try{

        const user = await Signup.findById(req.params.id);

        res.status(200).json(user);

    }
    catch(error){

        res.status(500).json({
            message: error.message
        });

    }

});



// ✅ UPDATE USER

app.put('/api/signup/:id', async (req, res) => {

    try{

        const user = await Signup.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(user);

    }
    catch(error){

        res.status(500).json({
            message: error.message
        });

    }

});



// ✅ DELETE USER

app.delete('/api/signup/:id', async (req, res) => {

    try{

        await Signup.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "User deleted successfully"
        });

    }
    catch(error){

        res.status(500).json({
            message: error.message
        });

    }

});


/* ================= END PASTE ================= */



// ✅ MongoDB Connection

mongoose.connect(process.env.MONGO_DB_URI)
.then(() => {

    console.log("Connected to MongoDB");

})
.catch((error) => {

    console.error("Error connecting to MongoDB:", error);

});



// ✅ Start Server

app.listen(PORT, () => {

    console.log(`Server is running on port ${PORT}`);

});



