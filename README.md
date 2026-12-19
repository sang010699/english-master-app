# ENGLISH MASTER – HỌC TIẾNG ANH TỪ SỐ 0

Website học tiếng Anh cho người mất gốc: 11 cấp độ (Level 0 → 10), mỗi bài có đủ 4 kỹ năng **Listening – Speaking – Reading – Writing**, giải thích bằng tiếng Việt, phiên âm tiếng Việt dễ đọc.

**Quy tắc cốt lõi:** mỗi kỹ năng chấm 0–10. Chỉ khi **cả 4 kỹ năng đều đúng 10/10** thì bài tiếp theo mới mở. Việc chấm điểm và khóa/mở bài đều chạy **trên server**.

| Thành phần | Công nghệ |
|---|---|
| Giao diện | React 18 + Vite + Tailwind CSS 3 (sáng/tối, responsive) |
| Máy chủ | Node.js + Express (ES Modules) |
| Cơ sở dữ liệu | PostgreSQL (3 cách chạy, xem mục 3) |
| Nghe (Text-to-Speech) | `speechSynthesis` của trình duyệt – không cần API key |
| Nói (Speech Recognition) | Web Speech API của trình duyệt (Chrome/Edge) – không cần API key |

---

## 1. Yêu cầu

- **Node.js 18 trở lên** (đã kiểm thử trên Node 22) và npm.
- Trình duyệt **Google Chrome hoặc Microsoft Edge** để dùng micro ở phần Speaking.

## 2. Cài đặt và chạy (từng bước)

Mở terminal tại thư mục dự án:

```bash
# Bước 1: cài thư viện cho cả server và client
npm install

# Bước 2: (tùy chọn) tạo tài khoản mẫu để xem thử
npm run seed

# Bước 3a: chạy chế độ phát triển (tự tải lại khi sửa code)
npm run dev
#   → mở http://localhost:5173
```

Hoặc chạy như bản thật (một cổng duy nhất):

```bash
npm run build      # build giao diện vào client/dist
npm start          # server phục vụ cả API và giao diện
#   → mở http://localhost:4000
```

Không cần cài database: mặc định server dùng **PGlite** (PostgreSQL chạy ngay trong Node.js), dữ liệu lưu ở `server/data/pgdata`. Các bảng được tự tạo ở lần chạy đầu.

**Tài khoản mẫu** (sau `npm run seed`): `demo@englishmaster.local` / `demo1234`
Bài 0.1 đã hoàn thành; bài 0.2 có Listening 10, Speaking 8, Reading 9, Writing 10, nên **bài 1.1 vẫn bị khóa**, đúng ví dụ trong quy tắc mở khóa. Bạn cũng có thể tự đăng ký tài khoản mới (mỗi tài khoản có dữ liệu riêng).

### Cấu hình (tùy chọn)

Sao chép `server/.env.example` thành `server/.env` rồi chỉnh:

| Biến | Ý nghĩa |
|---|---|
| `PORT` | Cổng server (mặc định 4000) |
| `DATABASE_URL` | Chuỗi kết nối PostgreSQL/Supabase. Bỏ trống = dùng PGlite |
| `JWT_SECRET` | Chuỗi bí mật ký đăng nhập. Bỏ trống = tự sinh và lưu ở `server/data/jwt.secret`. **Hãy đặt cố định khi triển khai thật** |
| `ALLOW_TYPED_SPEAKING` | `true` chỉ để thử nghiệm: cho gõ thay vì nói. **Để `false` khi dùng thật** |

## 3. Cơ sở dữ liệu: chọn một trong ba

1. **PGlite (mặc định):** không cần làm gì.
2. **PostgreSQL bằng Docker:**
   ```bash
   docker compose up -d
   ```
   rồi thêm vào `server/.env`:
   `DATABASE_URL=postgresql://em:em_password@localhost:5432/englishmaster`
3. **Supabase:** tạo project, vào *Project Settings → Database → Connection string*, dán vào `DATABASE_URL` (thay mật khẩu). Server tự bật SSL khi địa chỉ có chữ `supabase`.

Dùng `DATABASE_URL`, server tự tạo 3 bảng: `users`, `skill_best` (điểm cao nhất mỗi kỹ năng mỗi bài), `attempts` (lịch sử mọi lần làm bài). Cả PGlite và PostgreSQL 16 thật đều đã được chạy qua bộ test.

## 4. Cách khóa/mở bài hoạt động (và được bảo vệ thế nào)

- Server tính trạng thái từng bài **từ bảng điểm trong database** mỗi lần có request. Bài `n` chỉ mở khi bài `n-1` có **cả 4 kỹ năng = 10**. Không có API nào cho client gửi "điểm" hay "mở khóa".
- Vào thẳng URL một bài đang khóa, hoặc gọi API nộp bài của bài khóa, đều nhận lỗi **403**.
- Điểm do server tính từ đáp án. Đề Listening có token ký bằng JWT gắn với từng người dùng nên không dùng được đề của người khác hoặc đề giả. Điểm cao nhất chỉ tăng, không bao giờ bị hạ.
- Làm lại không giới hạn. Sai thì xem lỗi cụ thể, giải thích tiếng Việt và luyện lại.
- Chỉ 10/10 tuyệt đối mới tính là đạt: nếu còn sai dù chỉ một câu, điểm bị chặn ở mức dưới 10 (ví dụ 9.9 sẽ không bao giờ được làm tròn thành 10).

## 5. Bốn kỹ năng

| Kỹ năng | Cách làm | Cách chấm |
|---|---|---|
| **Listening** | Nút 🔊 phát câu/hội thoại (nghe lại, nghe chậm); trắc nghiệm | So đáp án trên server |
| **Speaking** | Bấm 🎤 và đọc câu mẫu; có phiên âm tiếng Việt | So từng từ giữa lời nói nhận diện được và câu mẫu; báo từ sai/thiếu/thừa và cách sửa |
| **Reading** | Đoạn văn có từ vựng, bản dịch; trắc nghiệm + điền từ | So đáp án trên server |
| **Writing** | Dịch/viết câu và đoạn văn | So với đáp án chấp nhận + kiểm tra chính tả, ngữ pháp cơ bản, chữ hoa, dấu câu; chỉ lỗi cụ thể, câu đúng, giải thích tiếng Việt |

Ngoài ra: **Kiểm tra tổng hợp** theo từng cấp độ (10 câu, đạt từ 8/10), **lịch sử điểm** có biểu đồ, **hồ sơ** (đổi tên, đổi mật khẩu, xóa tiến độ), **ô Viết tự do** để kiểm tra câu/đoạn bất kỳ (chỉ luyện thêm, không tính điểm mở khóa).

## 6. Giới hạn cần biết (nói thẳng)

- **Speaking – độ tin cậy của điểm:** lời nói được nhận diện **ngay trên trình duyệt** (Web Speech API), rồi gửi văn bản nhận diện lên server để chấm. Server không có âm thanh gốc nên **không thể chứng minh** người dùng thật sự đã nói. Một người dùng am hiểu kỹ thuật có thể tự gọi API với văn bản giả. Với lớp học thật/thi cử, cần thêm bước nhận diện giọng nói ở server (ví dụ gửi file ghi âm tới dịch vụ speech-to-text). Tính năng này **chưa được tích hợp**.
- Nhận diện giọng nói của Chrome/Edge gửi âm thanh tới dịch vụ của nhà sản xuất trình duyệt, nên cần Internet và cần quyền micro (chạy trên `localhost` hoặc HTTPS). **Firefox không hỗ trợ**; khi đó trang báo rõ và không cho gõ thay (trừ khi bật `ALLOW_TYPED_SPEAKING` để test).
- **Listening:** giọng đọc do trình duyệt tạo, nên giọng/chất lượng tùy thiết bị. Vì vậy nội dung câu cần đọc có nằm trong dữ liệu đề gửi về trình duyệt; một người tò mò có thể xem được trong tab Network. Nếu cần che hoàn toàn, hãy thay bằng file âm thanh/TTS phía server.
- **Writing:** là bộ chấm theo luật (đáp án chấp nhận + quy tắc ngữ pháp/chính tả phổ biến), **không phải AI hiểu mọi câu**. Đề viết có gợi ý từ cần dùng để hạn chế đáp án hợp lệ khác. Ô "Viết tự do" chỉ bắt được các lỗi phổ biến.
- **Quy mô nội dung:** hiện có **22 bài (2 bài mỗi cấp độ)**, đủ 4 kỹ năng, đủ dùng để học và kiểm tra. Muốn nhiều bài hơn, xem mục 8.
- Đăng nhập dùng JWT lưu ở `localStorage` (30 ngày). Giới hạn đăng nhập (20 lần/phút/IP) lưu trong bộ nhớ, chỉ phù hợp một server.

## 7. Cấu trúc dự án

```
english-master/
├── package.json            # workspaces: server + client; các lệnh npm ở thư mục gốc
├── docker-compose.yml      # PostgreSQL tùy chọn
├── server/
│   ├── .env.example
│   ├── scripts/check-content.js   # kiểm tra nội dung bài học (npm run check)
│   ├── test/e2e.test.js           # 13 test: đăng ký, khóa/mở bài, chống gian lận, toàn bộ khóa học...
│   └── src/
│       ├── index.js        # khởi động Express, phục vụ client/dist
│       ├── routes.js       # toàn bộ API + logic khóa/mở bài
│       ├── db.js           # PGlite hoặc PostgreSQL (DATABASE_URL), tạo bảng
│       ├── auth.js         # JWT, giới hạn đăng nhập
│       ├── grading.js      # chấm Writing / Speaking
│       ├── exercises.js    # tạo đề + chấm Listening / Reading / Kiểm tra
│       ├── text.js, spell.js   # chuẩn hóa văn bản, căn chỉnh từ, chính tả, ngữ pháp
│       ├── seed.js         # tài khoản mẫu
│       └── content/        # NỘI DUNG BÀI HỌC (levels0-2.js … levels9-10.js)
└── client/
    └── src/
        ├── pages/          # Home, Auth, Dashboard, Roadmap, Lesson, Listening,
        │                   # Speaking, Reading, Writing, Exam, History, Profile
        ├── components/exercise.jsx
        ├── ui.jsx, charts.jsx, speech.js, api.js, auth.jsx
        └── index.css, main.jsx, App.jsx
```

## 8. Thêm bài học

Mở một file trong `server/src/content/` và thêm một `lesson({...})` (xem các bài có sẵn làm mẫu; hàm hỗ trợ ở `helpers.js`): `theory` (giải thích tiếng Việt), `vocab`, `phrases` (dùng cho Listening và Speaking, có phiên âm), `dialogue`, `reading`, `writing`. Mẹo: ở trắc nghiệm, đáp án đúng luôn đặt **đầu tiên**, server tự xáo trộn khi gửi cho học viên.

Sau đó chạy `npm run check` để kiểm tra: mọi đáp án mẫu phải tự chấm đúng, đủ phiên âm, đủ giải thích, không trùng lựa chọn.

## 9. Kiểm thử

```bash
npm test          # 13 test end-to-end cho server (dùng PGlite trong bộ nhớ)
npm run check     # kiểm tra nội dung 22 bài
```

Có thể chạy test trên PostgreSQL thật: `DATABASE_URL=postgresql://... npm test` (dùng database trống).

## 10. Triển khai thật

1. `npm run build`, rồi chạy `npm start` (hoặc dùng `pm2`/Docker) – server phục vụ cả giao diện lẫn API.
2. Đặt `JWT_SECRET` cố định (`openssl rand -hex 32`), dùng `DATABASE_URL` (Supabase/PostgreSQL), giữ `ALLOW_TYPED_SPEAKING=false`.
3. Phải chạy trên **HTTPS** thì micro mới hoạt động ngoài `localhost`.
