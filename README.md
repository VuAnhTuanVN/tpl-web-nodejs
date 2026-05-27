# Template môn: Lập trình Web với Node.js

Đây là repository **template** cho môn Lập trình Web với Node.js. Mỗi sinh viên sẽ có một repo riêng được tạo từ template này (do giảng viên tạo hàng loạt).

## Cấu trúc

```
.
├── README.md                       (đang đọc)
├── .github/workflows/grade.yml     (workflow tự chấm — KHÔNG được sửa)
├── lab01-bcrypt/                   (Lab 01)
│   ├── README.md                   ← Đề bài
│   ├── src/                        ← Code em viết
│   ├── tests/                      ← Test public
│   ├── student-info.json           ← MSSV / họ tên (em điền)
│   └── package.json
├── lab02-.../
└── lab03-.../
```

## Quy tắc cho sinh viên

1. **KHÔNG** sửa file `.github/workflows/grade.yml` (sẽ bị trừ điểm = 0 cả lab).
2. **KHÔNG** sửa file `tests/*.test.js` (nếu sửa sẽ bị flag là gian lận).
3. Mỗi lab có một thư mục `labXX-<chu-de>` riêng — chỉ làm trong thư mục đó.
4. Điền đầy đủ `student-info.json` — nếu MSSV trống, hệ thống KHÔNG ghi nhận điểm.
5. Commit thường xuyên, push để xem điểm. Lần push cuối trước deadline là điểm chính thức.

## Cách lấy điểm sau khi push

- Vào tab **Actions** trên repo của em → workflow `Auto Grade` chạy mỗi lần push.
- Workflow sẽ in điểm và chi tiết test pass/fail ở phần Summary.
- Điểm chính thức (đã apply chính sách trễ deadline) sẽ được tổng hợp trong repo riêng của giảng viên.

## Liên hệ

Có vấn đề kỹ thuật (workflow lỗi, repo không tạo được)? Báo cho giảng viên kèm **link Actions run**.
