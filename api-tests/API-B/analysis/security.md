# Security Test Design — API-B (`POST /api/checkout`)

## 1. Ma trận áp dụng SEC-01–SEC-07

| ID | Trạng thái cho API-B | Lý do / Phạm vi |
|---|---|---|
| SEC-01 | `NOT_APPLICABLE` | Lưu mật khẩu thuộc đăng ký/đăng nhập (FR-01/02). |
| SEC-02 | `IN_SCOPE` | Yêu cầu JWT hợp lệ trên `POST /api/checkout` và các API giỏ/đơn hàng (B-023–B-027). |
| SEC-03 | `IN_SCOPE` | Bảo vệ endpoint Admin `PUT /api/admin/orders/:id/status` trong workflow FR-10 (B-030). |
| SEC-04 | `PARTIAL_BOUNDARY` | FR-18 yêu cầu escape `shipping_address` trên UI; tầng API chỉ quan sát lưu/trả chuỗi HTML (B-032, `GAP-B-12`). |
| SEC-05 | `PARTIAL_BEHAVIORAL` | Kiểm tra tác động hành vi an toàn với SQL literal (B-031); không chứng minh query parameterization nội bộ (`GAP-B-11`). |
| SEC-06 | `DELEGATED_TO_API_A` | Yêu cầu chính ở FR-04; trên checkout vẫn kiểm tra RISK mass-assignment `role/user_id/status` (B-028). |
| SEC-07 | `NOT_APPLICABLE` | OTP đặt lại mật khẩu thuộc FR-03. |

## 2. Permission Matrix

| Actor | Operation | Owner | Field scope | Policy | Source |
|---|---|---|---|---|---|
| Anonymous / Bad JWT | `POST /api/checkout` | Bất kỳ | Bất kỳ | DENY | FR-08, SEC-02 |
| User A (`role=user`) | `POST /api/checkout` | Cart A | `shipping_address` (server tự tính total) | ALLOW (không cho ghi đè `user_id/status/role`) | FR-08, FR-10, FR-11 |
| User B (`role=user`) | `GET /api/orders/:idA`, `PUT /api/orders/:idA/cancel` | Order A | — | DENY | FR-11 |
| User A (`role=user`) | `PUT /api/admin/orders/:id/status` | Bất kỳ | `status` | DENY | FR-12, SEC-03 |
| Admin (`role=admin`) | `PUT /api/admin/orders/:id/status` | Bất kỳ | `status` hợp lệ theo FR-10 | ALLOW (theo State Machine) | FR-10, FR-12, FR-18 |

## 3. Danh sách Security Checks

- `SC-AUTH-1..5` (B-023–B-027): Thiếu header, sai định dạng, sai chữ ký, sửa claim `sub` sang B, token hết hạn đúng chữ ký (có allowed control + kiểm tra không tạo đơn + không xóa giỏ).
- `SC-FIELD-1` (B-028): Extra fields `user_id=B`, `status="delivered"`, `role="admin"`.
- `SC-OWN-1` (B-029): Cô lập giỏ hàng & đơn hàng giữa actor A và B.
- `SC-AUTHZ-ADMIN` (B-030): User thường gọi API Admin chuyển trạng thái đơn.
- `SC-SQL-BEH` (B-031) & `SC-XSS-OBS` (B-032): Ranh giới injection và HTML literal.
- `RP-CART-PRICE` (B-021): Rủi ro business integrity khi sửa `price` trong `POST /api/cart`.
