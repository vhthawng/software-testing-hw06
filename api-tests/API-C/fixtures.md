# Fixture và quan sát — recipe chưa thực thi cho suite API-C

1. Dùng runtime cô lập Giai đoạn 1; giữ nguyên SUT gốc `85af3ba`. Mỗi case tạo cặp sản phẩm disposable `target` và `control` bằng `POST /api/products` (Admin JWT) và đọc baseline qua `GET /api/products/:id` trước khi chạy attempt; không sửa trực tiếp sản phẩm seed cố định.
2. Lấy danh sách danh mục hợp lệ (`cat1`, `cat2`) từ `GET /api/categories` và tính `invalidCatId = max(id) + 9999` độc lập với dữ liệu mẫu.
3. Tạo actor User A disposable (`role=user`) cho các test phân quyền `FR-12/SEC-03` và token sửa claim. Token Admin hết hạn đúng chữ ký dùng recipe `tools/prepare-expired-token.mjs`.
4. Mọi case đều đối chiếu lại **cả `target` và `control` product** bằng `GET /api/products/:id` sau attempt để chứng minh bất biến cô lập của FR-15 (*"chỉ sản phẩm đó bị thay đổi — các sản phẩm khác giữ nguyên"*).
5. Mọi request (kể cả setup, control, GET hậu kiểm, cleanup) đều gửi `X-Student-Id: 23120355`. Chưa gọi HTTP và chưa sửa SUT ở chặng thiết kế này.
