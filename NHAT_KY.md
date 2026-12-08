# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (Codex hỗ trợ theo yêu cầu của người học; nhật ký ghi đúng công cụ đã dùng).

- Họ tên: người học tự điền trước khi nộp
- Lớp: người học tự điền trước khi nộp
- Bản Claude Code (`claude --version`): không dùng; bài được làm với Codex
- Chế độ đã dùng: Codex; không dùng Claude Code Manual
- Ngày làm: 2026-12-08

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Lệnh add nhận tên chỉ có khoảng trắng | `node ../starter/kiem_thu/chay.js 0`: # tests 8, # pass 7, # fail 1; not ok 7 vì `add "   "` trả mã 0. Sau khi kiểm tra `title.trim() === ''`: # tests 8, # pass 8, # fail 0. | Sửa: tự sửa tay bằng kiểm tra sau trim; giữ nguyên nội dung tên không rỗng. |
| 1 | ... | ... | ... |
| 2 | ... | ... | ... |
| 3 | ... | ... | ... |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `?? todo.js` | 7 / 8 | 8 / 8 | 1 | 0 |
| 1 | ... | ... | ... | ... | ... |
| 2 | ... | ... | ... | ... | ... |
| 3 | ... | ... | ... | ... | ... |

## Yêu cầu đã gửi

- Lần 0: `Tạo app Todo dòng lệnh bằng Node theo HOP_DONG.md.`