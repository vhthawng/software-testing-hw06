# Security Test Design — API-C (`PUT /api/products/:id`)

## Ma trận áp dụng SEC-01–SEC-07

| ID | Trạng thái | Lý do |
|---|---|---|
| SEC-01 | `NOT_APPLICABLE` | Lưu mật khẩu thuộc FR-01/02. |
| SEC-02 | `IN_SCOPE` | FR-12 bắt buộc JWT hợp lệ trên `PUT /api/products/:id` (C-029–C-033). |
| SEC-03 | `IN_SCOPE` | FR-12 bắt buộc `role = "admin"` (C-034, C-032). |
| SEC-04 | `PARTIAL_BOUNDARY` | HTML/script trong `name/description` chỉ quan sát tầng API (C-037, `GAP-C-09`). |
| SEC-05 | `PARTIAL_BEHAVIORAL` | SQL literal trong `name/description` kiểm tra không hỏng `control` product (C-036); không chứng minh parameterization nội bộ (`sec:sql_parameterized_proof`). |
| SEC-06 | `NOT_APPLICABLE` | Thuộc FR-04 (API-A). |
| SEC-07 | `NOT_APPLICABLE` | OTP thuộc FR-03. |

Bổ sung kiểm tra field protection: gửi thêm `id = control.id` trong body khi gọi `PUT /api/products/:targetId` (C-035) để bảo đảm không ghi đè sản phẩm khác.
