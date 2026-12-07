# Giai đoạn 0 — Phạm vi và đầu vào HW06

Ngày lập: 07/12/2026, Asia/Bangkok. Trạng thái: **COMMITTED_ON_ORIGIN**. Chưa chuyển sang thiết lập môi trường hoặc sinh test case.

## 1. Thông tin đã được sinh viên cung cấp

| Mục | Giá trị | Tình trạng |
|---|---|---|
| Họ tên | Võ Hữu Thắng | SV cung cấp trong chat |
| MSSV / giá trị StudentID | `23120355` | Dùng cho `X-Student-Id` khi tạo suite |
| Lớp / khóa | Chưa cung cấp | SV quyết định điền sau |
| Deadline Moodle | Chưa cung cấp | SV quyết định điền sau; phải chốt trước lịch nộp |
| Bộ ba không trùng thành viên nhóm | SV xác nhận không trùng | Đã xác nhận trong chat |
| Công cụ | Postman + Newman, HTML reporter | Phương án đã chọn; thiết lập ở Giai đoạn 1 |
| Thực thi | SUT gốc; fixture riêng và localhost được phép | Chưa khởi chạy trong giai đoạn này |
| Sửa SUT | Giữ nguyên SUT; lỗi thật báo GitHub Issues kèm ảnh | Đã chốt |
| Commit/push | Sinh viên thực hiện theo từng mốc | AI chuẩn bị artifact và đề xuất message |
| Video demo | Có, demo generator cho một API | SV quay và đăng YouTube |

## 2. Ba API mục tiêu

| Mã làm việc | Pool / tính năng | Endpoint mục tiêu | Căn cứ yêu cầu hiện tại |
|---|---|---|---|
| API-A | Pool A — FR-04 Profile | `PUT /api/users/me` | FR-04, SEC-02, SEC-06; API specification mục 2.2 |
| API-B | Pool B — FR-08 Checkout | `POST /api/checkout` | FR-08, SEC-02; liên hệ FR-10 khi thiết kế workflow đơn hàng; API specification mục 4.3 |
| API-C | Pool C — FR-15 Product Management, thao tác cập nhật | `PUT /api/products/:id` | FR-12, FR-15, SEC-02, SEC-03; API specification mục 3.3 |

Phạm vi là backend API. Mobile và các hành vi chỉ thuộc UI không được tự coi là validation API. Product CRUD là phạm vi rộng trong HW02; HW06 đã được SV chốt cụ thể thành **PUT cập nhật**, không lấy toàn bộ CRUD làm ba API khác nhau.

Các request phụ trợ như đăng nhập, đọc profile/product, danh mục, giỏ và đơn hàng chỉ được bổ sung vào setup/oracle/workflow khi có mục tiêu rõ. Ghi riêng khỏi ba API mục tiêu; không dùng chúng để tăng số API đã chọn. Với FR-10, bước phân tích phải chỉ ra chuỗi setup/event/assertion và endpoints phụ trợ cần thiết; chỉ tạo đơn chưa chứng minh đã phủ cả lifecycle.

## 3. Nguồn và giới hạn sử dụng

| Nguồn | Vai trò | Cách sử dụng |
|---|---|---|
| [Đề HW06](../2026.HW06.API%20Testing_En.pdf) | Yêu cầu bài tập và bằng chứng nộp | Nguồn cho checklist và kế hoạch |
| [SRS hiện tại](../eshop-sut/README.md) | Quy tắc nghiệp vụ | Nguồn expected có dẫn FR/SEC |
| [API specification hiện tại](../eshop-sut/api_specification.md) | Endpoint, tham số và giao tiếp được mô tả | Nguồn request và schema/status nếu có định nghĩa |
| [Setup guide](../eshop-sut/setup_guide.md) | Cách dựng môi trường | Không dùng làm oracle thay SRS |
| Báo cáo HW02 do SV gửi | Chọn tính năng/pool | Chỉ dùng statement phạm vi ở dòng 7: A04 Profile, B08 Checkout, C15 Product Management, D Mobile Register; HW06 bỏ D |
| Hai PDF trong `resources/` | Phương pháp Decision Table và State Transition | Đối chiếu kỹ thuật, không tạo nghiệp vụ mới |

Đường dẫn nguồn HW02: `D:/university/software-testing/HW02/23120355_HW02_AI_DomainTesting_100/report.md`.

Theo yêu cầu SV, **không chuyển test cases, expected, assumptions/quyết định nghiệp vụ cũ, bugs, kết quả, điểm số hoặc cấu trúc báo cáo HW02 sang HW06**. Source registry của bước thiết kế test chỉ đưa nội dung đặc tả hiện tại vào oracle; báo cáo cũ được gắn vai trò `feature-selection-only`.

## 4. Các điểm phải xử lý ở giai đoạn tiếp theo

Đây là danh sách đầu vào/gap ban đầu, chưa phải ma trận Domain, test cases hoặc bug report.

| ID | Nội dung | Nguồn / tình trạng | Bước xử lý |
|---|---|---|---|
| IN-01 | Lớp/khóa và deadline | SV chủ động để điền sau | SV bổ sung; chưa điền thay |
| IN-02 | Đọc bài giảng API Testing | SV đã xác nhận đọc trong chat ngày 07/12/2026 | Đã hoàn tất việc đọc; nguồn phương pháp trong workspace hiện có Decision Table/State Transition |
| GAP-01 | Response schemas và status/error variants của ba operation chưa được mô tả đầy đủ | API specification có cách gọi nhưng không đủ contract response chi tiết | Phân tích schema theo phần có nguồn; ghi gap, không tự lấy response/code làm chuẩn |
| GAP-02 | Các quy tắc input chưa mô tả phải tách khỏi SPEC constraints | Đối chiếu riêng FR-04/FR-08/FR-15 và contract | Phân tích từng parameter ở 3.1; không nhập assumptions từ HW02 |
| GAP-03 | Hành vi giao tiếp khi client total không có authority | FR-08 yêu cầu backend tính đúng; cách trả lỗi/tiếp tục cần căn cứ riêng | Không tự chốt reject/ignore từ bài cũ |
| GAP-04 | Applicability và cách quan sát SEC-01–SEC-07 | Ba API chỉ liên quan trực tiếp một phần security requirements | Lập matrix áp dụng/không áp dụng/chưa xác minh, có lý do; chưa tuyên bố đủ security coverage |
| GAP-05 | FR-10 và supporting endpoints trong workflow checkout | Cần thiết kế setup và assertions cho chuyển trạng thái | Chốt model từ đặc tả hiện tại khi phân tích API-B; không nhận coverage từ setup không được kiểm tra |
| ENV-01 | Thông tin tài khoản demo giữa setup guide và SRS có khác biệt | Chỉ là điểm cần xác minh fixture | Giai đoạn 1 xác minh seed/cách tạo account; không đổi expected theo implementation |
| ENV-02 | Công cụ/kết nối cần xác minh tại thời điểm dựng môi trường | Chưa cài Newman/chưa chạy backend trong lượt này | Giai đoạn 1 kiểm tra phiên bản, GitHub và readiness |

## 5. Baseline thực tế

- Git HEAD lúc khảo sát: `70b2f61` (`first commit`); phần lớn artifacts hiện có còn untracked.
- [Snapshot SUT](sut-baseline.json) ghi SHA-256 theo file tại thời điểm này, không phải kết quả thực thi hoặc revision upstream đã xác minh.
- Các skills và audit hiện có không được tính thành test cases HW06 đã chạy.
- Root README là trang điều hướng/progress, chưa phải báo cáo cuối đã tự chấm.
- Tại thời điểm lập baseline nguồn: chưa cài dependencies, seed/reset DB, gọi API hoặc tạo collection/CI/bug issue. Commit tài liệu sau khi được SV duyệt được xác định bằng Git history; push chưa được thực hiện.

## 6. Bàn giao HUMAN và điều kiện đóng Giai đoạn 0

- [x] SV chọn bộ ba theo pool từ HW02, chốt API-C là PUT và xác nhận không trùng nhóm.
- [x] Đã ghi MSSV/họ tên; lớp/deadline được phép bổ sung sau.
- [x] Đã lưu plan CI tăng dần và checklist đề bài.
- [x] Có baseline hash nguồn; giữ nguyên SUT.
- [x] SV xác nhận đã review checklist, đồng ý kế hoạch và yêu cầu commit Giai đoạn 0; xem [bằng chứng nguyên văn](phase-00-review.json).
- [x] SV xác nhận đã đọc bài giảng API Testing trước khi bắt đầu thiết kế test chính.
- [x] SV ủy quyền AI thực hiện commit local tài liệu Giai đoạn 0 trong lượt này; SHA thực tế xem Git history.
- [x] Đã xác minh commit 729f896 có trên origin/main trong Giai đoạn 1; xem command results của môi trường.

Quy trình commit tài liệu đã được SV duyệt; lần này AI được ủy quyền chạy commit local. Các mốc sau vẫn theo phân công HUMAN, trừ khi SV giao lại:

```powershell
git add -- README.md docs/HW06-PLAN.md docs/requirements-checklist.md docs/phase-00-scope.md docs/progress.json docs/sut-baseline.json docs/phase-00-review.json
git diff --cached --stat
git diff --cached
git commit -m "docs: finalize phase 0 scope and execution plan"
```

Đây là commit tài liệu Giai đoạn 0. Baseline đầy đủ của skills/SUT/audit cùng ignore rules sẽ chuẩn bị ở Giai đoạn 1 để SV kiểm tra trước khi stage; không dùng `git add .` cho toàn bộ working tree hiện tại.

Sau review/commit, chỉ chuyển sang **Giai đoạn 1 — baseline và môi trường**; chưa chạy toàn bộ bài.
