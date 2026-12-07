# Giai đoạn 1 — Baseline và môi trường kiểm thử

Ngày thiết lập: 07/12/2026, Asia/Bangkok. Cập nhật kiểm chứng Postman CLI: 08/12/2026. Trạng thái: **COMPLETED**. Giai đoạn 2 và bộ test của ba API chưa bắt đầu.

## 1. Kết quả đã xác minh

| Thành phần | Kết quả | Bằng chứng |
|---|---|---|
| Repository của SV | `vhthawng/software-testing-hw06`, PUBLIC, nhánh main | [Verification JSON](../evidence/environment/phase-01-verification.json) |
| Commit Giai đoạn 0 | `729f896f7c8e43a1bb69b17db1c003e00aad330a` đã có trên origin/main | `git ls-remote` trong command results |
| Node / npm | Node v24.20.0 / npm 11.19.0 | [Command results](../evidence/environment/phase-01-command-results.json) |
| Postman Desktop | 12.33.0, executable có trên máy | [Desktop metadata](../evidence/environment/postman-desktop-check.json) |
| Postman CLI | 1.75.0, khác với Newman | Verification JSON |
| Newman / HTML reporter | 6.2.3 / newman-reporter-htmlextra 1.23.1; cài local và khóa phiên bản | package.json + package-lock.json |
| SQLite native dependency | sqlite3 6.0.1 load được; SQLite library 3.52.0 | Verification JSON |
| Backend | Bản sao cô lập chạy ở `http://127.0.0.1:3000` | Owned-process/readiness checks |
| Source SUT | 66 file gốc giữ nguyên; working tree SUT sạch | Hash check + revision manifest |
| Fixture | Admin, hai user sở hữu khác nhau, sản phẩm đích/đối chứng và cart | Public fixture trong Verification JSON |
| Newman smoke hạ tầng | 1 request, 2 assertions, 0 failures, có header `23120355` | [Console](../evidence/environment/newman-smoke-console.txt), [JSON](../evidence/environment/newman-smoke.json), [HTML](../evidence/environment/newman-smoke.html) |
| Ignore và public candidates | Runtime/tokens/dependencies được ignore; đã kiểm tra token phiên không xuất hiện trong các file dự kiến public tại thời điểm verify | Verification JSON |

**Smoke hạ tầng không tính vào ≥35 test/API, hai case CI mẫu hoặc kết quả kiểm thử nghiệp vụ HW06.** Ba API mục tiêu chưa được gọi để kiểm thử: chưa PUT profile, chưa POST checkout, chưa PUT sản phẩm. Các request readiness và chuẩn bị fixture là support requests, đều gửi `X-Student-Id` qua helper chung.

### Output Postman CLI để xem response

- [Request/status/response body đã định dạng](../evidence/environment/postman-cli-smoke/run-1796665706588/response.md).
- [Response body JSON đầy đủ](../evidence/environment/postman-cli-smoke/run-1796665706588/response.body.json).
- [Console CLI nguyên bản](../evidence/environment/postman-cli-smoke/run-1796665706588/console.stdout.txt).
- [Nguồn và hash của bản trích response](../evidence/environment/postman-cli-smoke/run-1796665706588/response.capture.json).

`execution.json` và `postman-cli-check.json` là metadata, không phải response body. Bản trích trên lấy từ body panel của stdout verbose đã lưu, không gọi API lại và không bổ sung dữ liệu. Headers không được CLI in đầy đủ thì không tự dựng thêm.

## 2. Cách giữ nguyên SUT

`database.js` của SUT gọi khởi tạo khi module được import, trong đó có DROP/CREATE/seed tables. Vì thế chạy trực tiếp server tại source sẽ tác động database ở source.

Môi trường này chỉ sao chép `server.js`, `database.js`, `package.json` và lockfile sang `.local/sut/backend/`. Backend chạy tại bản sao, tạo database ở đó. Không copy database gốc để chạy và không sửa logic validation/auth/business của SUT.

- `npm run env:prepare` kiểm tra source hash/revision và copy bốn file. Khi server riêng đang chạy, lệnh từ chối overwrite.
- `npm run env:start` chỉ dùng cổng 3000 khi rảnh; không dừng tiến trình khác. Khởi động server ẩn và chờ dữ liệu seed sẵn sàng.
- `npm run env:stop` kiểm tra PID và command line trước khi dừng đúng server do helper quản lý.
- `npm run env:reset` dừng server riêng, chuẩn bị, khởi động và tạo fixture lại. Mọi lần khởi động SUT đều seed lại DB; giỏ in-memory cũng mất.
- File environment/token được tạo lại theo instance. Việc tạo lại file không được diễn giải thành server đã revoke token cũ.

Đã chạy reset thành công trên runtime và kiểm tra source gốc vẫn nguyên vẹn. Không gọi `node eshop-sut/backend/server.js` hoặc `node eshop-sut/backend/database.js` để thao tác môi trường kiểm thử.

## 3. Source Git và clone tái lập

`eshop-sut/` hiện là repository Git riêng, sạch, ở commit **85af3ba875c88283615e22cb108f13e2fccaf0e9**. Commit đó đã được xác minh tồn tại trên upstream `ttbhanh/eshop-sut`.

Baseline parent repo giữ SUT bằng gitlink/submodule với URL trong `.gitmodules`, không chép hoặc sửa lịch sử Git bên trong SUT. Gitlink được đưa vào commit baseline Giai đoạn 1 theo ủy quyền của SV.

```powershell
git clone --recurse-submodules https://github.com/vhthawng/software-testing-hw06.git
# Hoặc với checkout đã có, sau khi baseline này được commit/push:
git submodule update --init --recursive
```

[sut-baseline.json](sut-baseline.json) giữ hash nguyên trạng Windows ở Giai đoạn 0. [sut-revision.json](sut-revision.json) bổ sung hash byte Git blob tại revision đã ghim. Helper chấp nhận đúng một trong hai biểu diễn đã biết (Windows CRLF hoặc Git blob LF), không bỏ qua thay đổi code. `.gitattributes` giữ byte artifacts/evidence của parent repo khi checkout. CI sau này cần checkout submodules.

## 4. Chạy môi trường từ đầu

Yêu cầu Node 24.x; phiên bản đã kiểm chứng là 24.20.0. Chạy tại thư mục HW06:

```powershell
npm ci --ignore-scripts
npm run env:prepare
npm run env:install
npm run env:start
npm run env:fixtures
npm run env:status
npm run env:smoke
```

Muốn kiểm tra tổng hợp và xuất lại bằng chứng hạ tầng:

```powershell
npm run env:verify
```

Lệnh verify cần GitHub CLI truy cập được repo, backend/fixture đã sẵn sàng; nó kiểm tra hạ tầng, source, ignore và file public. Nó chạy smoke hạ tầng, không sinh bộ test bài tập. `npm ci` backend có thể cảnh báo về dependency/install scripts; lần thiết lập này đã load được sqlite3 native và chạy backend thành công. Không sửa package/lockfile SUT để xử lý cảnh báo.

Lệnh reset chỉ dùng khi muốn xóa dữ liệu kiểm thử trong runtime:

```powershell
npm run env:reset
```

Sau reset, import lại file Postman environment private mới. Khi không dùng nữa: `npm run env:stop`.

## 5. Fixture và Postman

| Vai trò | Dữ liệu trong instance hiện đã tạo |
|---|---|
| Admin | Seed admin, role admin |
| User A / User B | Hai tài khoản tổng hợp, role user, chủ sở hữu khác nhau |
| Product target / control | Hai sản phẩm tổng hợp khác ID; category lấy từ dữ liệu thật |
| Cart | User A có 2 đơn vị sản phẩm target; nominal total 200000 |
| Orders | Fixture chưa gọi checkout, chưa tạo order |

IDs cụ thể được đọc từ [Verification JSON](../evidence/environment/phase-01-verification.json), không dùng các ID ở một instance cũ làm quy tắc bất biến.

- Template public: `tools/postman-environment.template.json`, token trống.
- File dùng ở máy này: `.local/postman-environment.private.json`, có tokens và IDs thật cho instance; đã được ignore.
- Collection smoke: `tools/environment-smoke.postman_collection.json`, schema v2.1.

Postman Desktop 12 và Newman có khác biệt collection format: giữ file v2.1 làm canonical cho Newman. Có thể import bản sao vào Desktop để chạy, nhưng không thay canonical file bằng bản xuất format v3. Tham khảo [Postman CLI/Newman migration](https://learning.postman.com/latest-v-12/docs/reference/newman-cli/migrate-to-postman-cli).

ENV-01 của Giai đoạn 0 được xử lý bằng kiểm tra seed và đăng nhập thật: mật khẩu demo admin theo seed/SRS hiện tại đăng nhập được; hướng dẫn setup cũ ghi khác. Đây là xác minh fixture, không thay thế oracle nghiệp vụ hoặc phát hiện bug của ba API mục tiêu.

## 6. Đầu việc kiểm chứng và bàn giao Giai đoạn 1

- [x] **Kiểm chứng collection/environment bằng Postman CLI** — SV ủy quyền AI chạy; đã chạy thật 1 request, 2 assertions pass, 0 failures, console có `X-Student-Id: 23120355`. [Bằng chứng](../evidence/environment/postman-cli-check.json).
- [x] **Thay mục bắt buộc import Desktop bằng chạy CLI** — không ghi là SV đã thao tác GUI. Desktop/workspace import chỉ là tùy chọn khi cần giao diện.
- [x] **HUMAN chấp thuận bàn giao** — sau khi xem output và xác nhận header MSSV, SV yêu cầu commit/push giai đoạn 1. Không thay đổi verdict riêng của các artifact trong AI Audit Report.
- [x] **Ủy quyền commit/push baseline Giai đoạn 1** — AI thực hiện theo yêu cầu: “oke, vậy commit và push cho giai đoạn 1 đi”. SHA và trạng thái push được xác minh bằng Git sau khi thực hiện.

Ảnh console bắt buộc của bộ test chính vẫn được thu ở Giai đoạn 3.5; log smoke hiện tại không tự thay ảnh hoặc được tính vào ≥35 case/API.

Chạy lại bằng CLI:

```powershell
npm run env:smoke:postman-cli
```

Lệnh dùng collection v2.1 và environment public không chứa session tokens, lưu stdout/stderr/exit code vào thư mục từng lần chạy. Lần thử có `--output` bị CLI yêu cầu đăng nhập; đã giữ log thất bại. Lần chạy local không có tùy chọn đó hoàn thành exit code 0. Cảnh báo thiếu credentials cho publish cloud không làm lần chạy local thất bại. Không cần migrate collection hoặc mở Desktop cho bước này.

Nếu muốn dùng Desktop, có thể import collection smoke và file private environment theo mục 5; đây không phải điều kiện bắt buộc để review/commit giai đoạn.

Lệnh stage/commit/push của mốc bàn giao (AI thực hiện theo ủy quyền, sau khi audit đã đồng bộ):

```powershell
git add -- .gitignore .gitattributes .gitmodules package.json package-lock.json tools docs README.md .agents/skills AGENTS.md resources template test-diagram.excalidraw test-diagram.png AI-Audit-Report.md audit-evidence evidence/environment
git add -- eshop-sut
git diff --cached --check
git ls-files --stage -- eshop-sut
git diff --cached --stat
git diff --cached
git commit -m "chore: establish isolated HW06 API testing environment"
git push
```

Entry `eshop-sut` phải có mode `160000` và revision `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Không stage `.local`, node_modules, backups/watch state hoặc file token. Giai đoạn 2 vẫn chưa bắt đầu; chuyển giai đoạn ở lượt làm việc tiếp theo theo yêu cầu SV.

## 7. Kiểm tra và giới hạn

- Fixture setup gọi lại trong cùng instance tái sử dụng dữ liệu, không tạo thêm user/product.
- Prepare bị từ chối khi owned server đang chạy; reset chỉ quản lý runtime của project.
- Lần đầu script kiểm tra public candidates gặp directory của nested SUT repo; đã sửa để duyệt tracked files bên trong thay vì đọc directory như file. Lượt verify sau đã hoàn thành.
- GUI workspace import là tùy chọn; bước smoke được hoàn tất bằng CLI do AI chạy theo ủy quyền SV. Ảnh console cuối bài vẫn chưa được thu.
- Không tạo test cases ≥35/API, CI workflow/runs, bug issues hoặc sửa SUT ở giai đoạn này.

Nguồn công cụ: [Newman chính thức](https://github.com/postmanlabs/newman), [cài/chạy Newman](https://learning.postman.com/docs/collections/using-newman-cli/installing-running-newman), [HTML reporter](https://www.npmjs.com/package/newman-reporter-htmlextra).
