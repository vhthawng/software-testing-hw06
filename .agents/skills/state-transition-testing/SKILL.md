---
name: state-transition-testing
description: Thiết kế hoặc review test cho hành vi phụ thuộc lịch sử bằng state model, bảng chuyển hợp lệ và không hợp lệ, state/transition coverage và N-switch sequences.
---

# State Transition Testing

Thiết kế test lifecycle, phiên, bộ đếm và hành vi phụ thuộc lịch sử; tạo chuỗi tái lập để kiểm tra cả chuyển đổi bị cấm. Mặc định viết tiếng Việt.

## Nguồn và phạm vi

Nhận yêu cầu, API contract, initial context, actors/roles, fixtures và coverage targets. Phân biệt entity state, session state và context quyền; actor có thể là guard thay vì tạo state mới. Implementation không xác định cạnh được phép khi yêu cầu nói khác.

Đọc [method.md](references/method.md) khi lập state table hoặc chọn sequences/coverage. Không có hành vi phụ thuộc lịch sử thì ghi `NOT_APPLICABLE` có căn cứ, không dựng state machine giả.

## Quy trình

1. **Model.** Lập states `ST-*`, events `EV-*`, guards, actions; mỗi state có predicate quan sát, nguồn, cách đạt/reset. Xác định initial/final theo yêu cầu. Transition `TR-*` có source, event, guard, target, effects và nguồn.
2. **Complete table.** Xét mọi state/event cùng guards liên quan trong scope. Phân loại `VALID/INVALID/UNSPECIFIED/UNREACHABLE` có căn cứ. Thêm bảng prior/target khi API cho phép yêu cầu target trực tiếp. Cạnh thiếu không tự bị cấm nếu spec chưa xác định model đóng.
3. **Choose coverage.** Chọn state, valid transition, invalid attempt và N-switch. Mặc định thiết kế mọi valid transition trong scope và invalid attempts đã xác định; công bố giới hạn nếu model lớn. N-switch cao hơn là lựa chọn có chi phí.
4. **Build sequences.** Candidate có đường setup hợp lệ tới source, requests/events, actor, guard data, expected từng bước, final-state check và reset/cleanup. Tách invalid attempts có thể ảnh hưởng nhau. Không dùng target bị cấm làm expected state sau rejection.
5. **Review.** Kiểm tra reachability, tính liên tục chuỗi, guard satisfiability, final states, fixture/reset và oracle. Timeout/counter cần mốc và điểm quan sát có nguồn, không dùng thời gian chờ tùy ý thay cho model.

## Oracle và output

Expected gồm actions và state sau event, không chỉ HTTP response. Chỉ khẳng định side effects/state không đổi khi có căn cứ. Thiếu quy tắc ghi gap và `OBSERVATION`, tiếp tục phần độc lập. Oracle `SPEC/STANDARD/INVARIANT/OBSERVATION` có source/rationale từng assertion; không lấy state SUT làm expected cho chính nó.

Standalone: `analysis.md` chứa sources, states/events/guards, model/table, gaps, sequences, oracles và coverage; `test-cases.md` chứa summary/cards. Card gồm ID/title, basis `SPEC/RISK/SPEC+RISK`, requirement/risk IDs, technique, state/transition/sequence IDs, preconditions/setup, data/request, steps cùng assertions và oracle/source từng bước, cleanup, actual/status/evidence/bug. Chưa chạy giữ `Not Run`, không tạo actual/evidence.

Bảng chính: `Transition ID | Source | Event | Guard/actor | Target or rejection | Action | Classification | Source/oracle`. Sequence: `ID | Setup path | Target transitions/attempts | Steps | Reset`. Coverage tách states, valid edges, invalid attempts và selected N-switch; giữ phần chưa phủ/không đạt cùng lý do, mẫu số rỗng ghi `N/A`.

Khi orchestrator gọi, đọc contract được truyền; trả model, sequences/candidates, obligations, gaps và sources thay vì bộ test cuối thứ hai. Human evaluation, execution và bug reporting nằm ngoài phạm vi thiết kế.
