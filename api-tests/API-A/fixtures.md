# Fixture và quan sát — recipe chưa thực thi cho suite API-A

1. Dùng runtime cô lập giai đoạn 1; không chạy/sửa source SUT. Reset runtime trước suite, lấy A/B từ helper fixtures; cả hai role=user. Tokens/password nằm trong `.local`, chỉ tham chiếu qua biến.
2. Mỗi case có baseline riêng: A `name="A baseline"`, `phone="0900000000"`, `shipping_address="Địa chỉ baseline A"`; B có các giá trị khác A. Dùng PUT basic fields và GET kiểm tra baseline, không setup bằng role extra. Nếu setup không thành công thì BLOCKED case, không kết luận bug target từ setup hỏng.
3. Allowed control: A dùng JWT hợp lệ và nominal payload để ghi/GET xác minh. Sau đó restore baseline, GET kiểm tra và chụp snapshot A/B **trước attempt đang kiểm tra**. Attempt dùng payload khác baseline để không bỏ sót unauthorized write vì dữ liệu không đổi.
4. GET A dùng token A gốc hợp lệ, GET B dùng token B. API spec chưa có response shape: adapter thực thi sau này chỉ trích field quan sát được; không gọi shape quan sát là schema chuẩn. Nếu không có phép quan sát oracle thì BLOCKED phần assertion, không tạo assertion luôn pass.
5. Role phải kiểm tra persisted role qua profile hoặc session mới sau login. Không dùng claim `role` trong JWT cũ làm bằng chứng không đổi DB. Nếu chỉ có stale JWT và không có nguồn quan sát role persisted, case phải BLOCKED.
6. JWT mutation: biến chữ ký giữ payload không đổi; biến `sub` đổi sang B nhưng không ký lại. Không xuất token thật. Fixture expired cần chữ ký hợp lệ và `exp` chắc chắn đã qua; chưa có recipe không phụ thuộc secret/clock nên case này BLOCKED, không tự đặt TTL hoặc sleep.
7. Tất cả request, kể cả setup/control/restore/login/GET/cleanup, có `X-Student-Id: 23120355`; JSON bodies dùng Content-Type tương ứng. Chưa xuất collection, chưa gọi HTTP trong bước thiết kế.
8. Cleanup khôi phục basic fields A/B và xác minh. Nếu phát hiện role/cross-user thay đổi trái phép, reset runtime cô lập trước case phụ thuộc; không sử dụng chính role-injection để sửa role làm cleanup.

SQL literals là payload giới hạn không DROP/DELETE và chưa được thực thi. Chỉ kiểm tra hành vi trong phạm vi fixture; không dùng generic HTTP error để kết luận query đã parameterized.

## Fixture expired đã chuẩn bị

Chạy `node tools/prepare-expired-token.mjs`: token nằm `.local/expired-token.private.json` đã ignore. Evidence công khai ở evidence/api-a/expired-token-fixture.json chỉ có metadata; chữ ký đúng và expiry quá hạn được xác minh bằng thư viện offline. Không gọi API, không suy TTL/revocation. Regenerate sau reset/đổi key, map biến expired_valid_signature_tokenA khi tạo collection.
