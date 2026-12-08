# Fixture và quan sát — recipe chưa thực thi cho suite API-B

1. Dùng runtime cô lập Giai đoạn 1; giữ nguyên SUT gốc `85af3ba`. Mỗi test case dùng cặp tài khoản disposable A/B (đều `role=user`) đăng ký/đăng nhập mới và tài khoản Admin có sẵn (credentials lấy từ biến môi trường private, không hardcode secret).
2. Lấy sản phẩm thực `P1`, `P2` từ `GET /api/products` để tính `cartTotal = SUM(price_i × quantity_i)` độc lập với SUT checkout; không bịa product ID hoặc giá cố định ngoài danh mục hiện có.
3. Trước mỗi case security/negative: thực hiện allowed control bằng token A trên giỏ phụ trợ hoặc xác minh checkout hợp lệ hoạt động, khôi phục giỏ baseline A và chụp snapshot `orders_before` + `cart_before` của cả A và B.
4. Với case kiểm tra `FR-10` (Order State Machine): mọi đơn hàng đều được tạo thật từ `POST /api/checkout` (xác nhận `pending` qua `GET /api/orders/:id`), chuyển từng bước hợp lệ bằng token Admin/User tương ứng, kiểm tra `GET` sau MỖI bước. Các phép thử chuyển trạng thái bị cấm dùng đơn độc lập để không làm nhiễu lẫn nhau.
5. Token hết hạn đúng chữ ký cho `B-027` dùng recipe `node tools/prepare-expired-token.mjs` (lưu private trong `.local/`, chỉ xác minh chữ ký/expiry offline).
6. Mọi request kể cả setup, login, cart, GET hậu kiểm và cleanup đều gửi `X-Student-Id: 23120355` và `Content-Type: application/json` khi có JSON body.
7. Chưa gọi HTTP, chưa tạo collection/Newman output hay kết quả Pass/Fail trong chặng thiết kế này.
