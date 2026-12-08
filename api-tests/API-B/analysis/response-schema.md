# Response Schema Testing — API-B (`POST /api/checkout`)

## 1. Đánh giá Contract & Dialect

- Nguồn duy nhất: `eshop-sut/api_specification.md §4.3`.
- Tài liệu chỉ mô tả endpoint và ví dụ request body; **không có OpenAPI spec, JSON Schema, mã HTTP status cụ thể, media type header hay cấu trúc success/error response body**.
- Theo quy tắc `response-schema-testing/SKILL.md`: thiếu contract **không phải** là `NOT_APPLICABLE`. Nhánh vẫn `SELECTED`, ghi `GAP-B-01` và giữ 2 biến thể ở trạng thái `UNKNOWN` / `OBSERVATION`; tuyệt đối không lấy response SUT hoặc suy đoán để biến thành schema oracle.

## 2. Biến thể quan sát

| ID | Operation / Variant | Điều kiện kích hoạt | Oracle | TC |
|---|---|---|---|---|
| `RS-OK` | `POST /api/checkout` — success | JWT A hợp lệ + giỏ có sản phẩm + nominal body | `OR-OBS` (`GAP-B-01`) | B-045 |
| `RS-ERR` | `POST /api/checkout` — error | Thiếu JWT header | `OR-OBS` (`GAP-B-01`) | B-046 |

Coverage schema chính thức hiện là `0/0 feasible (2 UNKNOWN)` — giữ mở cho đến khi có API response contract chính thức.
