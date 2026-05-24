const { getDatabase } = require('../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Chìa khóa bí mật để Server ký và xác thực Token (Ở tập đoàn lớn chuỗi này sẽ giấu rất kỹ)
const JWT_SECRET = 'SALARY_SECRET_KEY_2026'; 

// 1. Logic Đăng Ký Tài Khoản
const register = async (req, res) => {
    try {
        const { username, password } = req.body;
        const db = await getDatabase();
        
        // Tiến hành băm mật khẩu ra thành chuỗi bảo mật 10 lớp (Salt Rounds)
        const hashedPassword = await bcrypt.hash(password, 10);
        
        await db.run('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashedPassword]);
        
        res.status(201).json({ status: "success", message: "Đăng ký tài khoản nhà thầu thành công!" });
    } catch (error) {
        res.status(400).json({ status: "error", message: "Tài khoản đã tồn tại trong hệ thống!" });
    }
};

// 2. Logic Đăng Nhập & Cấp Thẻ Bài JWT
const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const db = await getDatabase();
        
        // Tìm user trong database
        const user = await db.get('SELECT * FROM users WHERE username = ?', username);
        
        // Kiểm tra user có tồn tại không và so sánh mật khẩu băm
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ status: "fail", message: "Tài khoản hoặc mật khẩu không chính xác!" });
        }

        // Tạo token chứa ID và Quyền hạn của user, thẻ này có thời hạn sử dụng 1 tiếng
        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
        
        res.json({ 
            status: "success", 
            message: "Đăng nhập thành công! Đã cấp thẻ bài bảo mật.", 
            token 
        });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

module.exports = { register, login, JWT_SECRET };