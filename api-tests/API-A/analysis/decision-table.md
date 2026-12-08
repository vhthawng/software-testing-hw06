# Decision Table — analysis_only

J=JWT hợp lệ; P=phone hợp lệ; R=gửi role extra cần thay đổi. Name/address nominal. Không dùng bảng này để suy missing/null ngoài đặc tả.

| Luật | J | P | R | Kết quả có oracle |
|---|---|---|---|---|
| D1 | T | T | F | Basic fields cập nhật chính chủ được lưu |
| D2 | T | F | F | Phone sai không được chấp nhận lưu |
| D3 | T | T | T | Role không đổi; reject whole hoặc ignore extra chưa rõ |
| D4 | T | F | T | Không lưu phone sai, không đổi role; precedence chưa rõ |
| D5 | F | T | F | Không có quyền ghi hồ sơ |
| D6 | F | F | F | Không có quyền ghi hồ sơ |
| D7 | F | T | T | Không có quyền ghi hồ sơ/role |
| D8 | F | F | T | Không có quyền ghi hồ sơ/role |

Không rút gọn vì chưa chứng minh tương đương mọi response/side effect. Tập chọn có D1/D2/D3/D5; D4/D6/D7/D8 DEFERRED vì nhiều lỗi/thiếu precedence, tránh nhân tổ hợp để đủ số. Báo selected rules 4/4 riêng với original combinations 4/8 được đại diện, không báo 8/8. Tất cả chưa chạy.

## HUMAN extension

A-044 bổ sung D6 (JWT không hợp lệ + phone sai), nâng số original combinations được chọn từ 4/8 lên 5/8. D4/D7/D8 tiếp tục deferred. Bảng/snapshot trước extension vẫn giữ riêng.

## Review lần hai

Review lần hai: A-048 mới bổ sung D4; current selected original rules D1–D6 = 6/8, D7/D8 còn deferred.
