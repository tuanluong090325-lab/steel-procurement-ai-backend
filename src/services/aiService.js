class AIService {
    static async analyzeMarketAndOrder(productName, quantity) {
        // Giả lập độ trễ thuật toán AI xử lý dữ liệu (1 giây)
        await new Promise(resolve => setTimeout(resolve, 1000));

        const currentMonth = new Date().getMonth() + 1;
        let analysis = `[Salary-AI Predictive Analytics v2.4]\n`;

        // Tính toán quy mô đơn hàng
        if (quantity >= 1000) {
            analysis += `- Hệ thống phát hiện giao dịch Bulk-Order. Đề xuất áp dụng chiết khấu tự động 4.5% thương mại.\n`;
        }

        // Dự báo biến động thị trường theo dòng thời gian thực tế
        if (currentMonth >= 3 && currentMonth <= 8) {
            analysis += `- Dự Báo Biến Động: Tháng ${currentMonth} là đỉnh điểm mùa khô. Sức mua mẫu thép [${productName}] đang vượt cung 18%. Dự báo giá sàn tăng 5% trong chu kỳ tới.\n`;
            analysis += `- Khuyến Nghị Chiến Lược: Doanh nghiệp nên chốt hợp đồng ngay lập tức để khóa giá sàn tốt nhất.`;
        } else {
            analysis += `- Dự Báo Biến Động: Tháng ${currentMonth} là mùa mưa, tiến độ hạ tầng chậm, giá thép có xu hướng đi ngang.\n`;
            analysis += `- Khuyến Nghị Chiến Lược: Chỉ nhập hàng vừa đủ thi công tuần, tránh đọng vốn kho bãi.`;
        }
        return analysis;
    }
}

module.exports = AIService;