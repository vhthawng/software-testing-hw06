# State Transition — analysis_only

FR-04 không có lifecycle đóng như order. Chỉ chọn mô hình **trạng thái dữ liệu** P0=baseline, P1=giá trị mới thứ nhất, P2=giá trị mới thứ hai; guard gồm JWT và valid input. Auth là context/guard, không tạo entity states giả.

| Từ | Event/guard | Sau | Phân loại |
|---|---|---|---|
| P0 | PUT valid thứ nhất | P1, GET xác minh | VALID |
| P1 | PUT valid thứ hai | P2, GET xác minh | VALID |
| P1 | Phone sai, các field khác giữ nominal | Không chấp nhận lưu phone sai | INVALID attempt; không suy atomic đa field |
| P0/P1 | JWT không hợp lệ | Không có tác động ghi | INVALID attempt theo SEC-02 |

Chọn 1-switch P0→P1→P2, kiểm tra sau từng bước. Không suy coverage tất cả profile values hoặc mọi chuỗi. FR-10, cancellation và trạng thái order dành cho API-B. Reset/cleanup theo fixture recipe.
