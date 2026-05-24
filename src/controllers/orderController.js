const { getDatabase } = require('../config/database');
const AIService = require('../services/aiService');

const createOrder = async (req, res, next) => {
    try {
        const { contractorName, siteAddress, productId, quantity } = req.body;
        const db = await getDatabase();

        // Kiểm tra xem ID thép có trong kho không
        const product = await db.get('SELECT * FROM products WHERE id = ?', productId);
        if (!product) {
            // Chủ động tạo lỗi nghiệp vụ (Business Error) nếu sai mã hàng
            const err = new Error("Mã sản phẩm thép (SKU) không tồn tại trên hệ thống!");
            err.statusCode = 404;
            return next(err); // Bắn thẳng về trạm xử lý lỗi tập trung
        }

        const totalPrice = product.price * quantity;
        const aiInsights = await AIService.analyzeMarketAndOrder(product.name, quantity);

        await db.run(
            `INSERT INTO orders (contractorName, siteAddress, productName, quantity, totalPrice, aiInsights) VALUES (?, ?, ?, ?, ?, ?)`
            , [contractorName, siteAddress, product.name, quantity, totalPrice, aiInsights]
        );

        res.status(201).json({
            status: "success",
            message: "Transaction processed successfully",
            transactionDetails: { 
                client: contractorName, 
                sku: product.name, 
                volume: quantity, 
                financialTotal: totalPrice 
            },
            aiAnalytics: aiInsights
        });
    } catch (error) {
        next(error); // Bắn lỗi hệ thống (như lỗi DB, lỗi phân tích AI) về trạm errorHandler
    }
};

module.exports = { createOrder };