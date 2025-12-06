// File: server.js
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());

app.get('/api/tinh-toan', (req, res) => {
    
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);
    const phepTinh = req.query.phepTinh;

    let ketQua = 0;
    let loiNhan = "Thành công";

    if (isNaN(a) || isNaN(b)) {
        loiNhan = "Vui lòng nhập số hợp lệ";
        ketQua = null;
    } else {
        switch (phepTinh) {
            case 'cong': ketQua = a + b; break;
            case 'tru':  ketQua = a - b; break;
            case 'nhan': ketQua = a * b; break;
            case 'chia': 
                if (b === 0) {
                    ketQua = null;
                    loiNhan = "Không thể chia cho 0";
                } else {
                    ketQua = a / b;
                }
                break;
            default:
                loiNhan = "Phép tính không hợp lệ";
        }
    }

    res.json({
        ketQua: ketQua,
        loiNhan: loiNhan
    });
});

app.listen(port, () => {
    console.log(`Server đang chạy tại địa chỉ: http://localhost:${port}`);
});