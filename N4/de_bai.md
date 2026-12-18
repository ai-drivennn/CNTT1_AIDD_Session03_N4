## N4. Hàm soát yêu cầu theo khung bốn phần

- Mức AI: AI-0 (tự viết hàm; không nhờ AI)
- Mức: Nâng cao (bắt buộc khi được giao)
- Kiến thức: khung yêu cầu bốn phần và bảng kiểm lại của Lesson 02; chuỗi, mảng trong JavaScript

**Bối cảnh.** Nhóm chị Linh thống nhất: yêu cầu gửi agent viết theo khung bốn phần, mỗi phần mở đầu bằng nhãn ở đầu dòng: `Mục tiêu:`, `Bối cảnh:`, `Ràng buộc:`, `Tiêu chí hoàn thành:`. Nội dung một phần kéo dài tới nhãn kế tiếp. Nam muốn một hàm soát yêu cầu trước khi gửi, theo bảng kiểm lại của Lesson 02.

**Yêu cầu.** Viết `reviewRequest(text)` trong `starter/script.js`, trả về:

- `missing`: các phần không có nhãn, hoặc có nhãn mà không có chữ nào.
- `weak`: các phần có nội dung nhưng chưa đạt. Mục tiêu: không có từ "để" (viết hoa hay thường). Ràng buộc: không gọi tên tệp `.js` hoặc `.json` nào, hoặc có cụm "linh tinh", "cẩn thận", "cho đẹp". Tiêu chí hoàn thành: không có lệnh nào bắt đầu bằng `node `, `npm `, `git `.
- `ready`: `missing` và `weak` đều rỗng.

Hai mảng ghi tên phần theo thứ tự của khung.

**Đầu vào.** `starter/script.js` (hai yêu cầu mẫu của Lesson 02, khung hàm).

**Đầu ra.** Ví dụ:

| Lời gọi | Kết quả |
|---|---|
| `reviewRequest(framedRequest)` | `missing: []`, `weak: []`, `ready: true` |
| `reviewRequest('Ràng buộc: Đừng sửa linh tinh.')` | `missing` có ba phần còn lại, `weak: ['Ràng buộc']`, `ready: false` |

**Tự kiểm.** Trong thư mục `N4`, chạy `node kiem_tra.js`.
