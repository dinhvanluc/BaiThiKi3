const express = require('express');
const router = express.Router();
const Product = require('../models/product');
// GET "/" -> render giao diện danh sách sản phẩm
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ ProductStoreCode: -1 }).lean();
        res.render('index', { products });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading products");
    }
});

// Hàm parse ngày dd/mm/yyyy
function parseDateDDMMYYYY(str) {
    if (!str) return null;
    const [dd, mm, yyyy] = str.split('/');
    return new Date(`${yyyy}-${mm}-${dd}`);
}

/* ============================================================
   API ROUTES
============================================================ */

// GET /api/products -> lấy danh sách
router.get('/api/products', async (req, res) => {
    try {
        const list = await Product.find().lean();
        res.json({ success: true, products: list });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
});

// GET /api/products/:id -> lấy 1 sản phẩm
router.get('/api/products/:id', async (req, res) => {
    try {
        const doc = await Product.findById(req.params.id).lean();
        if (!doc) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, product: doc });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST /api/products -> tạo sản phẩm
router.post('/api/products', async (req, res) => {
    try {
        const body = req.body;

        const p = new Product({
            ProductCode: body.ProductCode,
            ProductName: body.ProductName,
            ProductDate: body.ProductDate
                ? new Date(body.ProductDate)
                : parseDateDDMMYYYY(body.ProductDateString),
            ProductOriginPrice: body.ProductOriginPrice,
            Quantity: body.Quantity,
            ProductStoreCode: body.ProductStoreCode
        });

        await p.save();
        res.status(201).json({ success: true, product: p });
    } catch (err) {
        console.error(err);
        res.status(400).json({ success: false, error: err.message });
    }
});

// PUT /api/products/:id -> cập nhật
router.put('/api/products/:id', async (req, res) => {
    try {
        const body = req.body;
        const id = req.params.id;

        const update = {
            ProductCode: body.ProductCode,
            ProductName: body.ProductName,
            ProductDate: body.ProductDate
                ? new Date(body.ProductDate)
                : parseDateDDMMYYYY(body.ProductDateString),
            ProductOriginPrice: body.ProductOriginPrice,
            Quantity: body.Quantity,
            ProductStoreCode: body.ProductStoreCode
        };

        const doc = await Product.findByIdAndUpdate(id, update, { new: true });
        if (!doc) return res.status(404).json({ success: false, message: 'Not found' });

        res.json({ success: true, product: doc });
    } catch (err) {
        console.error(err);
        res.status(400).json({ success: false, error: err.message });
    }
});

// DELETE /api/products/:id
router.delete('/api/products/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const doc = await Product.findByIdAndDelete(id);
        if (!doc) return res.status(404).json({ success: false, message: 'Not found' });

        res.json({ success: true, deletedId: id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
});

/* ============================================================
   WEB ROUTES (form submit)
============================================================ */

// POST /products -> form submit tạo sản phẩm
router.post('/products', async (req, res) => {
    try {
        const body = req.body;

        const p = new Product({
            ProductCode: body.ProductCode,
            ProductName: body.ProductName,
            ProductDate: parseDateDDMMYYYY(body.ProductDate),
            ProductOriginPrice: body.ProductOriginPrice
                ? Number(body.ProductOriginPrice.replace(/\./g, '').replace(/,/g, '.'))
                : null,
            Quantity: body.Quantity ? parseInt(body.Quantity, 10) : 0,
            ProductStoreCode: body.ProductStoreCode
        });

        await p.save();
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(400).send('Error creating product: ' + err.message);
    }
});

// DELETE từ giao diện web /products/:id
router.delete('/products/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const doc = await Product.findByIdAndDelete(id);
        if (!doc) return res.status(404).json({ success: false, message: 'Not found' });

        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
