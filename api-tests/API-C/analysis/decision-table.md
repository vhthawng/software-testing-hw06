# Decision Table Testing — API-C (`PUT /api/products/:id`)

## 1. Causes (2⁴ = 16 tổ hợp)
- `C1`: JWT hợp lệ (`T/F`)
- `C2`: `role = "admin"` (`T/F`; bất khả thi khi `C1 = F`)
- `C3`: Input hợp lệ theo FR-15 (`name, price, category_id`) (`T/F`)
- `C4`: Sản phẩm `:id` tồn tại (`T/F`)

## 2. Rút gọn có truy vết

| Reduced Rule | Original Columns | Don't-care | Kết quả / Oracle | TC đại diện |
|---|---|---|---|---|
| `DT-R1` | `(T, T, T, T)` | — | Cập nhật target, giữ nguyên control (`OR-C-UPDATE-OK`) | C-001 |
| `DT-R2` | `(T, T, F, T)` | — | Từ chối 4xx, giữ nguyên target/control (`OR-C-INPUT-REJECT`) | C-004, C-005, C-011, C-020 |
| `DT-R3` | `(T, T, T, F)` | — | Hành vi status mở (`GAP-C-02`), giữ nguyên sản phẩm hiện có | C-027 |
| `DT-RED-AUTH` | 8 cột `C1 = F` | `C2=-, C3=-, C4=-` | Từ chối xác thực 4xx, không sửa dữ liệu (`OR-C-AUTH-DENY`) | C-029–C-033 |
| `DT-RED-ROLE` | 4 cột `(T, F, *, *)` | `C3=-, C4=-` | Từ chối phân quyền 4xx, không sửa dữ liệu (`OR-C-ADMIN-DENY`) | C-034 |

*Lưu ý:* Cột đa lỗi `(T, T, F, F)` (Admin gửi input sai cho ID không tồn tại) được giữ minh bạch là chưa chốt thứ tự ưu tiên lỗi validation vs not-found (`GAP-C-02`).
