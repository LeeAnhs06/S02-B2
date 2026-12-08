# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI theo đề: AI-0 (tự làm, không hỏi AI). Thực tế: Codex hỗ trợ phân tích và sửa theo yêu cầu của người học; không ghi là tự làm.

- Họ tên: người học tự điền trước khi nộp
- Lớp: người học tự điền trước khi nộp
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `src/store.js` dòng 5 | Sửa | Đường dẫn tương đối lấy theo thư mục terminal hiện tại, nên chạy từ thư mục khác đọc một `todos.json` khác thay vì tệp cạnh app. | `git show HEAD -- src/store.js`: đổi đường dẫn sang `'todos.json'`; `node ../chay_test.js`: not ok 8 vì thêm từ thư mục khác nhưng list trong app không thấy việc. Đổi về `path.join(__dirname, '..', 'todos.json')`. |
| `src/tasks.js` dòng 57–60 | Sửa | Khi `findIndex` trả `-1`, `splice(-1, 1)` xóa việc cuối; không tìm mã trước khi xóa. | `git show HEAD -- src/tasks.js`: chỉ gọi `findIndex` rồi `splice`; `node ../chay_test.js`: not ok 21, `delete 9` xóa #3 và trả mã 0. Dùng `parseId` và `findTask` để từ chối mã không có. |
| `src/tasks.js` dòng 57–58 | Sửa | Thiếu số cũng thành `NaN`; phép xóa vẫn đi tới nhánh `splice(-1, 1)` và xóa việc cuối. | `node ../chay_test.js`: not ok 22 với `delete` thiếu số và not ok 23 khi xóa lại mã đã xóa; cả hai làm mất #3. Kiểm tra mã và việc tồn tại trước khi thay đổi danh sách. |
| `src/tasks.js` dòng 67 | Sửa | `node:fs` không có hàm `writeJsonSync`; clear ném TypeError nên không lưu được kết quả. | `git show HEAD -- src/tasks.js`: gọi `fs.writeJsonSync`; `node todo.js clear`: TypeError; `node ../chay_test.js`: not ok 26–28. Dùng `store.save(...)`. |
| `todo.js` dòng 4 (`USAGE`) | Giữ | Câu hướng dẫn liệt kê đúng cả `delete` và `clear`, không làm đổi hành vi cũ. | `git show HEAD -- todo.js`: chỉ bổ sung hai lệnh vào chuỗi; `node todo.js abc`: in hướng dẫn có `delete <số> | clear`. |
| `src/tasks.js` dòng 55–60 | Giữ | Nhánh xóa một mã đang tồn tại giữ nguyên số và tên các việc còn lại, lưu dữ liệu và in tên việc đã xóa. | `git show HEAD -- src/tasks.js`: đoạn xóa gọi `store.save` và trả dòng xác nhận; `node ../chay_test.js`: ok 20, `delete 2` chỉ xóa việc #2 và giữ #1, #3. |

## Ghi chú về phạm vi

Đã giữ nguyên ba commit mẫu. Bản sửa nằm trong commit mới; không sửa `HOP_DONG.md`, bộ test hay cài gói npm.