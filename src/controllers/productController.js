const { getDatabase } = require('../config/database');

const getAllProducts = async (req, res, next) => {
    try {
        const db = await getDatabase();
        const products = await db.all('SELECT * FROM products');
        res.json({
            status: "success",
            results: products.length,
            data: products
        });
    } catch (error) {
        next(error); // 🔥 chuyển lỗi sang trạm errorHandler
    }
};

module.exports = { getAllProducts };