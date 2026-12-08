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
