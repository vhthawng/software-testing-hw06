# API-B — Phân tích POST /api/checkout

Pool B, FR-08 Checkout (kèm workflow trạng thái đơn hàng FR-10 và ownership FR-11 theo [phạm vi Giai đoạn 0](../../docs/phase-00-scope.md)). Target duy nhất là `POST /api/checkout`; các API login, products, cart, orders và admin order-status chỉ là operation phụ trợ setup/oracle/workflow, không tính thêm số API mục tiêu.

- [Nguồn & SHA-256](sources.json), [Yêu cầu nguyên tử](requirements.json), [Rủi ro](risks.json), [Gaps](unresolved-questions.md), [Fixture recipe](fixtures.md).
- Mã `B-*` là ID truy vết nội bộ; mã yêu cầu thật của SRS là `FR-08`, `FR-10`, `FR-11`, `FR-12`, `FR-18`, `SEC-02`, `SEC-03`, `SEC-04`, `SEC-05`. Không nhập test case, bug hay giả định từ HW02.

| Nhánh `analysis_only` | Trạng thái | Tóm tắt phân tích |
|---|---|---|
| [Domain/BVA](analysis/domain.md) | SELECTED | Phân vùng giỏ hàng (1 item, multi-qty, multi-item); biên phụ thuộc 3-point cho `total_amount` quanh `cartTotal` (`-1 / 0 / +1`, `0`, âm, `1`); RISK probes cho `shipping_address`, empty cart và `cart price` |
| [Decision Table](analysis/decision-table.md) | SELECTED | Bảng 8 tổ hợp `JWT × CartNonEmpty × TotalMatch`; rút gọn có chứng minh 4 cột `JWT=F` thành `DT-RED-AUTH` |
| [State Transition](analysis/state-transition.md) | SELECTED | Chuỗi giỏ hàng sau checkout (FR-08) và toàn bộ Order State Machine 5 trạng thái (FR-10): 5 cạnh hợp lệ, 3 chuỗi 1-switch, đầy đủ nhóm chuyển đổi bị cấm + probe `GAP-B-06` |
| [Security](analysis/security.md) | SELECTED | JWT 5 biến thể (`SEC-02`), Admin role guard (`SEC-03`), ownership A/B (`FR-11`), mass-assignment trường thừa, SQL behavioral (`SEC-05`) và ranh giới HTML/XSS (`SEC-04`) |
| [Response Schema](analysis/response-schema.md) | SELECTED | Có áp dụng nhưng thiếu response contract trong `api_specification.md §4.3`; giữ nghĩa vụ `UNKNOWN` và 2 probe quan sát |

Nghĩa vụ ban đầu (52 mục) lưu tại [obligations-initial.json](obligations-initial.json) và [snapshot chặng phân tích](snapshots/analysis-stage.json) trước khi sinh test; sau AI self-review có 53 nghĩa vụ tại [obligations-current.json](obligations-current.json) (không xóa bất kỳ nghĩa vụ nào).

**Chưa thực thi API, chưa tạo Postman collection/CI và chưa có human verdict.**
