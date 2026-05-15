import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['seller', 'buyer'],
        default: 'buyer'
    },
    addToCart:
        [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product"
        }]
    ,
    order: [
        {
            item: {
                type: mongoose.Schema.Types.ObjectId, ref: "Product"
            },
            status: {
                type: String,
                enum: ["pending", "onTheWay", "completed"],
                default: "pending"
            }
        }
    ]
})

const userModel = mongoose.model('User', userSchema);
export default userModel;