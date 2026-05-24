const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const orderController = require('../controllers/orderController');
const authController = require('../controllers/authController');
const jwt = require('jsonwebtoken');

// 🛡️ LỚP PHÒNG THỦ MIDDLEWARE: Kiểm tra thẻ bài Token của nhà thầu trước khi cho vào hệ thống
const protect = (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    // Kiểm tra xem người dùng có gửi kèm Token lên không
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ 
            status: "unauthorized", 
            message: "Hành động bị chặn đứng! Bạn thiếu thẻ bài Token bảo mật để truy cập API này." 
        });
    }

    try {
        // Cắt chuỗi để lấy phần mã Token đứng sau chữ "Bearer "
        const token = authHeader.split(' ')[1];
        
        // Giải mã và kiểm tra chữ ký Token bằng chìa khóa bí mật của Server
        const decoded = jwt.verify(token, authController.JWT_SECRET);
        
        req.user = decoded; // Lưu thông tin user đã xác thực vào request để dùng cho tầng sau
        next(); // Token xịn! Cho phép đi tiếp vào tầng xử lý logic đặt hàng và gọi AI
    } catch (error) {
        res.status(401).json({ status: "unauthorized", message: "Thẻ bài Token không hợp lệ hoặc đã hết hạn!" });
    }
};

// Cổng API công khai - Ai vào xem cũng được (Public Endpoints)
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.get('/products', productController.getAllProducts);

// Cổng API bảo mật cao - Bắt buộc phải mang thẻ bài đi qua chốt `protect` (Protected Endpoints)
router.post('/orders', protect, orderController.createOrder);

module.exports = router;