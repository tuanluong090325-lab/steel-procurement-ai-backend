const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/api');
const errorHandler = require('./config/errorHandler'); // 🔥 Import trạm xử lý lỗi

const app = express();
app.use(cors());
app.use(express.json());

// Định tuyến API các luồng chạy
app.use('/api', apiRoutes);

// 🔥 ĐẶT Ở CUỐI CÙNG: Trạm hứng lỗi tập trung toàn hệ thống
app.use(errorHandler);

module.exports = app;