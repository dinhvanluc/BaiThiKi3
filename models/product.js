const mongoose = require('mongoose');


const productSchema = new mongoose.Schema({
ProductCode: { type: String, required: true, trim: true },
ProductName: { type: String, required: true, trim: true },
ProductDate: { type: Date, required: false },
ProductOriginPrice: { type: Number, required: false },
Quantity: { type: Number, required: true, default: 0 },
ProductStoreCode: { type: String, required: true, trim: true }
}, { timestamps: true });


module.exports = mongoose.model('Product', productSchema);