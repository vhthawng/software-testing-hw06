# State models and coverage

## Cơ sở phương pháp

Tổng hợp bài giảng **State Transition Testing**: slide 2 finite state machine và state table cho invalid transitions; slide 6 state/transition coverage; slide 9 N-switch; slide 15-19 bảng chuyển đổi và test theo precondition, event, action. Ví dụ bài giảng minh họa phương pháp, không làm yêu cầu của SUT.

## Model

State có predicate kiểm chứng; event là thao tác, guard quyết định khi nào transition xảy ra, action là effect. Cùng state/event có thể có targets khác nhau theo guards. Guard overlap/thiếu là gap; chỉ chấp nhận nondeterminism khi yêu cầu cho phép và có oracle cho tập kết quả.

Bảng state/event xét mọi ô trong scope, kể cả ô không có cạnh trên hình. API nhận target có thể cần bảng source/target/actor/guard; cặp source/target không phân biệt được mọi event.

- `INVALID`: yêu cầu hoặc model đóng cấm attempt, thiết kế negative test.
- `UNSPECIFIED`: chưa biết allow/reject, không tự chọn.
- `UNREACHABLE`: không có đường setup khả thi trong context/scope, ghi chứng minh hoặc giới hạn fixture.
- `VALID`: có căn cứ và guard có thể thỏa.

Final state cấm outgoing transitions khi yêu cầu quy định; không suy ra thao tác đọc cũng bị cấm. Xét self-loop riêng.

## Coverage

- State: số state kiểm tra / số state trong scope.
- Valid transition: số valid edges kiểm tra / tổng valid edges trong scope.
- Invalid attempt: số attempts bị cấm kiểm tra / tập invalid attempts đã xác định.
- N-switch: chuỗi **N+1** valid transitions liên tiếp; 0-switch là một edge, 1-switch là hai edges. Kiểm tra guards/reachability/context, không chỉ nối hình thức trên đồ thị.

Tách `designed/executed/verified`; setup edge chỉ tính coverage khi có assertion kiểm chứng. Mẫu số rỗng ghi `N/A`. State coverage không suy ra transition coverage, transition coverage không suy ra 1-switch.

## Sequences

Ghi fixtures/reset và setup hợp lệ để đạt source. DB update trực tiếp chỉ là fixture khi đã nằm trong cấu hình được phép và được mô tả. Mỗi bước có request, actor, input, expected action/state và cách quan sát. Thời gian có mốc, clock/timezone nếu liên quan, ngưỡng và tolerance có căn cứ.

Replay, duplicate và concurrency chỉ chọn theo yêu cầu/rủi ro; thiếu idempotency semantics thì ghi risk probe/gap. Assertion thiếu oracle giữ `OBSERVATION`.
