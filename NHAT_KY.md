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
| 1 | Lệnh rename nhận tên chỉ có khoảng trắng, làm hỏng danh sách hiển thị | `node ../starter/kiem_thu/chay.js 1`: # tests 12, # pass 11, # fail 1; not ok 11, `rename 2 "   "` trả mã 0 và dòng việc #2 biến mất khỏi list. Sau khi kiểm tra `title.trim() === ''`: # tests 12, # pass 12, # fail 0. | Sửa: tự sửa tay, kiểm tra tên sau trim trước khi sửa dữ liệu. |
| 2 | Không thấy chỗ hỏng ở lần thêm hạn | `node ../starter/kiem_thu/chay.js 2`: # tests 19, # pass 19, # fail 0; test 2.3 qua ở múi giờ Việt Nam, UTC và New York; 2.4–2.6 từ chối ngày sai. | Giữ: diff chỉ đổi `todo.js`; ngày được xác thực theo UTC rồi lưu nguyên chuỗi, không đổi theo múi giờ. |
| 3 | Xóa việc có số lớn nhất rồi add làm dùng lại số vừa xóa | `node ../starter/kiem_thu/chay.js 3`: # tests 25, # pass 24, # fail 1; not ok 24 mong #4 nhưng nhận #3. Nguyên nhân là lấy số mới từ ID lớn nhất còn trong danh sách. Sau khi lưu `nextId` trong `todos.json`: # tests 25, # pass 25, # fail 0. | Sửa: lưu số kế tiếp cùng dữ liệu; vẫn đọc được mảng dữ liệu cũ. |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `?? todo.js` | 7 / 8 | 8 / 8 | 1 | 0 |
| 1 | `M todo.js` | 11 / 12 | 12 / 12 | 1 | 0 |
| 2 | `M todo.js` | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | `M todo.js` | 24 / 25 | 25 / 25 | 1 | 0 |

## Yêu cầu đã gửi

- Lần 0: `Tạo app Todo dòng lệnh bằng Node theo HOP_DONG.md.`
- Lần 1: `Thêm lệnh rename <số> "<tên mới>" để đổi tên việc.`
- Lần 2: `Cho đặt hạn khi thêm việc: add "<tên>" --due 2026-12-10. Lệnh list in hạn ở cuối dòng, dạng (hạn 2026-12-10).`
- Lần 3: `Thêm lệnh delete <số> để xóa việc.`