# Decision Table Testing — API-B (`POST /api/checkout`)

Áp dụng quy trình 4 bước từ bài giảng *Decision Table Testing* (slide 3–8): Identify Causes/Effects → Original Table → Reduce Table (có mapping) → Test Candidates.

## 1. Causes và Effects

| ID | Loại | Predicate / Hành động | Giá trị | Nguồn |
|---|---|---|---|---|
| C1 | Cause | JWT hợp lệ (`Authorization: Bearer <token>`) | T / F | SRS FR-08, SEC-02 |
| C2 | Cause | Giỏ hàng có ít nhất 1 sản phẩm (`cart.length > 0`) | T / F | SRS FR-07, FR-08 |
| C3 | Cause | `client.total_amount == cartTotal` | T / F | SRS FR-08 |
| E1 | Effect | Từ chối xác thực, không tạo đơn, giữ nguyên giỏ | X / — | SRS FR-08, SEC-02 |
| E2 | Effect | Tạo đơn hợp lệ với `persisted_total == cartTotal`, `status = pending`, xóa giỏ | X / — | SRS FR-08, FR-10 |
| E3 | Effect | Cấm lưu `client.total_amount` sai (nếu tạo đơn phải dùng `cartTotal`; nếu từ chối giữ nguyên giỏ) | X / — | SRS FR-08 (`GAP-B-03`) |
| E4 | Effect | Hành vi giỏ trống chưa chốt (quan sát) | UNKNOWN | `GAP-B-02` |

## 2. Bảng nguyên bản (2³ = 8 tổ hợp)

| Rule ID | C1 (JWT) | C2 (Cart≠∅) | C3 (Total=Cart) | Feasibility | Effects | Oracle |
|---|---|---|---|---|---|---|
| DT-R1 | T | T | T | FEASIBLE | E2 | `OR-B-CHECKOUT-OK` |
| DT-R2 | T | T | F | FEASIBLE | E3 | `OR-B-SERVER-TOTAL` |
| DT-R3 | T | F | T (total=0) | UNKNOWN | E4 | `OR-OBS` (`GAP-B-02`) |
| DT-R4 | T | F | F (total>0) | FEASIBLE | E3 + E4 | `OR-B-SERVER-TOTAL` |
| DT-R5 | F | T | T | FEASIBLE | E1 | `OR-B-AUTH-DENY` |
| DT-R6 | F | T | F | FEASIBLE | E1 | `OR-B-AUTH-DENY` |
| DT-R7 | F | F | T | FEASIBLE | E1 | `OR-B-AUTH-DENY` |
| DT-R8 | F | F | F | FEASIBLE | E1 | `OR-B-AUTH-DENY` |

## 3. Rút gọn có truy vết

| Reduced Rule ID | Original IDs | Don't-care | Chứng minh tương đương | TC đại diện |
|---|---|---|---|---|
| `DT-R1` | DT-R1 | Không | Giữ nguyên | B-001 |
| `DT-R2` | DT-R2 | Không | Giữ nguyên | B-004 (và B-005..B-008) |
| `DT-R3` | DT-R3 | Không | Chưa gộp vì hành vi empty-cart là `UNKNOWN` | B-020 |
| `DT-R4` | DT-R4 | Không | Giữ nguyên: giỏ rỗng nhưng client gửi tổng dương | B-022 |
| `DT-RED-AUTH` | DT-R5, DT-R6, DT-R7, DT-R8 | C2=`-`, C3=`-` | Theo FR-08 và SEC-02, lớp xác thực từ chối mọi request thiếu/sai JWT với cùng kết quả (từ chối, 0 đơn mới, giỏ không đổi) bất kể giỏ hay tổng tiền | B-023 (và B-024..B-027) |

*Lưu ý phương pháp:* Mapping `DT-RED-AUTH` đại diện 4 cột gốc nhưng 1 đại diện cho dấu `-` không chứng minh đã chạy mọi tổ hợp đa lỗi (như thiếu JWT đồng thời sai `total_amount` — tổ hợp đa lỗi có thể bổ sung khi cần).
