const app = require('./src/app');
const PORT = 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 [Enterprise] Server đang chạy tại: http://127.0.0.1:${PORT}`);
});