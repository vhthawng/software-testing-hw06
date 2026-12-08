# Response Schema Testing — API-C (`PUT /api/products/:id`)

- `api_specification.md §3.2–3.3` không có OpenAPI/JSON Schema, HTTP status code hay error payload contract → ghi `GAP-C-01`.
- Thiết kế 3 probe quan sát (không tính phủ schema chính thức):
  - `C-042`: Biến thể success response của `PUT /api/products/:id`.
  - `C-043`: Biến thể error response khi thiếu JWT (kèm assertion từ chối 4xx theo `SEC-02`).
  - `C-044`: Đối chiếu kiểu dữ liệu trường `price` trong `GET /api/products/:id` giữa sản phẩm có ID chẵn và ID lẻ (risk probe về tính nhất quán kiểu JSON).
