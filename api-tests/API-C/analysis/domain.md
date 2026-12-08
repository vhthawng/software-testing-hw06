# Domain Testing & BVA — API-C (`PUT /api/products/:id`)

## 1. Biến đầu vào và quy tắc SPEC (FR-15)

| Biến | Vị trí | Ràng buộc SPEC | Nguồn |
|---|---|---|---|
| `Authorization` | Header | `Bearer <JWT>` hợp lệ với `role="admin"` | SRS FR-12, SEC-02/03 |
| `:id` | Path | ID sản phẩm cần sửa (thiếu quy định non-existent/non-numeric → `GAP-C-02`) | API §3.3 |
| `name` | Body | Bắt buộc, `1 <= len <= 255` ký tự | SRS FR-15 |
| `price` | Body | Bắt buộc, số dương `> 0` (biên mở; 3-point `-1 / 0 / 1`) | SRS FR-15 |
| `category_id` | Body | Bắt buộc, phải tồn tại trong `GET /api/categories` | SRS FR-15; API §3.4 |
| `description`, `imageUrl` | Body | Không có ràng buộc cụ thể trong SRS/API spec → `GAP-C-04`/`GAP-C-06` | API §3.3 |

## 2. Bảng điểm biên & phân vùng chính

- **`name` (đóng `[1, 255]`):** `""` (off, C-005), `"A"` (on, C-002), `255` ký tự (on, C-003), `256` ký tự (off, C-004), thiếu (C-007), `null` (C-008); RISK probes: `"   "` (C-006), `12345` (C-009), Unicode 255 ký tự (C-010).
- **`price` (mở `> 0`, 3-point tiền tệ):** `-1` (off dưới, C-012), `0` (on biên mở → INVALID, C-011), `1` (off dương nguyên, C-014), `-100000` (C-013), thiếu (C-016), `null` (C-017), `"abc"` (C-018); RISK probes: `0.01` (C-015), `"150000"` (C-019).
- **`category_id`:** tồn tại `cat2` (C-001), không tồn tại `max+9999` (C-020), `0` (C-021), thiếu (C-022), `null` (C-023).
- **RISK probes khác:** `description/imageUrl` rỗng (C-024), partial body thiếu `description/imageUrl` (C-025), `imageUrl` không phải URL (C-026), path `:id=999999` (C-027), path `:id="abc"` (C-028).
