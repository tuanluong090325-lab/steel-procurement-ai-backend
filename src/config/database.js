const { open } = require('sqlite');
const sqlite3 = require('sqlite3');
const path = require('path');

let dbInstance = null;

const getDatabase = async () => {
    if (dbInstance) return dbInstance;

    dbInstance = await open({
        filename: path.join(__dirname, '../../steel_enterprise.db'),
        driver: sqlite3.Database
    });

    // Tạo cấu trúc bảng lưu trữ dữ liệu lớn
    await dbInstance.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT DEFAULT 'contractor'
        );

        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            price REAL NOT NULL,
            unit TEXT NOT NULL,
            stock INTEGER NOT NULL
        );

        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            contractorName TEXT NOT NULL,
            siteAddress TEXT NOT NULL,
            productName TEXT NOT NULL,
            quantity INTEGER NOT NULL,
            totalPrice REAL NOT NULL,
            aiInsights TEXT,
            createdAt TEXT DEFAULT CURRENT_TIMESTAMP
        );
    `);

    // Tự động gieo dữ liệu mẫu (Seed Data) nếu kho trống
    const count = await dbInstance.get('SELECT COUNT(*) as count FROM products');
    if (count.count === 0) {
        await dbInstance.run(`INSERT INTO products (name, category, price, unit, stock) VALUES 
            ('Thép Cuộn Phi 6 Hòa Phát', 'Thép Xây Dựng', 15200, 'Kg', 100000),
            ('Thép Thanh Vằn Phi 14 Pomina', 'Thép Cấu Trúc', 16500, 'Cây', 25000),
            ('Thép Hộp Kẽm Hoa Sen', 'Thép Công Nghiệp', 21000, 'Cây', 8000)
        `);
    }
    return dbInstance;
};

module.exports = { getDatabase };