import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ["men", "female", "kids"],
        required: true
    },
    subCategory: {
        type: String,
        enum: ["topwear","bottomwear","winterwear"],
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    sizes: {
        type: [String],
        required: true
    }, 
    bestSeller: {
        type: Boolean
    },
    image: [String],
    date: {
        type: Date,
        default: Date.now
    }
})

const productModel = mongoose.model('Product', productSchema);
export default productModel;