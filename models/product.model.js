const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true,
    },

    quantity: {
        type: Number,
        required: true,
        default: 0
    }

    },{
        //at which time the product was created and updated it save this data
        timestamps: true,
    }
);