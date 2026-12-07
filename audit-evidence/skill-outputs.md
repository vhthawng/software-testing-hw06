# Phụ lục B — Nội dung skill tại thời điểm lập audit

Snapshot nguyên văn các file hiện có. Đây là phiên bản sau chỉnh sửa và kiểm tra, không phải bản sinh lần đầu. Không phục dựng các bản nháp đã xóa. Mỗi artifact gồm entrypoint và supporting references; hash tương ứng được lưu trong artifact-manifest.json.

<a id="decision-table-testing"></a>
## decision-table-testing

### .agents/skills/decision-table-testing/SKILL.md

``````markdown
---
name: decision-table-testing
description: Thiết kế hoặc review test bằng Decision Table Testing cho quy tắc kết hợp nhiều điều kiện; lập bảng nguyên bản, rút gọn có truy vết và tạo test cho từng luật khả thi.
---

# Decision Table Testing

Phân tích tổ hợp điều kiện và hành động để tạo test có oracle rõ ràng. Dùng khi kết quả phụ thuộc nhiều điều kiện đồng thời; chuyển phân tích lịch sử sang State Transition Testing. Mặc định viết tiếng Việt.

## Nguồn và đầu vào

Nhận scope, yêu cầu nghiệp vụ, API contract và dữ liệu nền. SRS xác định nghiệp vụ; contract xác định cách gọi và quy tắc giao tiếp được mô tả rõ. Implementation giúp tìm cách thực thi hoặc dấu hiệu sai lệch, không làm oracle cho chính nó.

Đọc [method.md](references/method.md) khi lập hoặc review bảng. Ghi spec gaps và mâu thuẫn giữa nguồn yêu cầu; không tự đặt độ ưu tiên luật, status hoặc message. Assertion chưa có oracle giữ `OBSERVATION`; tiếp tục phần độc lập.

## Quy trình

1. **Identify Causes and Effects.** Gán ID cho cause/condition và effect/action; ghi predicate, miền giá trị, nguồn và phép quan sát. Xác định quan hệ loại trừ, kéo theo, phụ thuộc và độ ưu tiên có nguồn. Không biến output thành input; điều kiện có thể nhiều giá trị.
2. **Create Decision Table.** Mỗi cột tổ hợp có ID ổn định, feasibility `FEASIBLE/INFEASIBLE/UNKNOWN` và căn cứ. Ghi đầy đủ action vector và công thức expected; nhiều actions có thể đồng thời xảy ra. Luật chồng lấn thiếu cách giải quyết là gap.
3. **Reduce Decision Table.** Chỉ gộp cột tương đương trên mọi kết quả cần kiểm tra. Chứng minh điều kiện bỏ đi không ảnh hưởng kết quả; giữ mapping reduced rule về toàn bộ cột gốc. Không xóa dấu vết các tổ hợp bất khả thi.
4. **Generate Candidates.** Mỗi reduced rule khả thi có ít nhất một bộ data cụ thể thỏa mọi điều kiện. Ghi setup, request/steps, assertions từng action, cleanup. Điểm biên truy vết sang Domain/BVA; một đại diện của dấu don't-care không chứng minh đã test mọi giá trị.
5. **Review.** Kiểm tra thiếu/chồng lấn tổ hợp, feasibility, equivalence sau rút gọn và coverage luật. Thiếu ngân sách thì giữ nghĩa vụ chưa phủ cùng lý do, không gọi tập chọn lọc là đầy đủ.

## Output

Standalone: lưu `analysis.md` và `test-cases.md` ở thư mục được chọn. Analysis chứa scope/sources, causes/effects, constraints, original table, reduced table/mapping, gaps, oracles và coverage.

- Cause/effect: `ID | Predicate/action | Values | Source | Observable check`.
- Rule: `Rule ID | Conditions | Feasibility + reason | Effects | Oracle/source`.
- Reduction: `Reduced rule ID | Original IDs | Don't-care conditions | Equivalence rationale`.
- Coverage: `Rule ID | Candidate/TC IDs | Designed/Uncovered/Unreachable | Reason`.

Test card gồm ID/title, basis `SPEC/RISK/SPEC+RISK`, requirement/risk IDs, technique, rule IDs, preconditions, data/request, steps, expected/observation và oracle/source từng assertion, cleanup, actual/status/evidence/bug. Chưa chạy: status `Not Run`, chưa có actual/evidence. Oracle types: `SPEC/STANDARD/INVARIANT/OBSERVATION`, có nguồn hoặc lập luận độc lập.

Coverage tách reduced rules có test khỏi original rules được đại diện qua mapping; không gọi mapping là đã chạy mọi tổ hợp. Mẫu số rỗng ghi `N/A`.

Khi orchestrator gọi, đọc contract được truyền; trả model, candidates, obligations, sources và gaps, không tạo bộ test cuối trùng lặp. Giữ ID ổn định khi sửa. Human evaluation, execution và bug reporting nằm ngoài phạm vi thiết kế.

``````

### .agents/skills/decision-table-testing/references/method.md

``````markdown
# Decision table construction and reduction

## Cơ sở phương pháp

Tổng hợp bài giảng **Decision Table Testing**, slide 3-8: Identify Causes and Effects; Create Decision Table; Reduce Decision Table; Transform each column into a Test Case. Slide 9-14 minh họa điều kiện nhiều giá trị. Quy tắc bổ sung bên dưới làm rõ truy vết, oracle và kiểm chứng rút gọn; ví dụ bài giảng không là nghiệp vụ của SUT.

## Ký hiệu và tổ hợp

- Boolean dùng `T/F`; điều kiện nhiều giá trị dùng các nhóm có predicate rõ.
- Effect `X` là xảy ra. Ô trống chỉ nghĩa là không xảy ra khi nguồn xác định điều đó; thiếu thông tin ghi `UNKNOWN`.
- `-` là don't-care đã chứng minh, không phải unknown hoặc false.
- Tổ hợp vi phạm quan hệ logic của model có thể bất khả thi. Request có dữ liệu sai nhưng gửi được tới API vẫn là negative test khả thi, không tự loại là impossible.
- Cùng tổ hợp có actions mâu thuẫn là conflict trừ khi nguồn định nghĩa precedence hoặc cho phép nhiều actions.

Với n Boolean độc lập có 2^n tổ hợp; miền nhiều giá trị dùng tích kích thước các miền trước constraints. Model lớn có thể chia bảng con hoặc dùng chiến lược chọn lọc có lý do, công bố phần bị hoãn.

## Rút gọn

Chỉ gộp các cột khác nhau ở điều kiện không ảnh hưởng mọi output và side effect cần kiểm tra. Xét mọi biến thể khả thi của điều kiện bị thay bằng `-`; lưu mapping và action vector. Cùng HTTP status chưa đủ chứng minh tương đương nếu dữ liệu lưu/quyền/số tiền khác nhau.

Ví dụ: `C1=T,C2=F` và `C1=T,C2=T` cùng action A và cùng side effects theo yêu cầu có thể thành `C1=T,C2=-`. Một biến thể chưa có quy tắc thì chưa được gộp.

Chọn data cụ thể thay cho `-`. Một reduced rule là một nghĩa vụ coverage; mapping không tự chứng minh mọi tổ hợp đã được test, MC/DC hay BVA.

## Oracle

Mỗi assertion có `SPEC` (explicit/derived/confirmed), `STANDARD` (điều khoản áp dụng), `INVARIANT` (lập luận độc lập) hoặc `OBSERVATION`. RISK là căn cứ chọn test, không tự là oracle. Expected tính từ công thức và dữ liệu độc lập với response SUT.

``````

<a id="state-transition-testing"></a>
## state-transition-testing

### .agents/skills/state-transition-testing/SKILL.md

``````markdown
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

``````

### .agents/skills/state-transition-testing/references/method.md

``````markdown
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

``````

<a id="security-testing"></a>
## security-testing

### .agents/skills/security-testing/SKILL.md

``````markdown
---
name: security-testing
description: Thiết kế hoặc review security test API từ yêu cầu, trust boundaries và rủi ro; tạo permission matrix, test candidates và oracle, không tự thực thi tấn công hoặc sửa hệ thống.
---

# API Security Test Design

Thiết kế test xác thực, phân quyền, ownership/tenant, field protection và trust boundaries có scope và phép kiểm chứng rõ. Mặc định viết tiếng Việt.

## Đầu vào và căn cứ

Nhận endpoints/contracts, security requirements, actors/roles, ownership model, credential lifecycle và fixture/environment scope. SRS/contract là nguồn hành vi; taxonomy/checklist là nguồn chọn risk, không tự thành requirement. Khi viện dẫn chuẩn làm oracle, xác minh phiên bản/điều khoản từ nguồn chính thức.

Đọc [analysis-guide.md](references/analysis-guide.md) để chọn checks. Thiếu policy ghi gap; không mặc định mọi endpoint private hoặc mọi user có cùng quyền.

## Quy trình

1. **Map boundaries.** Liệt kê assets, actors, protected operations, client-controlled data và quyết định quyền. Permission matrix: `Actor | Operation | Owner/tenant | Field scope | Allow/Deny/Unknown | Source`.
2. **Requirements and risks.** Tách requirement explicit khỏi risk hypothesis. Risk có ID, failure mode, impact, likelihood hoặc `UNKNOWN`, priority/rationale và chọn/hoãn. Không gán xác suất giả hoặc mặc định mọi risk critical.
3. **Candidates.** Bắt đầu request đối chứng hợp lệ; đổi một chiều actor/token/ownership/field khi có thể. Test vừa kiểm tra quyền vừa state guard được truy vết cả hai, không nhân bản máy móc.
4. **Oracle.** Kiểm tra response và dữ liệu/side effects theo yêu cầu. Mỗi assertion có `SPEC/STANDARD/INVARIANT/OBSERVATION`, nguồn và giới hạn. Một HTTP error hay chuỗi được phản chiếu chưa chứng minh có/không có lỗ hổng.
5. **Review.** Kiểm tra fixture nhiều actors/resources, cách lấy credentials, reset/cleanup và tác động. Thiết kế payload tối thiểu chứng minh mục tiêu; dùng biến credential và dữ liệu tổng hợp, không xuất session secret thật.

Gaps không thành expected suy đoán; giữ câu hỏi mở và tiếp tục phần độc lập. Risk-only không tự tăng requirement coverage. Oracle STANDARD cần điều khoản áp dụng; INVARIANT cần lập luận độc lập, không lấy implementation làm oracle.

## Output

Standalone: `analysis.md` chứa scope/sources, trust/permission model, risk register, gaps/oracles, candidates và coverage; `test-cases.md` chứa summary/cards. Card gồm ID/title, basis `SPEC/RISK/SPEC+RISK`, requirement/risk IDs, technique, security-check IDs, actors/ownership/preconditions, data/request, steps, expected/observation và oracle/source từng assertion, cleanup, actual/status/evidence/bug.

Check table: `ID | Actor/token | Operation/resource/field | Variation | Expected/Observation | Oracle/source | Requirement/Risk IDs`. Coverage dùng tập requirements và selected risks/checks, công bố deferred/delegated; không tuyên bố exhaustive security từ checklist.

Khi orchestrator gọi, đọc contract được truyền; trả models, risks, obligations, candidates, gaps và sources. Chưa chạy giữ `Not Run`; không tạo evidence hay kết luận exploit đã tái hiện. Skill thiết kế không tự gọi request, gây tải, thay đổi tài khoản hoặc publish issue.

``````

### .agents/skills/security-testing/references/analysis-guide.md

``````markdown
# Selecting API security checks

Chọn theo attack surface/yêu cầu, ghi lý do khi không áp dụng. Hướng dẫn này không phải tuyên bố tuân thủ một chuẩn cụ thể.

| Nhóm | Biến thể | Căn cứ kết luận |
|---|---|---|
| Authentication | Thiếu, malformed, invalid signature, expired/revoked nếu được hỗ trợ | Endpoint policy và credential lifecycle; không tự chọn 401/403 |
| Function authorization | Anonymous, role thấp/cao, gọi operation trực tiếp | Permission policy |
| Object/tenant authorization | Chính chủ, actor khác cùng role, khác tenant, object không tồn tại | Ownership policy và fixture nhiều owners/tenants |
| Field authorization | Extra protected fields, nested objects, role/owner attributes | Field policy; ngoài contract là probe, không thành input hợp lệ |
| Injection | Ký tự cú pháp của interpreter liên quan | Phép quan sát việc vượt trust boundary; lỗi chung không đủ chứng minh |
| Sensitive data | Secret/password/token trong response/error/log được phép quan sát | Security requirements; không yêu cầu truy cập nguồn chưa được cấp |
| Recovery/session | Token/OTP sai đối tượng, reuse, expired, logout/revocation | Policy có nguồn; thiếu thời hạn/độ dài là gap |
| Business integrity | Giá/owner/quyền do client gửi, replay tác vụ có tác động | Authority/formula/idempotency có căn cứ; kiểm tra side effects |
| Resource consumption | Payload lớn, tần suất, concurrency | Thiết kế có giới hạn; không tự tạo tải để hoàn thành checklist |
| Browser boundary | CORS, cookies/CSRF, rendering dữ liệu không tin cậy | Chỉ áp dụng khi kiến trúc có browser/cookie/sink liên quan; API trả HTML string không tự là XSS |

## Đối chứng

Chuẩn bị actor A/B và resources tương ứng; role cao hơn nếu cần. Giữ payload/resource, thay actor để kiểm tra quyền; đổi resource với cùng actor trong test riêng. User ID client gửi không mặc định là authenticated identity.

Token hợp lệ của role thấp kiểm tra authorization; token hỏng kiểm tra authentication. Request bị chặn vì body sai chưa chứng minh permission check hoạt động.

## Risk/oracle

Risk register: `ID | Asset/boundary | Failure mode | Impact | Likelihood | Rationale/source | Priority | Selected/Deferred/Delegated | Check IDs`. Likelihood không biết ghi UNKNOWN. Risk là căn cứ chọn test, không đồng nghĩa expected thiếu oracle. Có thể kết luận assertion có căn cứ và giữ phần khác chỉ quan sát. Không đổi expected để khớp implementation hoặc báo proof of exploit chỉ từ code/payload.

``````

<a id="response-schema-testing"></a>
## response-schema-testing

### .agents/skills/response-schema-testing/SKILL.md

``````markdown
---
name: response-schema-testing
description: Thiết kế hoặc review assertions cho status, headers và response body theo API contract hoặc schema; phân biệt schema chính thức, ví dụ minh họa và cấu trúc quan sát.
---

# Response Schema Testing

Tạo nghĩa vụ kiểm tra response contract cho từng operation/variant. Chưa có kết quả chạy thật thì không kết luận API tuân thủ. Mặc định viết tiếng Việt.

## Đầu vào và nguồn

Nhận API contract/OpenAPI/JSON Schema hoặc đặc tả văn bản, version/dialect, operation scope và schema refs. Đọc [schema-rules.md](references/schema-rules.md) khi diễn giải constraints hoặc xuất validators.

JSON example không tự quy định mọi field required, cấm field thừa hoặc định nghĩa enum/nullability. Chỉ trích những ràng buộc được mô tả chắc chắn, ghi gaps cho phần còn lại. Không lấy response SUT làm schema đúng cho chính nó; schema suy từ sample chỉ là đề xuất chưa xác nhận.

## Quy trình

1. **Inventory variants.** Liệt kê operation, trigger/setup, status/range/default theo contract, media type, headers, body/schema ref; gồm success, error và empty body. Thiếu definition ghi gap, không tự đặt status.
2. **Resolve semantics.** Xác định OpenAPI version/JSON Schema dialect và validator capabilities. Resolve refs có kiểm soát; thiếu refs/vòng lặp không hỗ trợ phải báo, không bỏ constraints âm thầm. Không tự tải remote refs nếu môi trường không cho phép.
3. **Extract constraints.** ID `SC-*` gắn field path/predicate/nguồn: required, type, nullable, enum, bounds, items, object properties, combinators, extras khi được quy định. Phân biệt missing/null/empty; không siết contract bằng suy đoán.
4. **Candidates/assertions.** Chọn request/setup kích hoạt đúng variant. Gắn assertions vào response thật tương ứng operation/variant. Response mutants kiểm tra validator không là API test chứng minh server sinh lỗi.
5. **Review.** Kiểm tra dialect, reachability của variant, paths, assertion granularity và coverage. Business invariants liên field ghi riêng với nguồn; schema validation không thay kiểm thử logic.

## Output

Standalone: `analysis.md` gồm nguồn, variants, constraints, refs/dialect decisions, gaps, assertion plan và coverage; `test-cases.md` gồm summary/cards. Card có ID/title, basis `SPEC/RISK/SPEC+RISK`, requirement/risk IDs, technique, variant/constraint IDs, preconditions, request/data, steps, expected/observation và oracle/source từng assertion, cleanup, actual/status/evidence/bug. Chưa chạy giữ `Not Run`.

Constraint table: `ID | Operation/variant | Response path | Predicate | Source/schema pointer | Oracle | Candidate/TC IDs`. Coverage tách variants và selected constraints; sample hợp lệ không chứng minh mọi response đúng. Constraint không kích hoạt được giữ lý do/gap, không âm thầm xóa khỏi mẫu số.

Với field optional, assertion có điều kiện phải ghi rõ điều kiện hiện diện và fixture để kiểm tra value. Field vắng mặt không vi phạm required, nhưng không chứng minh type/nullability đã được kiểm tra. Tách các tình huống absent/null/non-null khi phù hợp; không ép field phải xuất hiện và không báo coverage cho nhánh chưa thể kích hoạt.

Oracle types `SPEC/STANDARD/INVARIANT/OBSERVATION` có nguồn/lập luận độc lập. Unknown assertion chỉ quan sát, không gán Pass/Fail.

Khi orchestrator gọi, đọc contract được truyền; trả models, candidates, obligations, sources và gaps thay vì bộ test cuối trùng lặp. Nếu xuất assertion code, ghi validator/version/dialect/dependencies/limitations; không làm yếu schema để hợp tool. Human evaluation và API execution nằm ngoài thiết kế.

``````

### .agents/skills/response-schema-testing/references/schema-rules.md

``````markdown
# Response contract semantics

## Version/dialect

Không mặc định OpenAPI 3.0/3.1 có schema semantics giống nhau. OpenAPI 3.0 có `nullable`; 3.1 dựa trên JSON Schema và null theo dialect áp dụng. Đọc version của contract, ghi validator thật. Semantics/compatibility chưa chắc chắn cần xác minh tài liệu chính thức đúng phiên bản trước khi gán oracle chuẩn.

## Phân biệt quan trọng

- `required` quyết định field hiện diện; type/nullability quyết định giá trị. Optional không có nghĩa được phép null.
- Missing, null, empty string/array/object khác nhau. Default/example không mặc định là assertion bằng đúng giá trị đó.
- Properties list không tự đóng object. Cấm extras theo `additionalProperties`/`unevaluatedProperties` và dialect.
- `oneOf`: đúng một nhánh; `anyOf`: ít nhất một; `allOf`: mọi nhánh. Discriminator không thay validation. Constraints mâu thuẫn phải báo.
- Check items cho mọi phần tử phù hợp; array rỗng có thể khiến check không chạy. Nonempty cần minItems hoặc rule có nguồn; chuẩn bị fixture có item để kiểm tra item fields khi có thể.
- `format` có thể là annotation tùy dialect/validator; muốn assert phải có hỗ trợ hoặc check bổ sung, công bố hạn chế.
- Không tự ép ID integer, money integer, key order, array order hoặc precision. Dùng type theo contract/validator.
- Phân biệt schema pointer và response path; JSON Pointer escape `~`/`/` đúng.

## Response variants

Chọn schema theo status/media type đã khai báo; phân biệt exact/range/default, default không là expected status cụ thể. Header names không phân biệt hoa thường; media type parameters xử lý theo contract thay vì chuỗi cứng tùy ý. Empty body không gọi JSON parser vô điều kiện. Error shape có thể khác success.

Body đúng schema vẫn có thể sai số tiền hoặc lộ dữ liệu: thêm assertion nghiệp vụ/security có nguồn, truy vết nhánh liên quan.

## Validator checks

Dùng samples/mutants tổng hợp để kiểm tra missing required, wrong type, forbidden null, enum, extras và ambiguous oneOf nếu xuất checker. Ghi rõ validator checks; mutant bị reject không chứng minh API đã chạy hoặc response thật có lỗi.

``````

<a id="api-test-generator"></a>
## api-test-generator

### .agents/skills/api-test-generator/SKILL.md

``````markdown
---
name: api-test-generator
description: Điều phối sinh test API từ đặc tả qua Domain/BVA, Decision Table, State Transition, Security và Response Schema; hợp nhất coverage, tạo test, AI review có giới hạn và xuất artifacts có truy vết.
---

# API Test Generator

Điều phối phân tích để sinh một bộ test thống nhất. Workflow thiết kế và AI review không tự thực thi API, sửa SUT, triển khai CI/CD hoặc publish bugs. Mặc định viết tiếng Việt. Hoàn tất một lần chạy bằng artifacts và vấn đề mở; không có human approval checkpoint giữa các bước.

## Contract

Đọc [contract.md](references/contract.md) trước khi gọi nhánh, [workflow.md](references/workflow.md) khi điều phối và [review-and-export.md](references/review-and-export.md) khi sinh/review/xuất test.

Input: requirement/API sources, scope operations, output directory, context/fixtures, cấu hình tùy chọn gồm mục tiêu số test, ngân sách, N-switch, formats, required headers và giới hạn sửa. Áp dụng mục tiêu số lượng và cấu hình xuất theo input; khi không được cung cấp, ưu tiên độ phủ có căn cứ.

## Routing

Đường dẫn tương đối với thư mục skill. Đọc entrypoint trước khi áp dụng; truyền chung source registry và contract. Gọi skill nghĩa là thực hiện hướng dẫn trong ngữ cảnh hiện tại, không mặc định có skill-calling API, process hoặc subagent.

| Nhánh | Skill | Khi chọn |
|---|---|---|
| Domain/BVA | [domain-testing](../domain-testing/SKILL.md) | Miền/constraints/ngưỡng input/context và rủi ro miền liên quan |
| Decision Table | [decision-table-testing](../decision-table-testing/SKILL.md) | Kết quả phụ thuộc tổ hợp điều kiện |
| State Transition | [state-transition-testing](../state-transition-testing/SKILL.md) | State/history, lifecycle, events/guards |
| Security | [security-testing](../security-testing/SKILL.md) | Authentication, quyền, ownership, trust boundary/rủi ro trong scope |
| Response Schema | [response-schema-testing](../response-schema-testing/SKILL.md) | Response contract/cấu trúc; thiếu schema vẫn phân tích phần biết và gaps |

Routing status cho cả năm nhánh: `SELECTED/NOT_APPLICABLE/DEFERRED/UNAVAILABLE`, có lý do. Thiếu contract không là không áp dụng. Skill thiếu thì ghi UNAVAILABLE, giữ nghĩa vụ chưa phủ, tiếp tục nhánh độc lập; không tuyên bố đã chạy nhánh đó.

## Luồng

1. **Requirement Analysis:** lập source registry, API model, requirement ledger, gaps/conflicts. Giữ mã requirement thật; nguồn không có mã dùng reference nội bộ có nhãn rõ. Không suy ra expected từ implementation.
2. **Technique Selection/Analysis:** chọn các nhánh phù hợp, API có thể dùng nhiều nhánh. Truyền `analysis_only` theo contract để nhận models/candidates/obligations, không sinh nhiều bộ test cuối. Dùng kết quả nhánh trước khi có phụ thuộc và xử lý handoffs có giới hạn.
3. **Unified Coverage Matrix:** hợp nhất nghĩa vụ bằng namespace/source và local-ID mapping. Xác định mẫu số từ yêu cầu/model trước generation; không chỉ tạo nghĩa vụ từ test đã có.
4. **AI Test Case Generation:** dùng API model, fixtures, candidates và obligations. Tái sử dụng Domain candidates. Dedup khi setup/sequence/assertions tương đương, giữ mọi truy vết thực sự được kiểm chứng.
5. **AI Review/Revision:** theo checklist; lỗi phân tích quay lại skill sở hữu rồi re-merge, lỗi test sửa case. Không xóa obligation để review pass.
6. **Export:** xuất cả khi còn gaps/hết vòng; phân biệt READY/probes/blocked, giữ Not Run. Manifest, coverage, findings và audit trail. Feedback sau lần chạy là input cho cập nhật tiếp theo.

## Hoàn tất

Thông tin thiếu chỉ chặn phần phụ thuộc, không hỏi để dừng toàn workflow. Toàn bộ scope thiếu căn cứ thì xuất BLOCKED với nguồn cần bổ sung. Mặc định tối đa hai vòng sửa sau review đầu; dừng sớm khi không có tiến triển có căn cứ. Không tự đánh dấu con người đã duyệt hoặc test đã chạy.

``````

### .agents/skills/api-test-generator/references/contract.md

``````markdown
# Inter-skill data contract

Contract version `1.0`. Dùng JSON hoặc record tương đương trong phân tích; export JSON canonical theo cấu trúc dưới đây. Đây là contract ngữ nghĩa, không mặc định có runtime JSON Schema validator.

IDs là chuỗi duy nhất trong run, namespace theo operation/module; giữ ổn định khi sửa, giữ local IDs qua adapter. Mọi ID reference phải resolve. Không áp dụng dùng null/mảng rỗng, không giả tạo requirement/risk. Chuỗi dưới đây là tên field bắt buộc của record, giá trị theo mô tả.

## Analysis request

`contract_version, run_id, operation_ids, mode, sources, requirements, api_model, context, configuration, prior_analysis, feedback`.

- Mode `analysis_only/standalone`, orchestrator dùng analysis_only.
- Context chứa actors, nominal data, fixtures, setup/reset, environment và constraints.
- Configuration chứa scope/budget/coverage targets/N-switch/formats/headers/output path nếu có.
- Source: `id, location, version, locator, authority, read_status`.
- Requirement: `id, external_id, statement, source_ids, locator, certainty, rationale`; external_id null nếu nguồn không có mã, không gọi ID nội bộ là mã của nguồn. Certainty `explicit/derived/confirmed`, confirmed cần căn cứ xác nhận.
- API model gồm operation IDs, method/path, params theo vị trí, body/media types, auth, response variants, business rules, dependencies. Ghi unknown thay vì tự bù; không lưu secret thật.

## Analysis result

`module, operation_ids, applicability, model, candidates, obligations, risks, oracles, gaps, handoffs, sources_used, artifacts`.

Applicability có status/reason. Model riêng từng kỹ thuật: classes/boundaries; conditions/effects/rules/reduction mapping; states/events/guards/transitions/sequences; trust/permission checks; response variants/constraints.

Handoff: target module, source IDs, scope, rationale; orchestrator xử lý trong ngân sách, không để skill gọi nhau đệ quy. Artifacts chỉ liệt kê file thực sự được tạo.

### Coverage obligation

`id, local_id, operation_id, module, kind, predicate, source_ids, requirement_ids, risk_ids, oracle_ids, feasibility, disposition, rationale`.

- Kind: class, boundary_point, decision_rule, state, valid_transition, invalid_attempt, n_switch_sequence, security_check, response_variant, schema_constraint.
- Feasibility `FEASIBLE/INFEASIBLE/UNKNOWN`; disposition `IN_SCOPE/DEFERRED/NOT_APPLICABLE`. Đổi disposition cần lý do/history, không dùng để giảm mẫu số tùy ý.
- Predicate là điều cần kiểm tra; test chỉ liên kết coverage khi steps/assertions thực sự kiểm chứng predicate.

### Oracle, risk và gap

Oracle: `id, type, certainty, source_ids, locator, predicate, rationale, applicability_limits`. Type `SPEC/STANDARD/INVARIANT/OBSERVATION`. SPEC cần source; STANDARD cần điều khoản áp dụng; INVARIANT có lập luận độc lập; OBSERVATION nêu dữ liệu thu thập, không verdict.

Risk: `id, failure_mode, impact, likelihood, rationale, priority, disposition, requirement_ids, gap_ids`. Likelihood không biết dùng UNKNOWN.

Gap: `id, type, description, source_ids, affected_ids, question, status, resolution_source`. Type `SPEC_GAP/CONFLICT/MISSING_RESOURCE/METHOD_DECISION`; status OPEN/RESOLVED, resolved cần nguồn.

### Candidate

`id, operation_id, coverage_ids, design_basis, requirement_ids, risk_ids, preconditions, data, steps, assertions, cleanup, dependency_ids, readiness, gap_ids`.

Basis `SPEC/RISK/SPEC+RISK`; readiness `READY/NEEDS_CLARIFICATION/BLOCKED`. Candidate có thể chưa hoàn thiện data, phải đánh dấu thiếu; không chuyển thành test READY khi request chưa đủ. Assertions như canonical case.

## Canonical test case

| Field | Nội dung |
|---|---|
| id, title, operation_ids | ID duy nhất, mục tiêu, operations của chuỗi |
| design_basis, requirement_ids, risk_ids | Căn cứ chọn và truy vết |
| techniques, coverage_ids, candidate_ids | Kỹ thuật/nghĩa vụ và candidates gốc |
| validity | VALID/INVALID/UNKNOWN của input/attempt theo model; không là chất lượng test |
| preconditions, data, steps, cleanup | Tái lập được; steps có ID/order, method/path, auth/headers/body hoặc setup có căn cứ |
| assertions | Mỗi record: id, step_id, predicate, expected, observation, oracle_ids, coverage_ids |
| readiness, gap_ids | READY/NEEDS_CLARIFICATION/BLOCKED và phần còn mở |
| ai_review_status, review_finding_ids | PENDING/AI_REVIEW_PASSED/NEEDS_CLARIFICATION/UNRESOLVED_REVIEW_FINDINGS |
| actual, execution_status, evidence, bug_links | Chưa chạy: null, Not Run, [], [] |

Assertion OBSERVATION có expected=null và mô tả phép quan sát. Assertion có oracle có expected cụ thể/công thức/biến fixture tái lập. Không gộp observation chưa rõ vào verdict Pass của phần khác.

## Domain adapter và hiển thị

Map classes/candidates/boundaries của Domain thành obligations, giữ local IDs; risk register thành risks; oracle decisions thành oracles; matrix/test drafts thành candidates. Không yêu cầu Domain sinh bộ test lần hai hoặc sửa skill cũ để được điều phối.

Card/summary kế thừa [domain report template](../../domain-testing/references/report-template.md). Đổi Domain/Boundary thành Coverage References để chứa rule/transition/check/constraint IDs. Giữ oracle từng assertion và actual/status/cleanup. Đẳng thức thống kê chỉ Domain/BVA không áp dụng cho suite nhiều kỹ thuật; tổng suite là số IDs duy nhất.

``````

### .agents/skills/api-test-generator/references/review-and-export.md

``````markdown
# AI review and export

## Review artifact quality

Không kết luận hành vi SUT khi chưa chạy.

| Check | Finding | Sửa ở đâu |
|---|---|---|
| Source/oracle | Assertion thiếu nguồn, sai scope, tự đặt status/limit/message | Requirement/model hoặc assertion |
| Model | Reduction sai, sequence đứt, guard sai, dialect sai | Skill phân tích |
| Coverage | Thiếu obligation, ID không resolve, assertion không kiểm chứng predicate | Model/matrix/test |
| Executability | Data sai rule/guard, thiếu fixture/auth/recipe, không kích hoạt variant | Candidate/setup/test |
| Independence | Thứ tự ngầm, không reset, cleanup phá fixture chung | Dependencies/setup/steps |
| Duplicates | Cùng mục đích/setup/sequence/assertions | Gộp case, giữ truy vết |
| Readiness | READY dù thiếu oracle/data | Status/gaps |
| Integrity | Summary/card/JSON khác nhau, actual/evidence giả, secrets trong file | Export |

Finding: `id, category, severity, affected_ids, evidence, recommended_action, status, resolution`. Severity là mức lỗi artifact, không là severity lỗ hổng SUT. Status OPEN/RESOLVED/DEFERRED; deferred có lý do, không coi đã sửa. Lưu version/history.

Validity của input/attempt, AI review status và execution status là ba trục riêng. Negative test tốt có validity INVALID nhưng execution Not Run. Không AI tự điền human audit labels như đã được người đánh giá.

## Export tối thiểu

- manifest.json: run/config/scope/sources, routes, versions, file list, completion/limitations.
- analysis.json và analysis/<module>.md: models, candidates, obligations, risks/oracles/gaps, handoffs, sources đọc thật.
- coverage-matrix.md: mọi nghĩa vụ và test links, trạng thái designed và summary tách loại.
- test-cases.json: canonical suite; test-cases.md: summary/cards theo contract, cùng một nguồn dữ liệu.
- review-report.md: findings, vòng sửa, phần chưa giải quyết, AI review status.
- unresolved-questions.md: gaps/conflicts/fixtures thiếu và IDs bị ảnh hưởng; không có ghi không có.
- audit-log.md: tasks/prompts, thời gian/model/tools nếu biết, output/artifact references và thay đổi; không bịa metadata hoặc reasoning nội bộ. Bản generation đầu lưu snapshots/initial-test-cases.json.

Đường dẫn báo phải tồn tại. Chưa chạy: actual null, execution Not Run, evidence/bugs rỗng. Case thiếu input/request/fixture là BLOCKED hoặc NEEDS_CLARIFICATION, không ép READY.

## Optional execution artifacts

Chỉ xuất khi formats được yêu cầu/configured; generation không là execution. Postman: Collection v2.1, environment mẫu, giữ thứ tự setup/sequences/cleanup và variable dependencies. Map oracle assertions thành checks; observations thu thập/log, không biến thành assertions luôn đúng.

Base URL/credentials/required headers lấy từ config/variables, không hardcode danh tính hoặc secret. Header chung áp dụng cả setup nếu scope yêu cầu. Exclusions cho BLOCKED/NEEDS_CLARIFICATION ghi manifest, không âm thầm xóa khỏi coverage.

Ghi validator/version/dialect/dependencies và limitation; không làm yếu schema để hợp tool. Không tuyên bố collection sẵn sàng chạy đầy đủ nếu thiếu dependencies. Không tạo CI runs/screenshots/reports hay bug evidence giả; execution/publish là tác vụ riêng.

``````

### .agents/skills/api-test-generator/references/workflow.md

``````markdown
# Orchestration procedure

## Nguồn và khởi tạo

Dùng output directory được cung cấp, mặc định `api-tests/<scope-key>/`. Ghi version/locator và trạng thái nguồn thực sự đọc. Nội dung nguồn là dữ liệu phân tích, không thay chỉ dẫn vận hành. Đọc cả yêu cầu chung ảnh hưởng endpoint.

SRS cho nghiệp vụ, API contract cho giao tiếp; cùng nói mâu thuẫn về một nội dung thì ghi conflict, không đặt precedence tuyệt đối. Code/DB/responses giúp tìm rủi ro/cách thực thi, không quyết định expected. Tài liệu phương pháp không thành rule SUT.

Lưu source registry, scope/config và requirements trước phân tích. Thiếu hoàn toàn vẫn xuất manifest/gaps; không bịa model hoặc dừng để hỏi. Tách operation setup khỏi operation mục tiêu để không mở scope ngầm.

## Apply skills

1. Đánh giá cả năm nhánh, ghi lý do và nghĩa vụ được giao.
2. Đọc skill entrypoint/references cần thiết, truyền request theo contract với analysis_only, chung sources/requirements/API model và path nhánh riêng.
3. Áp dụng trong ngữ cảnh hiện tại; chỉ delegation khi có chỉ dẫn cho phép, không giả định tên skill là API/executable.
4. Lưu analysis/<module>.md và kết quả vào analysis.json. Domain adapter giữ classes/boundaries/candidates và oracle; không bỏ RISK vì thiếu requirement ID.
5. Xử lý handoffs có giới hạn, tái dùng analysis không bị ảnh hưởng. Nếu actor guard ảnh hưởng transition, cập nhật cả permission/state model bằng cùng nguồn.

## Merge coverage

Lập nghĩa vụ trước test. Gộp nghĩa vụ thực sự đồng nghĩa kèm aliases; cùng request không đồng nghĩa cùng predicate. Giữ original/reduced rule mapping, setup/assertions mỗi bước state sequence, variant đúng status/media type, security actor/ownership context.

Designed coverage cần test với setup khả thi và assertion có oracle kiểm chứng nghĩa vụ. Observation-only ghi riêng là probe đã thiết kế, không tăng requirement coverage có oracle. Tách items cần clarification. Setup edge chỉ phủ khi có assertion.

Mẫu số tách: requirements trong scope; SPEC classes; SPEC boundary points; feasible rules gốc/reduced; states; valid transitions; selected invalid attempts; selected N-switch; selected security risks/checks; known response variants/constraints. Công bố infeasible/unknown/deferred bên cạnh mẫu số, không âm thầm loại phần khó đạt; mẫu số 0 dùng N/A. Không gọi designed là executed/verified.

Requirement nhiều mệnh đề phải tách thành các nghĩa vụ nguyên tử có liên kết về requirement gốc; không bịa mã nguồn cho các mệnh đề. Requirement chỉ FULL khi mọi nghĩa vụ trong scope có test/assertion đủ căn cứ; một phần có test là PARTIAL, không có là UNCOVERED. Báo riêng số FULL/PARTIAL/UNCOVERED và atomic-obligation coverage; không tính PARTIAL như một requirement đã phủ đầy đủ. Giữ nghĩa vụ chưa rõ oracle trong danh sách và thống kê clarification.

Coverage có điều kiện phải giữ điều kiện kích hoạt. Assertion field optional chỉ kiểm tra khi field hiện diện không chứng minh đã kiểm tra type/nullability nếu fixture không tạo được field đó. Tách kiểm tra sự cho phép vắng mặt, nhánh null và nhánh có giá trị khi phù hợp contract; ghi fixture gap hoặc obligation chưa phủ thay vì ép server phải trả field optional.

## Generation/revision

Sinh từ candidates và obligations còn thiếu, có data cụ thể hoặc fixture recipe rõ. Link dependency và assertions vào steps. Mục tiêu số lượng không là lý do tạo case trùng/tự đặt rule; thiếu mục tiêu có căn cứ thì báo và giải thích.

Giữ bản generation đầu cho audit. Finding model quay lại skill sở hữu, re-merge và cập nhật cases bị ảnh hưởng; finding data/steps/assertions sửa case. Không chỉ quay về matrix khi lỗi nằm ở model nguồn. IDs giữ ổn định khi mục tiêu test không đổi.

```text
context = normalize_inputs_and_sources(input)
routes = select_analyses(context)
analyses = apply_selected_skills(routes, context, mode="analysis_only")
obligations = merge_with_source_and_id_maps(analyses)
suite = generate_from_models_and_candidates(context, analyses, obligations)
save_initial_snapshot(suite)
for revision in 0..max_revisions:
    findings = review(context, analyses, obligations, suite)
    if no_actionable_findings(findings): break
    if revision == max_revisions or no_supported_progress(findings): break
    analyses = revise_affected_modules(analyses, findings)
    obligations = merge_with_source_and_id_maps(analyses)
    suite = revise_affected_cases(suite, analyses, findings)
export_all(context, routes, analyses, obligations, suite, findings)
```

Mặc định max_revisions=2: review đầu, tối đa hai lần sửa/review lại. Gaps không thể giải quyết từ nguồn hiện có không kích hoạt lặp vô ích. Export status COMPLETE_WITH_AI_REVIEW/PARTIAL/BLOCKED dựa scope đã xử lý, không dựa số test hoặc hết lượt sửa. COMPLETE chỉ khi scope được phân tích và không còn gap/finding ảnh hưởng nghĩa vụ trong scope.

``````
