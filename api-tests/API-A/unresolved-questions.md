# Gaps mở

- **G-RESPONSE**: PUT/GET users/me chưa có success/error status, media type hoặc response schema.
- **G-PRESENCE**: Required/optional, missing/null/empty và wrong-type chưa có quy tắc.
- **G-LENGTH**: Name/address chưa có bounds/trim; không tự đặt giới hạn.
- **G-PHONE**: Phone missing/null/number/Unicode digits chưa có quy tắc rõ.
- **G-ERROR**: Chưa có error code/message, precedence, atomicity khi nhiều lỗi.
- **G-EMAIL**: FR-04 cấm đổi email qua UI; API extra email chưa có policy đủ rõ.
- **G-JWT**: Expiry/TTL và fixture expired token có chữ ký hợp lệ chưa sẵn sàng.
- **G-SQL**: Payload black-box không chứng minh query thực sự parameterized.

Cập nhật G-JWT: fixture expired đã chuẩn bị offline. TTL/revocation vẫn thiếu đặc tả; chưa chạy kiểm tra server. Các đề xuất xác định max length/schema là việc còn cần nguồn, không được AI tự chốt giá trị.
