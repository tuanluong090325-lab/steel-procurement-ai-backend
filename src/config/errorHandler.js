// Trạm xử lý lỗi tập trung toàn bộ Enterprise
const errorHandler = (err, req, res, next) => {
    // 1. Ghi log chi tiết ra console của Server để Dev theo dõi vết lỗi
    console.error(`❌ [Enterprise Error Log]: ${err.stack}`);

    // 2. Định nghĩa mã lỗi và thông báo chuẩn hóa (Mặc định là 500 nếu lỗi lạ)
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error - Hệ thống gặp sự cố ngoài ý muốn";

    // 3. Trả về cấu trúc JSON sạch sẽ, không làm lộ code Backend ra ngoài
    res.status(statusCode).json({
        status: "error",
        statusCode: statusCode,
        message: message,
        timestamp: new Date()
    });
};

module.exports = errorHandler;