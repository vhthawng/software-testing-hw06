# State Transition Testing — API-B (`POST /api/checkout` & FR-10 Order Lifecycle)

Áp dụng bài giảng *State Transition Testing* (slide 2, 6, 9, 15–19): State/Event/Guard model, Complete Table (gồm cả chuyển đổi bị cấm), State/Transition/Invalid/1-Switch coverage (1-switch = 2 chuyển đổi hợp lệ liên tiếp).

## 1. Hai mô hình trạng thái trong phạm vi

1. **Cart-to-Order lifecycle (FR-08):** `CartNonEmpty` —(`POST /api/checkout` hợp lệ)→ `CartEmpty + Order(pending)` —(nạp giỏ mới + checkout2)→ `Order2(pending)` (B-033); gửi lặp lúc `CartEmpty` → probe `GAP-B-02/GAP-B-07` (B-034).
2. **Order State Machine (FR-10):** 5 trạng thái: `pending` (initial), `confirmed`, `shipping`, `delivered` (final), `canceled` (final).

## 2. Bảng chuyển đổi đầy đủ (FR-10)

| Transition ID | Source | Event / API | Guard / Actor | Target / Rejection | Classification | Oracle / TC |
|---|---|---|---|---|---|---|
| `TR-01` | `pending` | `PUT /api/admin/orders/:id/status` (`confirmed`) | Admin | `confirmed` | VALID | `OR-B-STATE-VALID` / B-035 |
| `TR-02` | `confirmed` | `PUT /api/admin/orders/:id/status` (`shipping`) | Admin | `shipping` | VALID | `OR-B-STATE-VALID` / B-035 |
| `TR-03` | `shipping` | `PUT /api/admin/orders/:id/status` (`delivered`) | Admin | `delivered` | VALID | `OR-B-STATE-VALID` / B-035 |
| `TR-04-USER` | `pending` | `PUT /api/orders/:id/cancel` | User owner | `canceled` | VALID | `OR-B-STATE-VALID` / B-036 |
| `TR-04-ADMIN` | `pending` | `PUT /api/admin/orders/:id/status` (`canceled`) | Admin | `canceled` | VALID | `OR-B-STATE-VALID` / B-038 |
| `TR-05-USER` | `confirmed` | `PUT /api/orders/:id/cancel` | User owner | `canceled` | VALID | `OR-B-STATE-VALID` / B-037 |
| `INV-01` | `shipping` | `PUT /api/orders/:id/cancel` | User owner | Reject; giữ `shipping` | INVALID | `OR-B-STATE-INVALID` / B-039 |
| `INV-02` | `delivered` | Bất kỳ event đổi trạng thái nào | Admin / User | Reject; giữ `delivered` | INVALID | `OR-B-STATE-INVALID` / B-040 |
| `INV-03` | `canceled` | Bất kỳ event đổi trạng thái nào | Admin | Reject; giữ `canceled` | INVALID | `OR-B-STATE-INVALID` / B-041 |
| `INV-04-SKIP` | `pending`/`confirmed` | Nhảy cóc (`pending→shipping`, `pending→delivered`, `confirmed→delivered`) | Admin | Reject; giữ nguyên state | INVALID | `OR-B-STATE-INVALID` / B-042 |
| `INV-04-BACK` | `confirmed`/`shipping` | Đi ngược (`confirmed→pending`, `shipping→confirmed`) | Admin | Reject; giữ nguyên state | INVALID | `OR-B-STATE-INVALID` / B-043 |
| `SC-AUTHZ-ADMIN` | `pending` | `PUT /api/admin/orders/:id/status` (`confirmed`) | User (non-admin) | Reject; giữ `pending` | INVALID (AuthZ) | `OR-B-ADMIN-ONLY` / B-030 |
| `ST-GAP-SHIP-CANCEL` | `shipping` | `PUT /api/admin/orders/:id/status` (`canceled`) | Admin | Quan sát (`GAP-B-06`) | UNSPECIFIED | `OR-OBS` / B-044 |

## 3. Chuỗi 1-Switch (N = 1, mỗi chuỗi gồm N+1 = 2 cạnh hợp lệ liên tiếp)

- `SW-01`: `pending → confirmed → shipping` (B-035)
- `SW-02`: `confirmed → shipping → delivered` (B-035)
- `SW-03`: `pending → confirmed → canceled` (B-037)

Mỗi bước trong chuỗi đều có bước `GET /api/orders/:id` hậu kiểm trạng thái thực tế.
