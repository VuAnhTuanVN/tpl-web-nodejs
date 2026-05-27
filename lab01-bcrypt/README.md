# Lab 01 — Mã hoá mật khẩu với bcrypt

**Môn:** Lập trình Web với Node.js
**Thời lượng:** 1 buổi (90 phút)
**Điểm tối đa:** 10

---

## 1. Mục tiêu

Sau bài lab này em sẽ:

- Hiểu vì sao **KHÔNG** được lưu mật khẩu dạng plain-text trong CSDL.
- Biết cách dùng thư viện [`bcrypt`](https://www.npmjs.com/package/bcrypt) để băm và kiểm tra mật khẩu.
- Hiểu khái niệm **salt** và vì sao hai lần băm cùng một mật khẩu lại cho ra hai chuỗi khác nhau.
- Viết được hàm đăng ký user tối thiểu, an toàn (không vô tình lộ hash ra response).

## 2. Cấu trúc thư mục

```
lab01-bcrypt/
├── README.md                       ← (đang đọc)
├── package.json
├── student-info.json               ← em điền MSSV/họ tên vào đây
├── src/
│   └── auth.js                     ← em viết code ở đây
└── tests/
    └── auth.public.test.js         ← test công khai (chạy local để tự debug)
```

> ⚠️ Khi giảng viên chấm sẽ chạy **bộ test khác (hidden tests)** đầy đủ và chặt hơn. Vì vậy em đừng hard-code chỉ để pass test public — kết quả chấm chính thức sẽ khác.

## 3. Yêu cầu

Mở file [`src/auth.js`](src/auth.js) và hoàn thành 4 hàm sau:

### 3.1. `hashPassword(plain)` — async

- Input: chuỗi mật khẩu thô (`string`).
- Behavior:
  - Nếu input không phải string hoặc rỗng → **throw `Error('password required')`**.
  - Còn lại → trả về Promise resolve với chuỗi hash bcrypt, dùng `saltRounds = 10`.
- Gợi ý: `await bcrypt.hash(plain, 10)`.

### 3.2. `verifyPassword(plain, hash)` — async

- Input: mật khẩu thô + hash bcrypt.
- Behavior:
  - Nếu khớp → resolve `true`.
  - Nếu không khớp **hoặc hash không hợp lệ** → resolve `false` (KHÔNG được throw).
- Gợi ý: dùng `bcrypt.compare`, bọc trong `try/catch` để nuốt lỗi do hash xấu.

### 3.3. `isStrongPassword(plain)` — sync

Trả về `true` nếu mật khẩu thoả MỌI điều kiện:

- Là `string`.
- Độ dài ≥ 8.
- Có ít nhất 1 chữ cái (`[A-Za-z]`).
- Có ít nhất 1 chữ số (`[0-9]`).

Còn lại trả về `false`.

### 3.4. `registerUser(username, password, store)` — async

- `store` là một `Map` (hoặc bất kỳ object có `.has()`, `.set()`, `.get()`).
- Behavior:
  1. Nếu `username` không phải string hoặc rỗng → throw `Error('username required')`.
  2. Nếu `store.has(username)` → throw `Error('username exists')`.
  3. Nếu `!isStrongPassword(password)` → throw `Error('weak password')`.
  4. Băm `password` bằng `hashPassword`.
  5. Lưu `{ username, hash }` vào `store` với key là `username`.
  6. Trả về object `{ username }` — **KHÔNG** được kèm `hash` hay `password` trong giá trị trả về.

## 4. Cách làm bài

```bash
# 1. Cài thư viện (chạy 1 lần)
npm install

# 2. Mở src/auth.js và viết code

# 3. Test local
npm test

# 4. Điền MSSV / họ tên / lớp vào student-info.json
#    Đây là thông tin để hệ thống chấm điểm nhận diện em.

# 5. Nộp bài
git add .
git commit -m "lab01: hoan thanh bai bcrypt"
git push
```

Sau khi push, GitHub Actions sẽ tự chạy chấm. Em vào tab **Actions** trên repo của mình để xem kết quả. Điểm cuối cùng được tổng hợp ở repo trung tâm của giảng viên.

## 5. Tiêu chí chấm (rubric — 10 điểm)

| # | Tiêu chí | Điểm |
|---|---|---|
| 1 | `hashPassword` trả về string khác plain | 1 |
| 2 | Hash bắt đầu bằng `$2a$` hoặc `$2b$` | 1 |
| 3 | Cost factor đúng = 10 | 1 |
| 4 | Hai lần băm cùng password cho 2 hash khác nhau (có salt random) | 1 |
| 5 | `verifyPassword` đúng password → `true` | 1 |
| 6 | `verifyPassword` sai password → `false` | 1 |
| 7 | `verifyPassword` với hash không hợp lệ → `false` (không throw) | 1 |
| 8 | `hashPassword('')` hoặc input không phải string → throw | 1 |
| 9 | `isStrongPassword` đúng cho các cases biên | 1 |
| 10 | `registerUser` lưu hash, không lộ hash ra return, từ chối username trùng | 1 |

## 6. Chính sách trễ deadline

- Trễ ≤ 5 ngày: trừ **10% / ngày**.
- Trễ > 5 ngày: 0 điểm.

## 7. Tham khảo

- bcrypt docs: <https://www.npmjs.com/package/bcrypt>
- Bài viết: "Why you should hash passwords" — OWASP Cheat Sheet
