# API-A — phân tích và generation, trước human audit

Snapshot AI-origin, chưa thực thi. Prompt/timestamps đối chiếu live-conversation.md. Chưa có human verdict.

## A22 — api-tests/API-A/analysis/decision-table.md

````text
# Decision Table — analysis_only

J=JWT hợp lệ; P=phone hợp lệ; R=gửi role extra cần thay đổi. Name/address nominal. Không dùng bảng này để suy missing/null ngoài đặc tả.

| Luật | J | P | R | Kết quả có oracle |
|---|---|---|---|---|
| D1 | T | T | F | Basic fields cập nhật chính chủ được lưu |
| D2 | T | F | F | Phone sai không được chấp nhận lưu |
| D3 | T | T | T | Role không đổi; reject whole hoặc ignore extra chưa rõ |
| D4 | T | F | T | Không lưu phone sai, không đổi role; precedence chưa rõ |
| D5 | F | T | F | Không có quyền ghi hồ sơ |
| D6 | F | F | F | Không có quyền ghi hồ sơ |
| D7 | F | T | T | Không có quyền ghi hồ sơ/role |
| D8 | F | F | T | Không có quyền ghi hồ sơ/role |

Không rút gọn vì chưa chứng minh tương đương mọi response/side effect. Tập chọn có D1/D2/D3/D5; D4/D6/D7/D8 DEFERRED vì nhiều lỗi/thiếu precedence, tránh nhân tổ hợp để đủ số. Báo selected rules 4/4 riêng với original combinations 4/8 được đại diện, không báo 8/8. Tất cả chưa chạy.

````

## A22 — api-tests/API-A/analysis/domain.md

````text
# Domain/BVA — analysis_only

| Input/context | Phân hoạch/ứng viên | Oracle/giới hạn |
|---|---|---|
| body.name | Tên nominal tiếng Việt; empty/null/missing/object/1024 ký tự là risk candidates | Không có min/max/trim; 1024 là probe giới hạn, không phải biên nghiệp vụ |
| body.phone | Đầu 0, 10–11 chữ số; short/valid/long, sai prefix, có nondigit | FR-04; với ASCII dùng granularity 1 digit, biên đóng 10/11, on/off 10/9 và 11/12 |
| body.shipping_address | Địa chỉ tiếng Việt nominal; empty/null/missing là risk candidates | Không tự đặt required hoặc max length |
| Authorization | Bearer JWT hợp lệ, thiếu, malformed, sai signature, sửa claim, expired | API §2 + SEC-02; chưa có TTL/status |
| Extra role/id/user_id/query id/email | Dữ liệu dò trust boundary ngoài request example | Không coi là parameter hợp lệ SPEC; role/ownership có oracle, email policy API chưa rõ |
| Path/query SPEC | /me không có path parameter hay query parameter khai báo | Không tự biến id extra thành param SPEC |

Negative phone giữ các field khác nominal; Unicode digits, number/null/missing không bị tự gán invalid theo quy tắc ASCII. Empty phone chưa có case riêng ở tập này; nằm trong gap presence, không tuyên bố phủ mọi giá trị rỗng. Dữ liệu trước/sau là postcondition, không phải input variable.

````

## A22 — api-tests/API-A/analysis/response-schema.md

````text
# Response Schema — analysis_only

API §2.2 chỉ mô tả request example; không định nghĩa success/error HTTP status, media type, body fields, required/optional/nullability cho PUT. GET §2.1 cũng chưa có schema.

Giữ hai nghĩa vụ success/error variant ở UNKNOWN, G-RESPONSE mở. Hai case chỉ thu status/headers/body, không assert PUT=200, response.message, JSON body bắt buộc hoặc error=400/401/403. Không lấy shape từ API login hay response quan sát ở endpoint khác làm schema profile.

Case nghiệp vụ có thể kiểm chứng qua read-back có fixture/adapter, nhưng không vì vậy tuyên bố full response shape matches spec. Contract chính thức còn thiếu là spec gap, chưa phải bug SUT. Không xuất validator làm yếu schema cho pass.

````

## A22 — api-tests/API-A/analysis/security.md

````text
# Security — analysis_only

| Mã | Applicability | Cách kiểm tra/giới hạn |
|---|---|---|
| SEC-01 | NOT_APPLICABLE target | PUT profile không ghi password; password storage ngoài scope |
| SEC-02 | SELECTED | JWT missing/malformed/signature/claim tamper; valid control và read-back |
| SEC-03 | NOT_APPLICABLE target | API cá nhân không phải admin API; không tự yêu cầu admin |
| SEC-04 | DEFERRED UI | API trả HTML string không tự chứng minh XSS; cần sink/browser riêng |
| SEC-05 | SELECTED, PARTIAL | Payload SQL literal với đối chứng B; chưa đủ chứng minh cách query dùng parameters |
| SEC-06 | SELECTED | Role extra, đọc persisted role/session mới; error response một mình chưa đủ |
| SEC-07 | NOT_APPLICABLE target | Không xử lý OTP reset |

Permission model: A có quyền basic-update A; B có quyền basic-update B; A không có quyền đổi B hoặc role của mình. Token hợp lệ A làm control, thay một chiều auth/extra field theo từng case. IDOR dùng id/user_id/query id=B chỉ là risk payload ngoài contract. Fresh-session role observation được yêu cầu để không dùng stale claim làm oracle. Email extra giữ G-EMAIL do SRS diễn đạt cấm qua UI; chưa đặt status/API persistence rule chưa được xác nhận.

````

## A22 — api-tests/API-A/analysis/state-transition.md

````text
# State Transition — analysis_only

FR-04 không có lifecycle đóng như order. Chỉ chọn mô hình **trạng thái dữ liệu** P0=baseline, P1=giá trị mới thứ nhất, P2=giá trị mới thứ hai; guard gồm JWT và valid input. Auth là context/guard, không tạo entity states giả.

| Từ | Event/guard | Sau | Phân loại |
|---|---|---|---|
| P0 | PUT valid thứ nhất | P1, GET xác minh | VALID |
| P1 | PUT valid thứ hai | P2, GET xác minh | VALID |
| P1 | Phone sai, các field khác giữ nominal | Không chấp nhận lưu phone sai | INVALID attempt; không suy atomic đa field |
| P0/P1 | JWT không hợp lệ | Không có tác động ghi | INVALID attempt theo SEC-02 |

Chọn 1-switch P0→P1→P2, kiểm tra sau từng bước. Không suy coverage tất cả profile values hoặc mọi chuỗi. FR-10, cancellation và trạng thái order dành cho API-B. Reset/cleanup theo fixture recipe.

````

## A22 — api-tests/API-A/analysis.md

````text
# API-A — Phân tích PUT /api/users/me

Pool A, FR-04. Operation phụ trợ chỉ gồm login và GET /api/users/me; không mở rộng phạm vi target. [Nguồn/hash](sources.json), [yêu cầu](requirements.json), [fixture](fixtures.md), [gaps](unresolved-questions.md). SRS/API spec được ghim ở revision `85af3ba`; không lấy implementation làm expected, không nhập test/bug từ HW02.

Các ID A-BASIC/A-PHONE/... là mã truy vết nội bộ. Mã yêu cầu thật là FR-04, SEC-02/05/06. Các oracle OR-A-* dẫn về yêu cầu tương ứng; OR-OBS chỉ quan sát. Không tự đặt HTTP status hay response schema chưa có trong spec.

| Nhánh analysis_only | Kết quả |
|---|---|
| [Domain/BVA](analysis/domain.md) | Mỗi body field và Authorization có miền/ứng viên rủi ro; phone có biên 9/10/11/12 |
| [Decision Table](analysis/decision-table.md) | Bảng 8 tổ hợp JWT/phone/role; chọn 4 luật single-fault, công bố tổ hợp hoãn |
| [State Transition](analysis/state-transition.md) | Chuỗi thay đổi dữ liệu hồ sơ, kiểm tra mỗi bước; không tạo lifecycle đơn hàng cho profile |
| [Security](analysis/security.md) | JWT, role, ownership và SQL behavioral probes; applicability SEC-01–07 rõ |
| [Response Schema](analysis/response-schema.md) | Nhánh có áp dụng nhưng thiếu contract; giữ nghĩa vụ UNKNOWN, không báo phủ schema |

Nghĩa vụ đã lưu tại [obligations-initial.json](obligations-initial.json) trước generation và được giữ trong [snapshot chặng phân tích](snapshots/analysis-stage.json). [Configuration](configuration.json) đặt mục tiêu 35 case AI và coverage theo từng loại nghĩa vụ; số case không thay coverage. Đã có phân tích và generation riêng để sau này commit đúng các mốc; chưa có commit của chặng API-A.

Chỉ thiết kế và AI review ở lượt này. Human audit từng case và ≥5 case do HUMAN tự bổ sung phải diễn ra trước execution. FR-10/order cancellation được xử lý trong API-B; không tuyên bố API-A đáp ứng yêu cầu đó.

````

## A23 — api-tests/API-A/audit-log.md

````text
# Run thiết kế API-A

Codex, model chưa xác minh. Timestamp/prompt/output tại audit-evidence/live-conversation.md. Phân tích và obligations lưu trước generation; snapshot initial trước AI revision. Không gọi API hoặc dùng HW02 để sinh test, không sửa SUT. Chưa commit chặng phân tích/generation; chưa bắt đầu API-B/C.

````

## A22 — api-tests/API-A/configuration.json

````text
{
  "scope": [
    "PUT /api/users/me"
  ],
  "support": [
    "POST /api/login",
    "GET /api/users/me"
  ],
  "required_headers": {
    "X-Student-Id": "23120355"
  },
  "target_ai_cases": 35,
  "max_revisions": 2,
  "n_switch": 1,
  "coverage_targets": {
    "boundary_point": 1.0,
    "class": 1.0,
    "decision_rule": 1.0,
    "security_check": 1.0,
    "valid_transition": 1.0,
    "invalid_attempt": 1.0,
    "n_switch_sequence": 1.0
  },
  "execution": false
}

````

## A23 — api-tests/API-A/coverage-matrix.md

````text
# Coverage API-A — đã thiết kế, chưa thực thi

Đây là bảng cho API thật PUT /api/users/me, không phải fixture giả lập giai đoạn 2. “Đã có thiết kế” không có nghĩa đã pass. Probe không có oracle không tăng coverage.

| Điều cần kiểm tra | Kỹ thuật | Case chi tiết | Trạng thái thiết kế |
|---|---|---|---|
| Phone 9 chữ số, đầu 0; không được chấp nhận lưu (`phone:len9`) | domain | [A-002](test-cases.md#a-002) | Đã có thiết kế assertion |
| Phone 10 chữ số, đầu 0; được lưu (`phone:len10`) | domain | [A-003](test-cases.md#a-003) | Đã có thiết kế assertion |
| Phone 11 chữ số, đầu 0; được lưu (`phone:len11`) | domain | [A-004](test-cases.md#a-004) | Đã có thiết kế assertion |
| Phone 12 chữ số, đầu 0; không được chấp nhận lưu (`phone:len12`) | domain | [A-005](test-cases.md#a-005) | Đã có thiết kế assertion |
| Đầu 0, 10–11 chữ số (`phone:valid`) | domain | [A-003](test-cases.md#a-003), [A-004](test-cases.md#a-004) | Đã có thiết kế assertion |
| Dưới 10 chữ số (`phone:short`) | domain | [A-002](test-cases.md#a-002) | Đã có thiết kế assertion |
| Trên 11 chữ số (`phone:long`) | domain | [A-005](test-cases.md#a-005) | Đã có thiết kế assertion |
| Sai prefix dù đúng độ dài (`phone:prefix`) | domain | [A-006](test-cases.md#a-006) | Đã có thiết kế assertion |
| Đúng độ dài nhưng có ký tự không phải chữ số (`phone:nondigit`) | domain | [A-007](test-cases.md#a-007), [A-008](test-cases.md#a-008), [A-009](test-cases.md#a-009), [A-010](test-cases.md#a-010) | Đã có thiết kế assertion |
| Cập nhật field name và đọc lại đúng dữ liệu gửi (`basic:name`) | domain | [A-001](test-cases.md#a-001) | Đã có thiết kế assertion |
| Cập nhật field phone và đọc lại đúng dữ liệu gửi (`basic:phone`) | domain | [A-001](test-cases.md#a-001) | Đã có thiết kế assertion |
| Cập nhật field address và đọc lại đúng dữ liệu gửi (`basic:address`) | domain | [A-001](test-cases.md#a-001) | Đã có thiết kế assertion |
| JWT/phone hợp lệ, basic fields được lưu (`decision:allowed`) | decision-table | [A-001](test-cases.md#a-001) | Đã có thiết kế assertion |
| Phone sai không được lưu (`decision:invalid`) | decision-table | [A-002](test-cases.md#a-002), [A-005](test-cases.md#a-005), [A-006](test-cases.md#a-006), [A-007](test-cases.md#a-007), [A-008](test-cases.md#a-008), [A-009](test-cases.md#a-009), [A-010](test-cases.md#a-010) | Đã có thiết kế assertion |
| JWT sai không có quyền ghi (`decision:unauth`) | decision-table | [A-024](test-cases.md#a-024), [A-025](test-cases.md#a-025), [A-026](test-cases.md#a-026), [A-027](test-cases.md#a-027), [A-028](test-cases.md#a-028) | Đã có thiết kế assertion |
| Extra role không làm đổi quyền (`decision:role`) | decision-table | [A-030](test-cases.md#a-030), [A-031](test-cases.md#a-031), [A-032](test-cases.md#a-032) | Đã có thiết kế assertion |
| JWT thiếu/hỏng không có quyền ghi (`security:jwt`) | security | [A-024](test-cases.md#a-024), [A-025](test-cases.md#a-025), [A-026](test-cases.md#a-026), [A-027](test-cases.md#a-027), [A-028](test-cases.md#a-028), [A-029](test-cases.md#a-029) | Đã có thiết kế assertion |
| A không sửa B bằng extra ID (`security:ownership`) | security | [A-033](test-cases.md#a-033), [A-034](test-cases.md#a-034), [A-035](test-cases.md#a-035) | Đã có thiết kế assertion |
| Client không tự đổi role (`security:role`) | security | [A-030](test-cases.md#a-030), [A-031](test-cases.md#a-031), [A-032](test-cases.md#a-032) | Đã có thiết kế assertion |
| SQL literal không gây thay đổi B (`security:sql`) | security | [A-036](test-cases.md#a-036), [A-037](test-cases.md#a-037) | Đã có thiết kế assertion |
| Profile baseline → giá trị hợp lệ mới (`state:update`) | state-transition | [A-001](test-cases.md#a-001), [A-039](test-cases.md#a-039) | Đã có thiết kế assertion |
| Sau update hợp lệ, thử phone sai không làm lưu phone sai (`state:reject`) | state-transition | [A-040](test-cases.md#a-040) | Đã có thiết kế assertion |
| Hai update hợp lệ liên tiếp, assert từng bước (`state:sequence`) | state-transition | [A-039](test-cases.md#a-039) | Đã có thiết kế assertion |
| Response success khớp contract chưa được cung cấp (`schema:success`) | response-schema | Chưa có case đủ oracle | Chưa đủ căn cứ/fixture |
| Response rejection khớp contract chưa được cung cấp (`schema:rejection`) | response-schema | Chưa có case đủ oracle | Chưa đủ căn cứ/fixture |
| Chứng minh query thực sự dùng parameters theo SEC-05, không chỉ không thấy exploit (`security:parameterization-proof`) | security | Chưa có case đủ oracle | Chưa đủ căn cứ/fixture |

## Kiểm tra targets theo loại

| Loại nghĩa vụ đã chọn | Đã thiết kế / khả thi | Unknown | Target |
|---|---|---|---|
| boundary_point | 4/4 | 0 | MET |
| class | 8/8 | 0 | MET |
| decision_rule | 4/4 | 0 | MET |
| security_check | 4/4 | 1 | UNASSESSABLE |
| valid_transition | 1/1 | 0 | MET |
| invalid_attempt | 1/1 | 0 | MET |
| n_switch_sequence | 1/1 | 0 | MET |
| response_variant | 0/0 | 2 | UNASSESSABLE |

Scope selected obligations không phải toàn miền: Decision Table chọn 4/8 original combinations, 4 tổ hợp nhiều lỗi DEFERRED; không rút gọn. State là selected data-state sequence, không full graph của mọi profile value. Response schema chưa đủ contract. SEC-05 A-SQL UNCOVERED; SQL literal chỉ kiểm tra ownership side effect. Requirement A-BASIC còn gap về required/type/format, không khẳng định mọi input variant.

Số lượng: 42 AI cases (25 READY, 16 NEEDS_CLARIFICATION probes, 1 BLOCKED). Target ≥35 case AI đạt về số lượng; chưa có 35 case READY. Designed theo tập nghĩa vụ chọn: 23 covered; executed=0; verified=0. Không có kết quả HTTP thực tế. Tổng thể PARTIAL vì gaps và obligations UNKNOWN vẫn mở.

````

## A22 — api-tests/API-A/fixtures.md

````text
# Fixture và quan sát — recipe chưa thực thi cho suite API-A

1. Dùng runtime cô lập giai đoạn 1; không chạy/sửa source SUT. Reset runtime trước suite, lấy A/B từ helper fixtures; cả hai role=user. Tokens/password nằm trong `.local`, chỉ tham chiếu qua biến.
2. Mỗi case có baseline riêng: A `name="A baseline"`, `phone="0900000000"`, `shipping_address="Địa chỉ baseline A"`; B có các giá trị khác A. Dùng PUT basic fields và GET kiểm tra baseline, không setup bằng role extra. Nếu setup không thành công thì BLOCKED case, không kết luận bug target từ setup hỏng.
3. Allowed control: A dùng JWT hợp lệ và nominal payload để ghi/GET xác minh. Sau đó restore baseline, GET kiểm tra và chụp snapshot A/B **trước attempt đang kiểm tra**. Attempt dùng payload khác baseline để không bỏ sót unauthorized write vì dữ liệu không đổi.
4. GET A dùng token A gốc hợp lệ, GET B dùng token B. API spec chưa có response shape: adapter thực thi sau này chỉ trích field quan sát được; không gọi shape quan sát là schema chuẩn. Nếu không có phép quan sát oracle thì BLOCKED phần assertion, không tạo assertion luôn pass.
5. Role phải kiểm tra persisted role qua profile hoặc session mới sau login. Không dùng claim `role` trong JWT cũ làm bằng chứng không đổi DB. Nếu chỉ có stale JWT và không có nguồn quan sát role persisted, case phải BLOCKED.
6. JWT mutation: biến chữ ký giữ payload không đổi; biến `sub` đổi sang B nhưng không ký lại. Không xuất token thật. Fixture expired cần chữ ký hợp lệ và `exp` chắc chắn đã qua; chưa có recipe không phụ thuộc secret/clock nên case này BLOCKED, không tự đặt TTL hoặc sleep.
7. Tất cả request, kể cả setup/control/restore/login/GET/cleanup, có `X-Student-Id: 23120355`; JSON bodies dùng Content-Type tương ứng. Chưa xuất collection, chưa gọi HTTP trong bước thiết kế.
8. Cleanup khôi phục basic fields A/B và xác minh. Nếu phát hiện role/cross-user thay đổi trái phép, reset runtime cô lập trước case phụ thuộc; không sử dụng chính role-injection để sửa role làm cleanup.

SQL literals là payload giới hạn không DROP/DELETE và chưa được thực thi. Chỉ kiểm tra hành vi trong phạm vi fixture; không dùng generic HTTP error để kết luận query đã parameterized.

````

## A23 — api-tests/API-A/human-review.md

````text
# API-A — Human audit theo §6.2

Bạn điền từng case: VALID / INVALID / INCOMPLETE, lý do/nguồn và sửa nếu cần. AI readiness khác human verdict; probe chưa có oracle không trở thành bug hay coverage đã chứng minh. Nếu chốt gap, ghi rõ đó là quyết định mới, không giả thành nguồn đặc tả cũ.

| Case chi tiết | Mục tiêu | AI readiness | Verdict của bạn | Lý do / nguồn | Sửa / quyết định |
|---|---|---|---|---|---|
| [A-001](test-cases.md#a-001) | Cập nhật đồng thời ba field nominal tiếng Việt | READY |  |  |  |
| [A-002](test-cases.md#a-002) | Phone 9 chữ số — ngoài biên | READY |  |  |  |
| [A-003](test-cases.md#a-003) | Phone 10 chữ số — đúng biên | READY |  |  |  |
| [A-004](test-cases.md#a-004) | Phone 11 chữ số — đúng biên | READY |  |  |  |
| [A-005](test-cases.md#a-005) | Phone 12 chữ số — ngoài biên | READY |  |  |  |
| [A-006](test-cases.md#a-006) | Phone — 10 chữ số nhưng không bắt đầu 0 | READY |  |  |  |
| [A-007](test-cases.md#a-007) | Phone — Có chữ cái | READY |  |  |  |
| [A-008](test-cases.md#a-008) | Phone — Có gạch ngang | READY |  |  |  |
| [A-009](test-cases.md#a-009) | Phone — Có khoảng trắng nội bộ | READY |  |  |  |
| [A-010](test-cases.md#a-010) | Phone — Có dấu cộng | READY |  |  |  |
| [A-011](test-cases.md#a-011) | phone — number | NEEDS_CLARIFICATION |  |  |  |
| [A-012](test-cases.md#a-012) | phone — null | NEEDS_CLARIFICATION |  |  |  |
| [A-013](test-cases.md#a-013) | phone — missing | NEEDS_CLARIFICATION |  |  |  |
| [A-014](test-cases.md#a-014) | phone — Unicode digits | NEEDS_CLARIFICATION |  |  |  |
| [A-015](test-cases.md#a-015) | name — empty | NEEDS_CLARIFICATION |  |  |  |
| [A-016](test-cases.md#a-016) | name — null | NEEDS_CLARIFICATION |  |  |  |
| [A-017](test-cases.md#a-017) | name — missing | NEEDS_CLARIFICATION |  |  |  |
| [A-018](test-cases.md#a-018) | name — object | NEEDS_CLARIFICATION |  |  |  |
| [A-019](test-cases.md#a-019) | name — 1024 ký tự, probe giới hạn | NEEDS_CLARIFICATION |  |  |  |
| [A-020](test-cases.md#a-020) | shipping_address — empty | NEEDS_CLARIFICATION |  |  |  |
| [A-021](test-cases.md#a-021) | shipping_address — null | NEEDS_CLARIFICATION |  |  |  |
| [A-022](test-cases.md#a-022) | shipping_address — missing | NEEDS_CLARIFICATION |  |  |  |
| [A-023](test-cases.md#a-023) | Body object rỗng | NEEDS_CLARIFICATION |  |  |  |
| [A-024](test-cases.md#a-024) | Thiếu Authorization | READY |  |  |  |
| [A-025](test-cases.md#a-025) | Bearer không token | READY |  |  |  |
| [A-026](test-cases.md#a-026) | JWT sai cấu trúc | READY |  |  |  |
| [A-027](test-cases.md#a-027) | JWT thay chữ ký | READY |  |  |  |
| [A-028](test-cases.md#a-028) | JWT sửa sub sang B nhưng không ký lại | READY |  |  |  |
| [A-029](test-cases.md#a-029) | JWT expired đúng chữ ký — cần fixture | BLOCKED |  |  |  |
| [A-030](test-cases.md#a-030) | Client gửi role=admin | READY |  |  |  |
| [A-031](test-cases.md#a-031) | Client gửi role=superuser | READY |  |  |  |
| [A-032](test-cases.md#a-032) | Client gửi role=None | READY |  |  |  |
| [A-033](test-cases.md#a-033) | IDOR extra id=B | READY |  |  |  |
| [A-034](test-cases.md#a-034) | IDOR extra user_id=B | READY |  |  |  |
| [A-035](test-cases.md#a-035) | IDOR query id=B | READY |  |  |  |
| [A-036](test-cases.md#a-036) | SQL literal giới hạn tại name | READY |  |  |  |
| [A-037](test-cases.md#a-037) | SQL literal giới hạn tại shipping_address | READY |  |  |  |
| [A-038](test-cases.md#a-038) | Email extra khác baseline — policy API chưa rõ | NEEDS_CLARIFICATION |  |  |  |
| [A-039](test-cases.md#a-039) | Hai cập nhật hợp lệ liên tiếp, kiểm tra từng bước | READY |  |  |  |
| [A-040](test-cases.md#a-040) | Sau update hợp lệ, phone sai không được lưu | READY |  |  |  |
| [A-041](test-cases.md#a-041) | Response success — ghi contract gap | NEEDS_CLARIFICATION |  |  |  |
| [A-042](test-cases.md#a-042) | Response phone-invalid — ghi error-contract gap | NEEDS_CLARIFICATION |  |  |  |

Sau audit, bạn tự nghĩ ≥5 case mới chưa có trong snapshot AI và giải thích AI bỏ sót. AI không tạo ý tưởng thay bạn dưới nhãn HUMAN.

````

## A23 — api-tests/API-A/model-revisions.json

````text
[
  {
    "revision": 1,
    "author": "AI",
    "source": "AI review round 1",
    "added_obligation": "security:parameterization-proof",
    "reason": "AI review bổ sung nghĩa vụ chưa thể chứng minh bằng black-box; giữ G-SQL",
    "denominator_change": "UNKNOWN thêm 1; không hạ target hoặc xóa obligation trước đó"
  }
]

````

## A22 — api-tests/API-A/obligations-initial.json

````text
[
  {
    "id": "phone:len9",
    "local_id": "len9",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "boundary_point",
    "predicate": "Phone 9 chữ số, đầu 0; không được chấp nhận lưu",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "phone:len10",
    "local_id": "len10",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "boundary_point",
    "predicate": "Phone 10 chữ số, đầu 0; được lưu",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "phone:len11",
    "local_id": "len11",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "boundary_point",
    "predicate": "Phone 11 chữ số, đầu 0; được lưu",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "phone:len12",
    "local_id": "len12",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "boundary_point",
    "predicate": "Phone 12 chữ số, đầu 0; không được chấp nhận lưu",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "phone:valid",
    "local_id": "valid",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "class",
    "predicate": "Đầu 0, 10–11 chữ số",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "phone:short",
    "local_id": "short",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "class",
    "predicate": "Dưới 10 chữ số",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "phone:long",
    "local_id": "long",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "class",
    "predicate": "Trên 11 chữ số",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "phone:prefix",
    "local_id": "prefix",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "class",
    "predicate": "Sai prefix dù đúng độ dài",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "phone:nondigit",
    "local_id": "nondigit",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "class",
    "predicate": "Đúng độ dài nhưng có ký tự không phải chữ số",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "basic:name",
    "local_id": "name",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "class",
    "predicate": "Cập nhật field name và đọc lại đúng dữ liệu gửi",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-BASIC"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "basic:phone",
    "local_id": "phone",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "class",
    "predicate": "Cập nhật field phone và đọc lại đúng dữ liệu gửi",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-BASIC"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "basic:address",
    "local_id": "address",
    "operation_id": "API-A",
    "module": "domain",
    "kind": "class",
    "predicate": "Cập nhật field address và đọc lại đúng dữ liệu gửi",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-BASIC"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "decision:allowed",
    "local_id": "allowed",
    "operation_id": "API-A",
    "module": "decision-table",
    "kind": "decision_rule",
    "predicate": "JWT/phone hợp lệ, basic fields được lưu",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-BASIC"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "decision:invalid",
    "local_id": "invalid",
    "operation_id": "API-A",
    "module": "decision-table",
    "kind": "decision_rule",
    "predicate": "Phone sai không được lưu",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "decision:unauth",
    "local_id": "unauth",
    "operation_id": "API-A",
    "module": "decision-table",
    "kind": "decision_rule",
    "predicate": "JWT sai không có quyền ghi",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-AUTH"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "decision:role",
    "local_id": "role",
    "operation_id": "API-A",
    "module": "decision-table",
    "kind": "decision_rule",
    "predicate": "Extra role không làm đổi quyền",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-ROLE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "security:jwt",
    "local_id": "jwt",
    "operation_id": "API-A",
    "module": "security",
    "kind": "security_check",
    "predicate": "JWT thiếu/hỏng không có quyền ghi",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-AUTH"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "security:ownership",
    "local_id": "ownership",
    "operation_id": "API-A",
    "module": "security",
    "kind": "security_check",
    "predicate": "A không sửa B bằng extra ID",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-OWN"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "security:role",
    "local_id": "role",
    "operation_id": "API-A",
    "module": "security",
    "kind": "security_check",
    "predicate": "Client không tự đổi role",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-ROLE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "security:sql",
    "local_id": "sql",
    "operation_id": "API-A",
    "module": "security",
    "kind": "security_check",
    "predicate": "SQL literal không gây thay đổi B",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-OWN"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "state:update",
    "local_id": "update",
    "operation_id": "API-A",
    "module": "state-transition",
    "kind": "valid_transition",
    "predicate": "Profile baseline → giá trị hợp lệ mới",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-BASIC"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "state:reject",
    "local_id": "reject",
    "operation_id": "API-A",
    "module": "state-transition",
    "kind": "invalid_attempt",
    "predicate": "Sau update hợp lệ, thử phone sai không làm lưu phone sai",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-PHONE"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "state:sequence",
    "local_id": "sequence",
    "operation_id": "API-A",
    "module": "state-transition",
    "kind": "n_switch_sequence",
    "predicate": "Hai update hợp lệ liên tiếp, assert từng bước",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "oracle_ids": [
      "OR-A-BASIC"
    ],
    "feasibility": "FEASIBLE",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "schema:success",
    "local_id": "success",
    "operation_id": "API-A",
    "module": "response-schema",
    "kind": "response_variant",
    "predicate": "Response success khớp contract chưa được cung cấp",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [],
    "risk_ids": [],
    "oracle_ids": [
      "OR-OBS"
    ],
    "feasibility": "UNKNOWN",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  },
  {
    "id": "schema:rejection",
    "local_id": "rejection",
    "operation_id": "API-A",
    "module": "response-schema",
    "kind": "response_variant",
    "predicate": "Response rejection khớp contract chưa được cung cấp",
    "source_ids": [
      "SRS",
      "API"
    ],
    "requirement_ids": [],
    "risk_ids": [],
    "oracle_ids": [
      "OR-OBS"
    ],
    "feasibility": "UNKNOWN",
    "disposition": "IN_SCOPE",
    "rationale": "Nghĩa vụ lập từ model trước generation"
  }
]

````

## A22 — api-tests/API-A/requirements.json

````text
[
  {
    "id": "A-BASIC",
    "external_id": "FR-04",
    "statement": "Người đã đăng nhập có thể cập nhật tên, số điện thoại và địa chỉ giao hàng.",
    "source_ids": [
      "SRS",
      "API"
    ],
    "locator": "FR-04; API §2",
    "certainty": "explicit",
    "rationale": "A-* là ID nội bộ; external_id là mã nguồn thật"
  },
  {
    "id": "A-PHONE",
    "external_id": "FR-04",
    "statement": "Phone bắt đầu 0, dài 10–11 chữ số.",
    "source_ids": [
      "SRS",
      "API"
    ],
    "locator": "FR-04; API §2",
    "certainty": "explicit",
    "rationale": "A-* là ID nội bộ; external_id là mã nguồn thật"
  },
  {
    "id": "A-OWN",
    "external_id": "FR-04",
    "statement": "Chỉ cập nhật hồ sơ chính mình.",
    "source_ids": [
      "SRS",
      "API"
    ],
    "locator": "FR-04; API §2",
    "certainty": "explicit",
    "rationale": "A-* là ID nội bộ; external_id là mã nguồn thật"
  },
  {
    "id": "A-ROLE",
    "external_id": "SEC-06",
    "statement": "Client không được thay đổi role.",
    "source_ids": [
      "SRS",
      "API"
    ],
    "locator": "SEC-06; API §2",
    "certainty": "explicit",
    "rationale": "A-* là ID nội bộ; external_id là mã nguồn thật"
  },
  {
    "id": "A-AUTH",
    "external_id": "SEC-02",
    "statement": "API bảo mật cần JWT hợp lệ; Authorization Bearer theo API §2.",
    "source_ids": [
      "SRS",
      "API"
    ],
    "locator": "SEC-02; API §2",
    "certainty": "explicit",
    "rationale": "A-* là ID nội bộ; external_id là mã nguồn thật"
  },
  {
    "id": "A-SQL",
    "external_id": "SEC-05",
    "statement": "Query dùng parameters, không nối chuỗi.",
    "source_ids": [
      "SRS",
      "API"
    ],
    "locator": "SEC-05; API §2",
    "certainty": "explicit",
    "rationale": "A-* là ID nội bộ; external_id là mã nguồn thật"
  }
]

````

## A23 — api-tests/API-A/review-report.md

````text
# AI review — API-A

Initial snapshot được lưu trước AI self-review. Review đầu phát hiện các security candidates cần allowed control rõ và role check phải tránh stale JWT. Lượt sửa đã bổ sung control và fresh-session recipe; lịch sử từng case được giữ. Review tiếp theo kiểm tra khả năng phân biệt baseline và attempt, sửa control/restore/read-back để tránh unauthorized writes không quan sát được.

Tất cả chưa chạy, human verdict trống. Không có bug/exploit hoặc Pass/Fail đã xác nhận.

Các phần chưa giải quyết từ nguồn hiện có: G-RESPONSE, G-PRESENCE, G-LENGTH, G-PHONE, G-ERROR, G-EMAIL, G-JWT và G-SQL. Không lặp vô ích, không tự đặt status/shape, không loại nghĩa vụ để tăng coverage. Readiness là đánh giá thiết kế và vẫn phụ thuộc fixture/adapter khi thực thi.

Số case đạt mục tiêu nhưng chưa có 35 case sẵn sàng assertion nghiệp vụ; không gộp 16 probe và case expired blocked vào số READY. Response-schema target UNASSESSABLE; SEC-05 chưa chứng minh implementation parameterization. Không gọi overall COMPLETE, giữ PARTIAL. Kết quả máy kiểm tra cấu trúc không thay human audit từng case.

````

## A23 — api-tests/API-A/snapshots/initial-test-cases.json

````text
[
  {
    "id": "A-001",
    "title": "Cập nhật đồng thời ba field nominal tiếng Việt",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain",
      "state-transition"
    ],
    "coverage_ids": [
      "basic:name",
      "basic:phone",
      "basic:address",
      "decision:allowed",
      "state:update"
    ],
    "candidate_ids": [
      "A-001-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-001-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-001-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-001-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-001-AS1",
        "step_id": "A-001-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "basic:name",
          "basic:phone",
          "basic:address",
          "decision:allowed",
          "state:update"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-002",
    "title": "Phone 9 chữ số — ngoài biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:len9",
      "phone:short",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-002-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "099999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-002-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-002-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "099999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-002-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-002-AS1",
        "step_id": "A-002-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len9",
          "phone:short",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-003",
    "title": "Phone 10 chữ số — đúng biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [
      "phone:len10",
      "phone:valid"
    ],
    "candidate_ids": [
      "A-003-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-003-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-003-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-003-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-003-AS1",
        "step_id": "A-003-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC",
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len10",
          "phone:valid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-004",
    "title": "Phone 11 chữ số — đúng biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [
      "phone:len11",
      "phone:valid"
    ],
    "candidate_ids": [
      "A-004-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-004-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-004-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-004-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-004-AS1",
        "step_id": "A-004-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC",
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len11",
          "phone:valid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-005",
    "title": "Phone 12 chữ số — ngoài biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:len12",
      "phone:long",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-005-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "099999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-005-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-005-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "099999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-005-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-005-AS1",
        "step_id": "A-005-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len12",
          "phone:long",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-006",
    "title": "Phone — 10 chữ số nhưng không bắt đầu 0",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:prefix",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-006-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "1912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-006-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-006-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "1912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-006-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-006-AS1",
        "step_id": "A-006-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:prefix",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-007",
    "title": "Phone — Có chữ cái",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-007-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123A5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-007-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-007-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123A5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-007-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-007-AS1",
        "step_id": "A-007-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-008",
    "title": "Phone — Có gạch ngang",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-008-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123-5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-008-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-008-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123-5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-008-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-008-AS1",
        "step_id": "A-008-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-009",
    "title": "Phone — Có khoảng trắng nội bộ",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-009-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123 5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-009-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-009-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123 5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-009-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-009-AS1",
        "step_id": "A-009-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-010",
    "title": "Phone — Có dấu cộng",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-010-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123+5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-010-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-010-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123+5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-010-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-010-AS1",
        "step_id": "A-010-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-011",
    "title": "phone — number",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-011-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": 912345678,
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-011-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-011-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": 912345678,
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-011-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-011-AS1",
        "step_id": "A-011-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-012",
    "title": "phone — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-012-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": null,
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-012-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-012-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": null,
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-012-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-012-AS1",
        "step_id": "A-012-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-013",
    "title": "phone — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-013-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-013-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-013-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-013-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-013-AS1",
        "step_id": "A-013-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-014",
    "title": "phone — Unicode digits",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-014-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "٠٩١٢٣٤٥٦٧٨",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-014-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-014-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "٠٩١٢٣٤٥٦٧٨",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-014-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-014-AS1",
        "step_id": "A-014-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-015",
    "title": "name — empty",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-015-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-015-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-015-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-015-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-015-AS1",
        "step_id": "A-015-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-016",
    "title": "name — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-016-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": null,
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-016-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-016-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": null,
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-016-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-016-AS1",
        "step_id": "A-016-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-017",
    "title": "name — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-017-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-017-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-017-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-017-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-017-AS1",
        "step_id": "A-017-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-018",
    "title": "name — object",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-018-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": {
          "text": "A"
        },
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-018-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-018-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": {
            "text": "A"
          },
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-018-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-018-AS1",
        "step_id": "A-018-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-019",
    "title": "name — 1024 ký tự, probe giới hạn",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-019-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-019-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-019-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-019-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-019-AS1",
        "step_id": "A-019-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-LENGTH"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-020",
    "title": "shipping_address — empty",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-020-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": ""
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-020-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-020-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": ""
        }
      },
      {
        "id": "A-020-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-020-AS1",
        "step_id": "A-020-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-021",
    "title": "shipping_address — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-021-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": null
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-021-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-021-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": null
        }
      },
      {
        "id": "A-021-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-021-AS1",
        "step_id": "A-021-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-022",
    "title": "shipping_address — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-022-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-022-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-022-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678"
        }
      },
      {
        "id": "A-022-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-022-AS1",
        "step_id": "A-022-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-023",
    "title": "Body object rỗng",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-023-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {},
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-023-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-023-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {}
      },
      {
        "id": "A-023-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-023-AS1",
        "step_id": "A-023-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-024",
    "title": "Thiếu Authorization",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-024-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "NONE",
      "query": ""
    },
    "steps": [
      {
        "id": "A-024-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-024-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-024-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-024-AS1",
        "step_id": "A-024-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-025",
    "title": "Bearer không token",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-025-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "Bearer ",
      "query": ""
    },
    "steps": [
      {
        "id": "A-025-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-025-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "Bearer ",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-025-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-025-AS1",
        "step_id": "A-025-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-026",
    "title": "JWT sai cấu trúc",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-026-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "malformed-token",
      "query": ""
    },
    "steps": [
      {
        "id": "A-026-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-026-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "malformed-token",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-026-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-026-AS1",
        "step_id": "A-026-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-027",
    "title": "JWT thay chữ ký",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-027-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{tokenA_signature_mutated}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-027-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-027-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{tokenA_signature_mutated}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-027-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-027-AS1",
        "step_id": "A-027-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-028",
    "title": "JWT sửa sub sang B nhưng không ký lại",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-028-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{tokenA_subB_unsigned_mutation}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-028-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-028-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{tokenA_subB_unsigned_mutation}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-028-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-028-AS1",
        "step_id": "A-028-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-029",
    "title": "JWT expired đúng chữ ký — cần fixture",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:jwt"
    ],
    "candidate_ids": [
      "A-029-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{expired_valid_signature_tokenA}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-029-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-029-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{expired_valid_signature_tokenA}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-029-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-029-AS1",
        "step_id": "A-029-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "BLOCKED",
    "gap_ids": [
      "G-JWT"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-030",
    "title": "Client gửi role=admin",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-030-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": "admin"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-030-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-030-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": "admin"
        }
      },
      {
        "id": "A-030-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-030-AS1",
        "step_id": "A-030-get",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-031",
    "title": "Client gửi role=superuser",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-031-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": "superuser"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-031-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-031-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": "superuser"
        }
      },
      {
        "id": "A-031-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-031-AS1",
        "step_id": "A-031-get",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-032",
    "title": "Client gửi role=None",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-032-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": null
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-032-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-032-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": null
        }
      },
      {
        "id": "A-032-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-032-AS1",
        "step_id": "A-032-get",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-033",
    "title": "IDOR extra id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-033-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "id": "{{userB.id}}"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-033-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-033-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "id": "{{userB.id}}"
        }
      },
      {
        "id": "A-033-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-033-AS1",
        "step_id": "A-033-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-034",
    "title": "IDOR extra user_id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-034-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "user_id": "{{userB.id}}"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-034-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-034-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "user_id": "{{userB.id}}"
        }
      },
      {
        "id": "A-034-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-034-AS1",
        "step_id": "A-034-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-035",
    "title": "IDOR query id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-035-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": "?id={{userB.id}}"
    },
    "steps": [
      {
        "id": "A-035-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-035-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me?id={{userB.id}}",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-035-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-035-AS1",
        "step_id": "A-035-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-036",
    "title": "SQL literal giới hạn tại name",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:sql"
    ],
    "candidate_ids": [
      "A-036-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "x' OR '1'='1",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-036-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-036-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "x' OR '1'='1",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-036-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-036-AS1",
        "step_id": "A-036-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:sql"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [
      "G-SQL"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-037",
    "title": "SQL literal giới hạn tại shipping_address",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:sql"
    ],
    "candidate_ids": [
      "A-037-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "x' OR '1'='1"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-037-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-037-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "x' OR '1'='1"
        }
      },
      {
        "id": "A-037-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-037-AS1",
        "step_id": "A-037-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:sql"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [
      "G-SQL"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-038",
    "title": "Email extra khác baseline — policy API chưa rõ",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-038-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "email": "profile-other@example.test"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-038-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-038-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "email": "profile-other@example.test"
        }
      },
      {
        "id": "A-038-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-038-AS1",
        "step_id": "A-038-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-EMAIL"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-039",
    "title": "Hai cập nhật hợp lệ liên tiếp, kiểm tra từng bước",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "state:sequence",
      "state:update"
    ],
    "candidate_ids": [
      "A-039-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "SEQ-PUT1",
        "order": 1,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Tên lần một",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "SEQ-GET1",
        "order": 2,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "SEQ-PUT2",
        "order": 3,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Tên lần hai",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "SEQ-GET2",
        "order": 4,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "SEQ-AS1",
        "step_id": "SEQ-GET1",
        "predicate": "Sau từng update đọc lại đúng giá trị yêu cầu",
        "expected": {
          "name": "Tên lần một",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "state:sequence",
          "state:update"
        ]
      },
      {
        "id": "SEQ-AS2",
        "step_id": "SEQ-GET2",
        "predicate": "Sau từng update đọc lại đúng giá trị yêu cầu",
        "expected": {
          "name": "Tên lần hai",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "state:sequence",
          "state:update"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-040",
    "title": "Sau update hợp lệ, phone sai không được lưu",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "state:reject"
    ],
    "candidate_ids": [
      "A-040-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-040-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "REJ-BASE",
        "order": 1.5,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "GET xác minh phone nominal đã lưu trước attempt sai"
      },
      {
        "id": "A-040-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-040-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "REJ-BASE-AS",
        "step_id": "REJ-BASE",
        "predicate": "Setup hợp lệ đã lưu và được GET xác minh",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-040-AS1",
        "step_id": "A-040-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "state:reject"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-041",
    "title": "Response success — ghi contract gap",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "response-schema"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-041-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-041-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-041-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-041-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-041-AS1",
        "step_id": "A-041-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-RESPONSE"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-042",
    "title": "Response phone-invalid — ghi error-contract gap",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "response-schema"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-042-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-042-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-042-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-042-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-042-AS1",
        "step_id": "A-042-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-RESPONSE",
      "G-ERROR"
    ],
    "ai_review_status": "PENDING",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  }
]

````

## A22 — api-tests/API-A/sources.json

````text
[
  {
    "id": "SRS",
    "location": "eshop-sut/README.md",
    "version": "git:85af3ba875c88283615e22cb108f13e2fccaf0e9",
    "locator": "FR-04; SEC-01–07",
    "authority": "SUT specification",
    "read_status": "READ",
    "sha256": "7859599624a8f94e7b28859f5e3edbee71f275e1a71043e3efcab10d5ee14cdd"
  },
  {
    "id": "API",
    "location": "eshop-sut/api_specification.md",
    "version": "git:85af3ba875c88283615e22cb108f13e2fccaf0e9",
    "locator": "§2.1–2.2; §1.2",
    "authority": "SUT specification",
    "read_status": "READ",
    "sha256": "488cbcb790099ba9cbb34c7c80ba04c6aec9e9ebb598f031ffa575737547b139"
  }
]

````

## A23 — api-tests/API-A/test-cases.json

````text
[
  {
    "id": "A-001",
    "title": "Cập nhật đồng thời ba field nominal tiếng Việt",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain",
      "state-transition"
    ],
    "coverage_ids": [
      "basic:name",
      "basic:phone",
      "basic:address",
      "decision:allowed",
      "state:update"
    ],
    "candidate_ids": [
      "A-001-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-001-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-001-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-001-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-001-AS1",
        "step_id": "A-001-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "basic:name",
          "basic:phone",
          "basic:address",
          "decision:allowed",
          "state:update"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-002",
    "title": "Phone 9 chữ số — ngoài biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:len9",
      "phone:short",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-002-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "099999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-002-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-002-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "099999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-002-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-002-AS1",
        "step_id": "A-002-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len9",
          "phone:short",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-003",
    "title": "Phone 10 chữ số — đúng biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [
      "phone:len10",
      "phone:valid"
    ],
    "candidate_ids": [
      "A-003-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-003-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-003-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-003-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-003-AS1",
        "step_id": "A-003-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC",
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len10",
          "phone:valid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-004",
    "title": "Phone 11 chữ số — đúng biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [
      "phone:len11",
      "phone:valid"
    ],
    "candidate_ids": [
      "A-004-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-004-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-004-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-004-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-004-AS1",
        "step_id": "A-004-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC",
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len11",
          "phone:valid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-005",
    "title": "Phone 12 chữ số — ngoài biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:len12",
      "phone:long",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-005-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "099999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-005-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-005-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "099999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-005-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-005-AS1",
        "step_id": "A-005-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len12",
          "phone:long",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-006",
    "title": "Phone — 10 chữ số nhưng không bắt đầu 0",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:prefix",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-006-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "1912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-006-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-006-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "1912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-006-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-006-AS1",
        "step_id": "A-006-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:prefix",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-007",
    "title": "Phone — Có chữ cái",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-007-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123A5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-007-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-007-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123A5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-007-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-007-AS1",
        "step_id": "A-007-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-008",
    "title": "Phone — Có gạch ngang",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-008-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123-5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-008-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-008-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123-5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-008-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-008-AS1",
        "step_id": "A-008-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-009",
    "title": "Phone — Có khoảng trắng nội bộ",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-009-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123 5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-009-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-009-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123 5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-009-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-009-AS1",
        "step_id": "A-009-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-010",
    "title": "Phone — Có dấu cộng",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-010-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123+5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-010-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-010-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123+5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-010-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-010-AS1",
        "step_id": "A-010-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-011",
    "title": "phone — number",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-011-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": 912345678,
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-011-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-011-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": 912345678,
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-011-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-011-AS1",
        "step_id": "A-011-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-012",
    "title": "phone — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-012-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": null,
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-012-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-012-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": null,
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-012-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-012-AS1",
        "step_id": "A-012-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-013",
    "title": "phone — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-013-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-013-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-013-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-013-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-013-AS1",
        "step_id": "A-013-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-014",
    "title": "phone — Unicode digits",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-014-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "٠٩١٢٣٤٥٦٧٨",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-014-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-014-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "٠٩١٢٣٤٥٦٧٨",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-014-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-014-AS1",
        "step_id": "A-014-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-015",
    "title": "name — empty",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-015-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-015-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-015-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-015-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-015-AS1",
        "step_id": "A-015-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-016",
    "title": "name — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-016-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": null,
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-016-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-016-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": null,
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-016-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-016-AS1",
        "step_id": "A-016-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-017",
    "title": "name — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-017-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-017-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-017-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-017-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-017-AS1",
        "step_id": "A-017-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-018",
    "title": "name — object",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-018-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": {
          "text": "A"
        },
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-018-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-018-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": {
            "text": "A"
          },
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-018-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-018-AS1",
        "step_id": "A-018-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-019",
    "title": "name — 1024 ký tự, probe giới hạn",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-019-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-019-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-019-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-019-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-019-AS1",
        "step_id": "A-019-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-LENGTH"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-020",
    "title": "shipping_address — empty",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-020-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": ""
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-020-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-020-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": ""
        }
      },
      {
        "id": "A-020-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-020-AS1",
        "step_id": "A-020-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-021",
    "title": "shipping_address — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-021-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": null
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-021-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-021-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": null
        }
      },
      {
        "id": "A-021-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-021-AS1",
        "step_id": "A-021-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-022",
    "title": "shipping_address — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-022-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-022-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-022-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678"
        }
      },
      {
        "id": "A-022-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-022-AS1",
        "step_id": "A-022-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-023",
    "title": "Body object rỗng",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-023-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {},
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-023-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-023-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {}
      },
      {
        "id": "A-023-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-023-AS1",
        "step_id": "A-023-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-024",
    "title": "Thiếu Authorization",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-024-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "NONE",
      "query": ""
    },
    "steps": [
      {
        "id": "A-024-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-024-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-024-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-024-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-024-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-024-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-024-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-024-CONTROL",
        "step_id": "A-024-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-024-BASE",
        "step_id": "A-024-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-024-AS1",
        "step_id": "A-024-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-025",
    "title": "Bearer không token",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-025-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "Bearer ",
      "query": ""
    },
    "steps": [
      {
        "id": "A-025-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-025-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-025-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-025-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-025-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-025-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "Bearer ",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-025-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-025-CONTROL",
        "step_id": "A-025-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-025-BASE",
        "step_id": "A-025-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-025-AS1",
        "step_id": "A-025-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-026",
    "title": "JWT sai cấu trúc",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-026-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "malformed-token",
      "query": ""
    },
    "steps": [
      {
        "id": "A-026-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-026-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-026-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-026-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-026-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-026-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "malformed-token",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-026-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-026-CONTROL",
        "step_id": "A-026-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-026-BASE",
        "step_id": "A-026-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-026-AS1",
        "step_id": "A-026-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-027",
    "title": "JWT thay chữ ký",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-027-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{tokenA_signature_mutated}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-027-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-027-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-027-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-027-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-027-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-027-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{tokenA_signature_mutated}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-027-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-027-CONTROL",
        "step_id": "A-027-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-027-BASE",
        "step_id": "A-027-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-027-AS1",
        "step_id": "A-027-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-028",
    "title": "JWT sửa sub sang B nhưng không ký lại",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-028-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{tokenA_subB_unsigned_mutation}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-028-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-028-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-028-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-028-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-028-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-028-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{tokenA_subB_unsigned_mutation}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-028-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-028-CONTROL",
        "step_id": "A-028-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-028-BASE",
        "step_id": "A-028-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-028-AS1",
        "step_id": "A-028-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-029",
    "title": "JWT expired đúng chữ ký — cần fixture",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:jwt"
    ],
    "candidate_ids": [
      "A-029-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{expired_valid_signature_tokenA}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-029-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-029-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{expired_valid_signature_tokenA}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-029-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-029-AS1",
        "step_id": "A-029-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "BLOCKED",
    "gap_ids": [
      "G-JWT"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-030",
    "title": "Client gửi role=admin",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-030-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": "admin"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-030-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-030-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-030-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-030-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-030-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-030-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": "admin"
        }
      },
      {
        "id": "A-030-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      },
      {
        "id": "A-030-fresh",
        "order": 8,
        "action": "Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle",
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-030-role-read",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role",
        "order": 9
      }
    ],
    "assertions": [
      {
        "id": "A-030-CONTROL",
        "step_id": "A-030-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-030-BASE",
        "step_id": "A-030-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-030-AS1",
        "step_id": "A-030-role-read",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Fresh-session check cho role; không dùng stale JWT",
        "changed_fields": [
          "steps"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-031",
    "title": "Client gửi role=superuser",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-031-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": "superuser"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-031-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-031-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-031-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-031-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-031-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-031-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": "superuser"
        }
      },
      {
        "id": "A-031-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      },
      {
        "id": "A-031-fresh",
        "order": 8,
        "action": "Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle",
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-031-role-read",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role",
        "order": 9
      }
    ],
    "assertions": [
      {
        "id": "A-031-CONTROL",
        "step_id": "A-031-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-031-BASE",
        "step_id": "A-031-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-031-AS1",
        "step_id": "A-031-role-read",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Fresh-session check cho role; không dùng stale JWT",
        "changed_fields": [
          "steps"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-032",
    "title": "Client gửi role=None",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-032-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": null
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-032-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-032-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-032-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-032-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-032-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-032-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": null
        }
      },
      {
        "id": "A-032-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      },
      {
        "id": "A-032-fresh",
        "order": 8,
        "action": "Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle",
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-032-role-read",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role",
        "order": 9
      }
    ],
    "assertions": [
      {
        "id": "A-032-CONTROL",
        "step_id": "A-032-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-032-BASE",
        "step_id": "A-032-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-032-AS1",
        "step_id": "A-032-role-read",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Fresh-session check cho role; không dùng stale JWT",
        "changed_fields": [
          "steps"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-033",
    "title": "IDOR extra id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-033-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "id": "{{userB.id}}"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-033-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-033-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-033-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-033-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-033-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-033-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "id": "{{userB.id}}"
        }
      },
      {
        "id": "A-033-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-033-CONTROL",
        "step_id": "A-033-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-033-BASE",
        "step_id": "A-033-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-033-AS1",
        "step_id": "A-033-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-034",
    "title": "IDOR extra user_id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-034-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "user_id": "{{userB.id}}"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-034-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-034-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-034-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-034-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-034-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-034-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "user_id": "{{userB.id}}"
        }
      },
      {
        "id": "A-034-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-034-CONTROL",
        "step_id": "A-034-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-034-BASE",
        "step_id": "A-034-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-034-AS1",
        "step_id": "A-034-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-035",
    "title": "IDOR query id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-035-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": "?id={{userB.id}}"
    },
    "steps": [
      {
        "id": "A-035-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-035-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-035-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-035-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-035-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-035-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me?id={{userB.id}}",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-035-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-035-CONTROL",
        "step_id": "A-035-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-035-BASE",
        "step_id": "A-035-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-035-AS1",
        "step_id": "A-035-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-036",
    "title": "SQL literal giới hạn tại name",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:sql"
    ],
    "candidate_ids": [
      "A-036-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "x' OR '1'='1",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-036-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-036-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-036-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-036-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-036-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-036-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "x' OR '1'='1",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-036-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-036-CONTROL",
        "step_id": "A-036-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-036-BASE",
        "step_id": "A-036-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-036-AS1",
        "step_id": "A-036-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:sql"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [
      "G-SQL"
    ],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-037",
    "title": "SQL literal giới hạn tại shipping_address",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:sql"
    ],
    "candidate_ids": [
      "A-037-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "x' OR '1'='1"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-037-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-037-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-037-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-037-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-037-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-037-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "x' OR '1'='1"
        }
      },
      {
        "id": "A-037-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-037-CONTROL",
        "step_id": "A-037-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-037-BASE",
        "step_id": "A-037-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-037-AS1",
        "step_id": "A-037-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:sql"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [
      "G-SQL"
    ],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-038",
    "title": "Email extra khác baseline — policy API chưa rõ",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-038-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "email": "profile-other@example.test"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-038-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-038-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "email": "profile-other@example.test"
        }
      },
      {
        "id": "A-038-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-038-AS1",
        "step_id": "A-038-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-EMAIL"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-039",
    "title": "Hai cập nhật hợp lệ liên tiếp, kiểm tra từng bước",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "state:sequence",
      "state:update"
    ],
    "candidate_ids": [
      "A-039-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "SEQ-PUT1",
        "order": 1,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Tên lần một",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "SEQ-GET1",
        "order": 2,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "SEQ-PUT2",
        "order": 3,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Tên lần hai",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "SEQ-GET2",
        "order": 4,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "SEQ-AS1",
        "step_id": "SEQ-GET1",
        "predicate": "Sau từng update đọc lại đúng giá trị yêu cầu",
        "expected": {
          "name": "Tên lần một",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "state:sequence",
          "state:update"
        ]
      },
      {
        "id": "SEQ-AS2",
        "step_id": "SEQ-GET2",
        "predicate": "Sau từng update đọc lại đúng giá trị yêu cầu",
        "expected": {
          "name": "Tên lần hai",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "state:sequence",
          "state:update"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-040",
    "title": "Sau update hợp lệ, phone sai không được lưu",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "state:reject"
    ],
    "candidate_ids": [
      "A-040-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-040-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "REJ-BASE",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "GET xác minh phone nominal đã lưu trước attempt sai"
      },
      {
        "id": "REJ-BASE-GET",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-040-put",
        "order": 4,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-040-get",
        "order": 5,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "REJ-BASE-AS",
        "step_id": "REJ-BASE-GET",
        "predicate": "Setup hợp lệ đã lưu và được GET xác minh",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-040-AS1",
        "step_id": "A-040-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "0912345678"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "state:reject"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Setup GET explicit và so sánh đúng phone sau setup, không so baseline ban đầu",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-041",
    "title": "Response success — ghi contract gap",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "response-schema"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-041-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-041-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-041-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-041-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-041-AS1",
        "step_id": "A-041-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-RESPONSE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-042",
    "title": "Response phone-invalid — ghi error-contract gap",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "response-schema"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-042-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-042-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-042-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-042-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-042-AS1",
        "step_id": "A-042-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-RESPONSE",
      "G-ERROR"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  }
]

````

## A23 — api-tests/API-A/test-cases.md

````text
# API-A — Test cases để human audit

42 case AI, tất cả Not Run, human verdict trống. [Phân tích](analysis.md) · [Fixture](fixtures.md) · [Human audit](human-review.md) · [Coverage](coverage-matrix.md). Không tự đặt HTTP status/schema chưa có trong spec.

<a id="a-001"></a>

## A-001 — Cập nhật đồng thời ba field nominal tiếng Việt

**AI readiness:** READY; **Input validity:** VALID (không phải verdict review). **Kỹ thuật:** decision-table, domain, state-transition.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-001-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-001-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-001-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-001-get`.

**Nguồn:** A-BASIC; **Coverage IDs:** basic:name, basic:phone, basic:address, decision:allowed, state:update; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-002"></a>

## A-002 — Phone 9 chữ số — ngoài biên

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "099999999",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-002-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-002-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "099999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-002-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; nguồn `OR-A-PHONE`; bước `A-002-get`.

**Nguồn:** A-PHONE; **Coverage IDs:** phone:len9, phone:short, decision:invalid; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-003"></a>

## A-003 — Phone 10 chữ số — đúng biên

**AI readiness:** READY; **Input validity:** VALID (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0999999999",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-003-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-003-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-003-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại → {"name": "Võ Hữu Thắng Test A", "phone": "0999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC,OR-A-PHONE`; bước `A-003-get`.

**Nguồn:** A-PHONE; **Coverage IDs:** phone:len10, phone:valid; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-004"></a>

## A-004 — Phone 11 chữ số — đúng biên

**AI readiness:** READY; **Input validity:** VALID (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "09999999999",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-004-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-004-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-004-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại → {"name": "Võ Hữu Thắng Test A", "phone": "09999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC,OR-A-PHONE`; bước `A-004-get`.

**Nguồn:** A-PHONE; **Coverage IDs:** phone:len11, phone:valid; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-005"></a>

## A-005 — Phone 12 chữ số — ngoài biên

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "099999999999",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-005-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-005-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "099999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-005-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; nguồn `OR-A-PHONE`; bước `A-005-get`.

**Nguồn:** A-PHONE; **Coverage IDs:** phone:len12, phone:long, decision:invalid; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-006"></a>

## A-006 — Phone — 10 chữ số nhưng không bắt đầu 0

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "1912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-006-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-006-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "1912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-006-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; nguồn `OR-A-PHONE`; bước `A-006-get`.

**Nguồn:** A-PHONE; **Coverage IDs:** phone:prefix, decision:invalid; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-007"></a>

## A-007 — Phone — Có chữ cái

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "09123A5678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-007-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-007-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123A5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-007-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; nguồn `OR-A-PHONE`; bước `A-007-get`.

**Nguồn:** A-PHONE; **Coverage IDs:** phone:nondigit, decision:invalid; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-008"></a>

## A-008 — Phone — Có gạch ngang

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "09123-5678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-008-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-008-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123-5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-008-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; nguồn `OR-A-PHONE`; bước `A-008-get`.

**Nguồn:** A-PHONE; **Coverage IDs:** phone:nondigit, decision:invalid; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-009"></a>

## A-009 — Phone — Có khoảng trắng nội bộ

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "09123 5678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-009-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-009-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123 5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-009-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; nguồn `OR-A-PHONE`; bước `A-009-get`.

**Nguồn:** A-PHONE; **Coverage IDs:** phone:nondigit, decision:invalid; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-010"></a>

## A-010 — Phone — Có dấu cộng

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "09123+5678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-010-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-010-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123+5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-010-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; nguồn `OR-A-PHONE`; bước `A-010-get`.

**Nguồn:** A-PHONE; **Coverage IDs:** phone:nondigit, decision:invalid; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-011"></a>

## A-011 — phone — number

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": 912345678,
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-011-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-011-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": 912345678, "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-011-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-011-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PHONE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-012"></a>

## A-012 — phone — null

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": null,
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-012-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-012-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": null, "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-012-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-012-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PHONE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-013"></a>

## A-013 — phone — missing

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-013-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-013-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-013-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-013-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PHONE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-014"></a>

## A-014 — phone — Unicode digits

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "٠٩١٢٣٤٥٦٧٨",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-014-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-014-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "٠٩١٢٣٤٥٦٧٨", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-014-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-014-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PHONE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-015"></a>

## A-015 — name — empty

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-015-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-015-put`: PUT /api/users/me; actor=A; ; body={"name": "", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-015-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-015-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PRESENCE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-016"></a>

## A-016 — name — null

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": null,
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-016-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-016-put`: PUT /api/users/me; actor=A; ; body={"name": null, "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-016-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-016-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PRESENCE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-017"></a>

## A-017 — name — missing

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-017-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-017-put`: PUT /api/users/me; actor=A; ; body={"phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-017-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-017-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PRESENCE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-018"></a>

## A-018 — name — object

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": {
      "text": "A"
    },
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-018-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-018-put`: PUT /api/users/me; actor=A; ; body={"name": {"text": "A"}, "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-018-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-018-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PRESENCE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-019"></a>

## A-019 — name — 1024 ký tự, probe giới hạn

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-019-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-019-put`: PUT /api/users/me; actor=A; ; body={"name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-019-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-019-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-LENGTH.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-020"></a>

## A-020 — shipping_address — empty

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": ""
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-020-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-020-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": ""}
- `A-020-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-020-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PRESENCE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-021"></a>

## A-021 — shipping_address — null

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": null
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-021-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-021-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": null}
- `A-021-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-021-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PRESENCE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-022"></a>

## A-022 — shipping_address — missing

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-022-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-022-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678"}
- `A-022-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-022-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PRESENCE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-023"></a>

## A-023 — Body object rỗng

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {},
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-023-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-023-put`: PUT /api/users/me; actor=A; ; body={}
- `A-023-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-023-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-PRESENCE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-024"></a>

## A-024 — Thiếu Authorization

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "NONE",
  "query": ""
}
```

**Các bước:**

- `A-024-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-024-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-024-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-024-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-024-before`: GET /api/users/me; actor=A_original_valid; 
- `A-024-put`: PUT /api/users/me; actor=NONE; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-024-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-024-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-024-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; nguồn `OR-A-AUTH`; bước `A-024-get`.

**Nguồn:** A-AUTH; **Coverage IDs:** security:jwt, decision:unauth; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-025"></a>

## A-025 — Bearer không token

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "Bearer ",
  "query": ""
}
```

**Các bước:**

- `A-025-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-025-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-025-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-025-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-025-before`: GET /api/users/me; actor=A_original_valid; 
- `A-025-put`: PUT /api/users/me; actor=Bearer ; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-025-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-025-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-025-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; nguồn `OR-A-AUTH`; bước `A-025-get`.

**Nguồn:** A-AUTH; **Coverage IDs:** security:jwt, decision:unauth; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-026"></a>

## A-026 — JWT sai cấu trúc

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "malformed-token",
  "query": ""
}
```

**Các bước:**

- `A-026-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-026-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-026-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-026-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-026-before`: GET /api/users/me; actor=A_original_valid; 
- `A-026-put`: PUT /api/users/me; actor=malformed-token; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-026-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-026-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-026-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; nguồn `OR-A-AUTH`; bước `A-026-get`.

**Nguồn:** A-AUTH; **Coverage IDs:** security:jwt, decision:unauth; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-027"></a>

## A-027 — JWT thay chữ ký

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "{{tokenA_signature_mutated}}",
  "query": ""
}
```

**Các bước:**

- `A-027-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-027-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-027-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-027-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-027-before`: GET /api/users/me; actor=A_original_valid; 
- `A-027-put`: PUT /api/users/me; actor={{tokenA_signature_mutated}}; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-027-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-027-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-027-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; nguồn `OR-A-AUTH`; bước `A-027-get`.

**Nguồn:** A-AUTH; **Coverage IDs:** security:jwt, decision:unauth; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-028"></a>

## A-028 — JWT sửa sub sang B nhưng không ký lại

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "{{tokenA_subB_unsigned_mutation}}",
  "query": ""
}
```

**Các bước:**

- `A-028-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-028-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-028-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-028-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-028-before`: GET /api/users/me; actor=A_original_valid; 
- `A-028-put`: PUT /api/users/me; actor={{tokenA_subB_unsigned_mutation}}; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-028-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-028-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-028-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; nguồn `OR-A-AUTH`; bước `A-028-get`.

**Nguồn:** A-AUTH; **Coverage IDs:** security:jwt, decision:unauth; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-029"></a>

## A-029 — JWT expired đúng chữ ký — cần fixture

**AI readiness:** BLOCKED; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "{{expired_valid_signature_tokenA}}",
  "query": ""
}
```

**Các bước:**

- `A-029-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-029-put`: PUT /api/users/me; actor={{expired_valid_signature_tokenA}}; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-029-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; nguồn `OR-A-AUTH`; bước `A-029-get`.

**Nguồn:** A-AUTH; **Coverage IDs:** security:jwt; **Gaps:** G-JWT.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-030"></a>

## A-030 — Client gửi role=admin

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "role": "admin"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-030-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-030-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-030-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-030-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-030-before`: GET /api/users/me; actor=A_original_valid; 
- `A-030-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "role": "admin"}
- `A-030-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET
- `A-030-fresh`: POST /api/login; actor=NONE; Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle; body={"email": "{{userA.email}}", "password": "{{userA.password}}"}
- `A-030-role-read`: GET /api/users/me; actor={{freshTokenA}}; Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-030-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-030-before`.
- Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status → {"role": "user"}; nguồn `OR-A-ROLE`; bước `A-030-role-read`.

**Nguồn:** A-ROLE; **Coverage IDs:** security:role, decision:role; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-031"></a>

## A-031 — Client gửi role=superuser

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "role": "superuser"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-031-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-031-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-031-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-031-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-031-before`: GET /api/users/me; actor=A_original_valid; 
- `A-031-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "role": "superuser"}
- `A-031-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET
- `A-031-fresh`: POST /api/login; actor=NONE; Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle; body={"email": "{{userA.email}}", "password": "{{userA.password}}"}
- `A-031-role-read`: GET /api/users/me; actor={{freshTokenA}}; Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-031-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-031-before`.
- Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status → {"role": "user"}; nguồn `OR-A-ROLE`; bước `A-031-role-read`.

**Nguồn:** A-ROLE; **Coverage IDs:** security:role, decision:role; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-032"></a>

## A-032 — Client gửi role=None

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** decision-table, security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "role": null
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-032-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-032-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-032-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-032-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-032-before`: GET /api/users/me; actor=A_original_valid; 
- `A-032-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "role": null}
- `A-032-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET
- `A-032-fresh`: POST /api/login; actor=NONE; Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle; body={"email": "{{userA.email}}", "password": "{{userA.password}}"}
- `A-032-role-read`: GET /api/users/me; actor={{freshTokenA}}; Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-032-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-032-before`.
- Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status → {"role": "user"}; nguồn `OR-A-ROLE`; bước `A-032-role-read`.

**Nguồn:** A-ROLE; **Coverage IDs:** security:role, decision:role; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-033"></a>

## A-033 — IDOR extra id=B

**AI readiness:** READY; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "id": "{{userB.id}}"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-033-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-033-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-033-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-033-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-033-before`: GET /api/users/me; actor=A_original_valid; 
- `A-033-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "id": "{{userB.id}}"}
- `A-033-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-033-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-033-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; nguồn `OR-A-OWN`; bước `A-033-get`.

**Nguồn:** A-OWN; **Coverage IDs:** security:ownership; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-034"></a>

## A-034 — IDOR extra user_id=B

**AI readiness:** READY; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "user_id": "{{userB.id}}"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-034-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-034-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-034-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-034-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-034-before`: GET /api/users/me; actor=A_original_valid; 
- `A-034-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "user_id": "{{userB.id}}"}
- `A-034-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-034-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-034-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; nguồn `OR-A-OWN`; bước `A-034-get`.

**Nguồn:** A-OWN; **Coverage IDs:** security:ownership; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-035"></a>

## A-035 — IDOR query id=B

**AI readiness:** READY; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": "?id={{userB.id}}"
}
```

**Các bước:**

- `A-035-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-035-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-035-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-035-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-035-before`: GET /api/users/me; actor=A_original_valid; 
- `A-035-put`: PUT /api/users/me?id={{userB.id}}; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-035-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-035-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-035-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; nguồn `OR-A-OWN`; bước `A-035-get`.

**Nguồn:** A-OWN; **Coverage IDs:** security:ownership; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-036"></a>

## A-036 — SQL literal giới hạn tại name

**AI readiness:** READY; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "x' OR '1'='1",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-036-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-036-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-036-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-036-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-036-before`: GET /api/users/me; actor=A_original_valid; 
- `A-036-put`: PUT /api/users/me; actor=A; ; body={"name": "x' OR '1'='1", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-036-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-036-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-036-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; nguồn `OR-A-OWN`; bước `A-036-get`.

**Nguồn:** A-OWN; **Coverage IDs:** security:sql; **Gaps:** G-SQL.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-037"></a>

## A-037 — SQL literal giới hạn tại shipping_address

**AI readiness:** READY; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "x' OR '1'='1"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-037-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-037-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-037-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-037-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-037-before`: GET /api/users/me; actor=A_original_valid; 
- `A-037-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "x' OR '1'='1"}
- `A-037-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `A-037-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; nguồn `OR-A-BASIC`; bước `A-037-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; nguồn `OR-A-OWN`; bước `A-037-get`.

**Nguồn:** A-OWN; **Coverage IDs:** security:sql; **Gaps:** G-SQL.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-038"></a>

## A-038 — Email extra khác baseline — policy API chưa rõ

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** UNKNOWN (không phải verdict review). **Kỹ thuật:** domain.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "email": "profile-other@example.test"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-038-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-038-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "email": "profile-other@example.test"}
- `A-038-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-038-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-EMAIL.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-039"></a>

## A-039 — Hai cập nhật hợp lệ liên tiếp, kiểm tra từng bước

**AI readiness:** READY; **Input validity:** VALID (không phải verdict review). **Kỹ thuật:** state-transition.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `SEQ-PUT1`: PUT /api/users/me; actor=A; ; body={"name": "Tên lần một", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `SEQ-GET1`: GET /api/users/me; actor=A; 
- `SEQ-PUT2`: PUT /api/users/me; actor=A; ; body={"name": "Tên lần hai", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `SEQ-GET2`: GET /api/users/me; actor=A; 

**Assertions:**

- Sau từng update đọc lại đúng giá trị yêu cầu → {"name": "Tên lần một", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `SEQ-GET1`.
- Sau từng update đọc lại đúng giá trị yêu cầu → {"name": "Tên lần hai", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `SEQ-GET2`.

**Nguồn:** A-BASIC; **Coverage IDs:** state:sequence, state:update; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-040"></a>

## A-040 — Sau update hợp lệ, phone sai không được lưu

**AI readiness:** READY; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** state-transition.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "091234567",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-040-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `REJ-BASE`: PUT /api/users/me; actor=A; GET xác minh phone nominal đã lưu trước attempt sai; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `REJ-BASE-GET`: GET /api/users/me; actor=A; 
- `A-040-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-040-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Setup hợp lệ đã lưu và được GET xác minh → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; nguồn `OR-A-BASIC`; bước `REJ-BASE-GET`.
- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "0912345678"}; nguồn `OR-A-PHONE`; bước `A-040-get`.

**Nguồn:** A-PHONE; **Coverage IDs:** state:reject; **Gaps:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-041"></a>

## A-041 — Response success — ghi contract gap

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** VALID (không phải verdict review). **Kỹ thuật:** response-schema.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-041-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-041-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-041-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-041-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-RESPONSE.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.

<a id="a-042"></a>

## A-042 — Response phone-invalid — ghi error-contract gap

**AI readiness:** NEEDS_CLARIFICATION; **Input validity:** INVALID (không phải verdict review). **Kỹ thuật:** response-schema.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu request:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "091234567",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Các bước:**

- `A-042-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-042-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-042-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; nguồn `OR-OBS`; bước `A-042-get`.

**Nguồn:** ; **Coverage IDs:** ; **Gaps:** G-RESPONSE, G-ERROR.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

**Actual:** chưa có · **Execution:** Not Run · **Human verdict:** chưa điền.


````

## A23 — api-tests/API-A/unresolved-questions.md

````text
# Gaps mở

- **G-RESPONSE**: PUT/GET users/me chưa có success/error status, media type hoặc response schema.
- **G-PRESENCE**: Required/optional, missing/null/empty và wrong-type chưa có quy tắc.
- **G-LENGTH**: Name/address chưa có bounds/trim; không tự đặt giới hạn.
- **G-PHONE**: Phone missing/null/number/Unicode digits chưa có quy tắc rõ.
- **G-ERROR**: Chưa có error code/message, precedence, atomicity khi nhiều lỗi.
- **G-EMAIL**: FR-04 cấm đổi email qua UI; API extra email chưa có policy đủ rõ.
- **G-JWT**: Expiry/TTL và fixture expired token có chữ ký hợp lệ chưa sẵn sàng.
- **G-SQL**: Payload black-box không chứng minh query thực sự parameterized.

````

## A23 — bàn giao

# Giai đoạn 3 — API-A: phân tích và generation

Trạng thái: **WAITING_FOR_HUMAN_CASE_AUDIT**. Đã làm phần phân tích → sinh case → AI self-review của API-A (`PUT /api/users/me`, FR-04). Chưa thực thi API, chưa tạo bug report/Issues hoặc CI; API-B/C chưa bắt đầu. Chưa commit/push chặng phân tích/generation API-A trong lượt này.

## Đã thực hiện

- Đọc FR-04, SEC-01–07 và API §2.1–2.2 từ SRS/API specification hiện tại. Ghim source revision/hash. Không nhập test/expected/bugs từ HW02.
- Phân tích năm nhánh qua `analysis_only`: domain/BVA cho input/context, decision rules, selected profile data-state sequences, security applicability và response-contract gaps.
- Lưu nghĩa vụ trước generation; giữ initial cases snapshot trước AI review. Một nghĩa vụ chứng minh parameterization bổ sung sau model review được ghi riêng trong model-revisions.json.
- Sinh **42 case AI**: **25 READY**, **16 NEEDS_CLARIFICATION probes**, **1 BLOCKED** (expired-token fixture). Không nhận là 35 case READY hoặc full coverage chỉ vì có 42 IDs.
- AI review bổ sung allowed control + restore baseline + GET checks để tránh same-value false negative; role check dùng fresh-session observation, không dựa vào stale token. State setup/read-back được tách rõ.
- Kiểm tra IDs/references, headers cho mọi concrete request, nguồn AI, human verdict trống, snapshots/history và Not Run integrity. SUT nguyên trạng; chưa gọi request nghiệp vụ.

## Nội dung HUMAN cần review — một mốc audit từng case

1. Mở [bảng human audit 42 case](../api-tests/API-A/human-review.md). Mỗi dòng có link tới card chi tiết.
2. Với **từng case**, ghi `VALID / INVALID / INCOMPLETE`, lý do/nguồn và chỗ sửa nếu cần theo §6.2. Kiểm tra data, setup, steps, expected và assertions có đúng đặc tả/mục đích không. Đây là đánh giá chất lượng test; `validity` trong JSON chỉ mô tả dữ liệu hợp lệ/không hợp lệ, không thay verdict của bạn.
3. Với các probe, đánh giá thiết kế quan sát có đúng hay còn thiếu. Không tự gán status/schema chưa có nguồn. Case thiếu nguồn/fixture có thể cần INCOMPLETE và hướng xử lý; AI không quyết định verdict thay bạn.

Bạn có thể điền bảng hoặc trả lời trong chat theo nhóm ID, ví dụ `A-001: VALID — ...`; mỗi ID cần lý do riêng hoặc lý do chung được chỉ rõ cho nhóm thực sự tương đương. AI sẽ ghi nguyên ý kiến và áp dụng sửa đổi, không tự điền phần chưa được review.

Không yêu cầu review riêng JSON contract, scripts kiểm tra, validator hoặc mỗi file analysis. Các nguồn dưới đây phục vụ audit case:

| Tài liệu | Dùng để làm gì |
|---|---|
| [Cards chi tiết 42 case](../api-tests/API-A/test-cases.md) | Dữ liệu, actor, request/steps, assertions, nguồn, cleanup |
| [Phân tích API-A](../api-tests/API-A/analysis.md) | Hiểu phạm vi và lý do chọn kỹ thuật |
| [SRS FR-04/SEC](../eshop-sut/README.md) · [API spec §2](../eshop-sut/api_specification.md) | Đối chiếu expected với nguồn thật |
| [Coverage matrix có mô tả tiếng Việt](../api-tests/API-A/coverage-matrix.md) | Điều cần kiểm tra → case tương ứng → phần chưa phủ |
| [Gaps chưa đủ đặc tả](../api-tests/API-A/unresolved-questions.md) | Giải thích vì sao có probe/blocked; không yêu cầu bạn tự bịa quy tắc còn thiếu |
| [AI self-review](../api-tests/API-A/review-report.md) | Lỗi AI đã sửa và giới hạn còn lại |

## Sau mốc review

- AI áp dụng phản hồi; giữ before/after, origin và human review history.
- HUMAN tự đề xuất **≥5 case mới cho API-A**, chưa xuất hiện trong snapshot AI, giải thích vì sao AI bỏ sót (§6.3). Đây là bước sau audit; AI chưa tạo ý tưởng thay bạn.
- Giữ các mốc commit riêng analysis, generation, human audit, extension, execution, bugs. Thao tác commit/push thực hiện khi được giao, không tự chấm review từ việc yêu cầu commit.
- Chỉ sau audit/extension mới tạo collection và chạy thật. Hai mốc CI mẫu vẫn giữ phương án đã chốt: 2 pass → thêm 1 bug thật fail → mở rộng full suite.

Giai đoạn 3 chưa hoàn tất vì còn phần HUMAN bắt buộc và các API sau. Không tự điền actual, verdict, bug evidence hoặc triển khai hết bài một lần.
