# Postman CLI smoke — cập nhật theo ủy quyền của sinh viên

Chỉ đóng mục kiểm chứng collection/environment, không tự nhận HUMAN đã chạy Desktop hoặc đã review toàn bộ Giai đoạn 1. Các snapshots Giai đoạn 1 trước vẫn giữ nguyên.

## tools/run-postman-cli-smoke.mjs

````text
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'evidence/environment/postman-cli-smoke', 'run-' + Date.now());
await fs.mkdir(output, { recursive: true });
const args = ['collection', 'run', 'tools/environment-smoke.postman_collection.json', '-e', 'tools/postman-environment.template.json', '--no-report-events', '--timeout-request', '10000', '--verbose'];
const startedAt = new Date().toISOString();
const result = spawnSync('postman', args, { cwd: root, encoding: 'utf8', windowsHide: true, timeout: 120000 });
await fs.writeFile(path.join(output, 'console.stdout.txt'), result.stdout || '');
await fs.writeFile(path.join(output, 'console.stderr.txt'), result.stderr || '');
const inputHash = async relative => createHash('sha256').update(await fs.readFile(path.join(root, relative))).digest('hex');
const record = { startedAt, finishedAt: new Date().toISOString(), executor: 'AI delegated by student', command: ['postman', ...args], exitCode: result.status, error: result.error?.message ?? null, collectionSha256: await inputHash('tools/environment-smoke.postman_collection.json'), environmentSha256: await inputHash('tools/postman-environment.template.json'), environmentContainsSessionTokens: false, replaces: 'Mandatory Postman Desktop workspace-import check', formalHw06TestCasesCounted: 0, studentPerformedDesktopActions: false };
await fs.writeFile(path.join(output, 'execution.json'), JSON.stringify(record, null, 2) + '\n');
if (result.status === 0) await fs.writeFile(path.join(root, 'evidence/environment/postman-cli-smoke/latest-execution.json'), JSON.stringify({ ...record, evidenceDirectory: path.relative(root, output).replaceAll('\\', '/') }, null, 2) + '\n');
process.stdout.write(result.stdout || '');
process.stderr.write(result.stderr || '');
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;

````

## package.json

````text
{
  "name": "hw06-api-testing",
  "version": "1.0.0",
  "private": true,
  "description": "HW06 test tooling; the supplied EShop SUT remains unchanged",
  "engines": { "node": ">=24 <25" },
  "scripts": {
    "env:prepare": "node tools/api-environment.mjs prepare",
    "env:install": "npm ci --prefix .local/sut/backend",
    "env:start": "node tools/api-environment.mjs start",
    "env:status": "node tools/api-environment.mjs status",
    "env:verify": "node tools/verify-environment.mjs",
    "env:fixtures": "node tools/api-environment.mjs fixtures",
    "env:smoke": "node tools/api-environment.mjs smoke",
    "env:smoke:postman-cli": "node tools/run-postman-cli-smoke.mjs",
    "env:stop": "node tools/api-environment.mjs stop",
    "env:reset": "node tools/api-environment.mjs reset",
    "env:verify-source": "node tools/api-environment.mjs verify-source"
  },
  "devDependencies": {
    "newman": "6.2.3",
    "newman-reporter-htmlextra": "1.23.1"
  }
}

````

## evidence/environment/postman-cli-check.json

````text
{
  "status": "PASSED",
  "executor": "AI delegated by student",
  "authorization_source": {
    "message_id": "M001535",
    "source_ordinal": 1535,
    "turn_id": "01a2519d-3efd-79f1-af70-129d501ca422",
    "timestamp_utc": "2026-12-07T17:46:29.717Z",
    "timestamp_local": "2026-12-08T00:46:29.717000+07:00",
    "role": "user",
    "phase": null,
    "kind": "chat",
    "content": [
      {
        "type": "input_text",
        "text": "Vậy bạn hãy chạy phần đó bằng postman-cli và tick đầu việc của human \n",
        "sha256_utf8": "1a4229420f81e54138ecd020cac286f976024cc38f3b01844611a13b3b1a10e3"
      }
    ]
  },
  "startedAt": "2026-12-07T17:48:26.593Z",
  "finishedAt": "2026-12-07T17:48:34.518Z",
  "exitCode": 0,
  "requests": 1,
  "assertions": 2,
  "failures": 0,
  "studentHeader": "23120355",
  "evidenceDirectory": "evidence/environment/postman-cli-smoke/run-1796665706588",
  "nativeReportOptionUsed": false,
  "cloudPublishingRequired": false,
  "desktopImportPerformed": false,
  "desktopImportRequired": false,
  "requiredFinalScreenshotCompleted": false,
  "formalHw06CasesCounted": 0
}

````

## evidence/environment/postman-cli-smoke/latest-execution.json

````text
{
  "startedAt": "2026-12-07T17:48:26.593Z",
  "finishedAt": "2026-12-07T17:48:34.518Z",
  "executor": "AI delegated by student",
  "command": [
    "postman",
    "collection",
    "run",
    "tools/environment-smoke.postman_collection.json",
    "-e",
    "tools/postman-environment.template.json",
    "--no-report-events",
    "--timeout-request",
    "10000",
    "--verbose"
  ],
  "exitCode": 0,
  "error": null,
  "collectionSha256": "951e1417e7986ea3c7efa244a0e2122f4988bfdae2aef14cf9ffefbb63fe480c",
  "environmentSha256": "62950030b23414b554214ec28c8b48ab52e3b0f029b476473e3f53189de130c8",
  "environmentContainsSessionTokens": false,
  "replaces": "Mandatory Postman Desktop workspace-import check",
  "formalHw06TestCasesCounted": 0,
  "studentPerformedDesktopActions": false,
  "evidenceDirectory": "evidence/environment/postman-cli-smoke/run-1796665706588"
}

````

## evidence/environment/postman-cli-smoke/run-1796665706588/console.stdout.txt

````text
No authorization data found. Please use the `postman login` command.
Refer:https://learning.postman.com/docs/postman-cli/postman-cli-options/#postman-login

Running your collection...
postman

HW06 infrastructure smoke — not the assignment test suite

Root INFRA-01: backend GET products handshake

  -
  | 'INFRA X-Student-Id:', '23120355'
  -
  GET http://127.0.0.1:3000/api/products  
  200 OK * 33 ms time * 262 B^ 1.44 KBv size * 8^ 8v headers * 0 cookies
  - v application/json * text * json * utf8 * 1.18 KB
  | [{"id":1,"name":"iPhone 15 Pro Max","price":30000000,"
  | description":"Điện thoại cao cấp của Apple","imageUrl"
  | :"https://placehold.co/300x300/png?text=iPhone+15","ca
  | tegory_id":1},{"id":2,"name":"Samsung Galaxy S24 Ultra
  | ","price":28000000,"description":"Màn hình hiển thị xu
  | ất sắc, camera siêu zoom","imageUrl":"https://placehol
  | d.co/300x300/png?text=Samsung+S24","category_id":1},{"
  | id":3,"name":"MacBook Pro M3","price":45000000,"descri
  | ption":"Laptop chuyên nghiệp mạnh mẽ","imageUrl":"http
  | s://placehold.co/300x300/png?text=Macbook+Pro","catego
  | ry_id":2},{"id":4,"name":"Tai nghe AirPods Pro 2","pri
  | ce":6000000,"description":"Chống ồn chủ động xuất sắc"
  | ,"imageUrl":"https://placehold.co/300x300/png?text=Air
  | Pods+Pro","category_id":3},{"id":5,"name":"Bàn phím cơ
  |  Keychron Q1","price":4000000,"description":"Gõ cực sư
  | ớng, thiết kế kim loại","imageUrl":"https://placehold.
  | co/300x300/png?text=Keychron+Q1","category_id":3},{"id
  | ":6,"name":"HW06 C15 target","price":100000,"descripti
  | on":"Isolated HW06 fixture","imageUrl":"","category_id
  | ":1},{"id":7,"name":"HW06 C15 control","price":100000,
  | "description":"Isolated HW06 fixture","imageUrl":"","c
  | ategory_id":1}]
  -
  prepare   wait    dns-lookup   tcp-handshake   transfer-start   download   process   total 
  7 ms      10 ms   (cache)      3 ms            13 ms            4 ms       1 ms      40 ms 

  Pass  Infrastructure endpoint responds
  Pass  JSON transport is readable

-----------------------------------------------------------------------
|                         |            executed |              failed |
--------------------------+---------------------+----------------------
|              iterations |                   1 |                   0 |
--------------------------+---------------------+----------------------
|                requests |                   1 |                   0 |
--------------------------+---------------------+----------------------
|            test-scripts |                   1 |                   0 |
--------------------------+---------------------+----------------------
|      prerequest-scripts |                   1 |                   0 |
--------------------------+---------------------+----------------------
|              assertions |                   2 |                   0 |
-----------------------------------------------------------------------
| total run duration: 166 ms                                          |
-----------------------------------------------------------------------
| total data received: 1.18 KB (approx)                               |
-----------------------------------------------------------------------
| average response time: 33 ms [min: 33 ms, max: 33 ms, s.d.: 0 us]   |
-----------------------------------------------------------------------
| average first byte time: 13 ms [min: 13 ms, max: 13 ms, s.d.: 0 us] |
-----------------------------------------------------------------------
Postman credentials are required for publishing run details to Postman cloud.
Please specify it by using the `postman login` command

A new version of Postman CLI is available (v1.97.3). Refer https://go.pstmn.io/cli-release-notes for changelogs.
To update your Postman CLI, run:

postman update


````

## evidence/environment/postman-cli-smoke/run-1796665706588/console.stderr.txt

````text

````

## evidence/environment/postman-cli-smoke/run-1796665706588/execution.json

````text
{
  "startedAt": "2026-12-07T17:48:26.593Z",
  "finishedAt": "2026-12-07T17:48:34.518Z",
  "executor": "AI delegated by student",
  "command": [
    "postman",
    "collection",
    "run",
    "tools/environment-smoke.postman_collection.json",
    "-e",
    "tools/postman-environment.template.json",
    "--no-report-events",
    "--timeout-request",
    "10000",
    "--verbose"
  ],
  "exitCode": 0,
  "error": null,
  "collectionSha256": "951e1417e7986ea3c7efa244a0e2122f4988bfdae2aef14cf9ffefbb63fe480c",
  "environmentSha256": "62950030b23414b554214ec28c8b48ab52e3b0f029b476473e3f53189de130c8",
  "environmentContainsSessionTokens": false,
  "replaces": "Mandatory Postman Desktop workspace-import check",
  "formalHw06TestCasesCounted": 0,
  "studentPerformedDesktopActions": false
}

````

## docs/progress.json

````text
{
  "current_phase": "1",
  "phase_status": "READY_FOR_HUMAN_REVIEW",
  "student": {
    "name": "Võ Hữu Thắng",
    "student_id": "23120355",
    "class_or_cohort": null,
    "deadline_moodle": null,
    "deferred_by_student": [
      "class_or_cohort",
      "deadline_moodle"
    ]
  },
  "api_selection": {
    "status": "CONFIRMED",
    "feature_selection_source": "HW02 report: scope statement only",
    "old_cases_or_decisions_imported": false,
    "nonduplicate_group_confirmed": true,
    "apis": [
      {
        "id": "API-A",
        "pool": "A",
        "feature": "FR-04 Profile",
        "method": "PUT",
        "path": "/api/users/me"
      },
      {
        "id": "API-B",
        "pool": "B",
        "feature": "FR-08 Checkout",
        "method": "POST",
        "path": "/api/checkout"
      },
      {
        "id": "API-C",
        "pool": "C",
        "feature": "FR-15 Product update",
        "method": "PUT",
        "path": "/api/products/:id"
      }
    ]
  },
  "decisions": {
    "sut_modification_allowed": false,
    "commit_and_push_owner": "HUMAN",
    "video_demo_selected": true,
    "ci_strategy": "two verified passing cases -> add one verified bug case -> expand to full suite",
    "ci_scope_disclosure_required": true
  },
  "human_actions_pending": [
    "Review phase-01 environment and baseline",
    "Commit/push phase-01 baseline after review"
  ],
  "plan_source": {
    "source_ordinal": 905,
    "timestamp_utc": "2026-12-07T11:35:56.826Z",
    "sha256_utf8": "4c6d6d157e069e9c1126ef28f53ca7a019465f7e68c552d3078c88c43bbbc7a3"
  },
  "baseline": {
    "git_head": "70b2f6188bf7649ba368aabfe411bb4f8a96b2c3",
    "sut_file_count": 66,
    "manifest": "docs/sut-baseline.json"
  },
  "execution": {
    "api_calls_made": true,
    "dependencies_installed": true,
    "sut_seeded_or_reset": true,
    "test_cases_generated": 0,
    "test_cases_executed": 0,
    "ci_runs": 0,
    "original_sut_seeded_or_reset": false,
    "runtime_only": true
  },
  "phases": {
    "0": "COMMITTED_ON_ORIGIN",
    "1": "READY_FOR_HUMAN_REVIEW",
    "2": "NOT_STARTED",
    "3": "NOT_STARTED",
    "4": "NOT_STARTED",
    "5": "NOT_STARTED",
    "final_submission": "NOT_STARTED"
  },
  "course_reading": {
    "confirmed_by_student": true,
    "source_message_id": "M001100",
    "timestamp_utc": "2026-12-07T11:55:50.920Z"
  },
  "phase_00_review": {
    "approved": true,
    "source_message_id": "M001158",
    "timestamp_utc": "2026-12-07T12:02:18.065Z",
    "evidence": "docs/phase-00-review.json"
  },
  "phase_00_commit_authorization": {
    "executor": "AI",
    "delegated_by": "HUMAN",
    "scope": "Phase 0 documents only",
    "sha_source": "Git history; hash not embedded into the commit itself",
    "push": false
  },
  "phase_00_commit": {
    "sha": "729f896f7c8e43a1bb69b17db1c003e00aad330a",
    "present_on_origin": true,
    "evidence": "evidence/environment/phase-01-command-results.json"
  },
  "infrastructure_smoke": {
    "requests": 1,
    "assertions": 2,
    "failures": 0,
    "formal_test_cases_counted": 0,
    "evidence": "evidence/environment/smoke-summary.json"
  },
  "environment": {
    "base_url": "http://127.0.0.1:3000",
    "source_revision": "85af3ba875c88283615e22cb108f13e2fccaf0e9",
    "verification": "evidence/environment/phase-01-verification.json",
    "private_environment": ".local/postman-environment.private.json",
    "postman_workspace_import": "OPTIONAL_NOT_REQUIRED_REPLACED_BY_CLI",
    "postman_cli_smoke": "PASSED_BY_AI_DELEGATION",
    "postman_cli_evidence": "evidence/environment/postman-cli-check.json"
  },
  "delegated_actions_completed": [
    {
      "task": "Verify phase-1 infrastructure collection/environment",
      "executor": "AI",
      "authorized_by_student": true,
      "method": "Postman CLI",
      "status": "PASSED",
      "evidence": "evidence/environment/postman-cli-check.json"
    }
  ]
}

````

## docs/phase-01-environment.md

````text
# Giai đoạn 1 — Baseline và môi trường kiểm thử

Ngày thiết lập: 07/12/2026, Asia/Bangkok. Cập nhật kiểm chứng Postman CLI: 08/12/2026. Trạng thái: **READY_FOR_HUMAN_REVIEW**. Giai đoạn 2 và bộ test của ba API chưa bắt đầu.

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

Baseline parent repo sẽ giữ SUT bằng gitlink/submodule với URL trong `.gitmodules`, không chép hoặc sửa lịch sử Git bên trong SUT. Chỉ khi SV commit baseline Giai đoạn 1 thì gitlink mới được đưa vào lịch sử parent repo.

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
- [ ] **HUMAN review** hướng dẫn, fixture và kết quả Giai đoạn 1; phản hồi nếu cần sửa.
- [ ] **Commit/push baseline Giai đoạn 1** sau review; lượt này chưa giao commit/push.

Ảnh console bắt buộc của bộ test chính vẫn được thu ở Giai đoạn 3.5; log smoke hiện tại không tự thay ảnh hoặc được tính vào ≥35 case/API.

Chạy lại bằng CLI:

```powershell
npm run env:smoke:postman-cli
```

Lệnh dùng collection v2.1 và environment public không chứa session tokens, lưu stdout/stderr/exit code vào thư mục từng lần chạy. Lần thử có `--output` bị CLI yêu cầu đăng nhập; đã giữ log thất bại. Lần chạy local không có tùy chọn đó hoàn thành exit code 0. Cảnh báo thiếu credentials cho publish cloud không làm lần chạy local thất bại. Không cần migrate collection hoặc mở Desktop cho bước này.

Nếu muốn dùng Desktop, có thể import collection smoke và file private environment theo mục 5; đây không phải điều kiện bắt buộc để review/commit giai đoạn.

Lệnh stage gợi ý (chạy sau khi audit cuối lượt đã đồng bộ):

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

Entry `eshop-sut` phải có mode `160000` và revision `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Không stage `.local`, node_modules, backups/watch state hoặc file token. Sau review/commit/push mới chuyển Giai đoạn 2; chưa chạy hết bài.

## 7. Kiểm tra và giới hạn

- Fixture setup gọi lại trong cùng instance tái sử dụng dữ liệu, không tạo thêm user/product.
- Prepare bị từ chối khi owned server đang chạy; reset chỉ quản lý runtime của project.
- Lần đầu script kiểm tra public candidates gặp directory của nested SUT repo; đã sửa để duyệt tracked files bên trong thay vì đọc directory như file. Lượt verify sau đã hoàn thành.
- GUI workspace import là tùy chọn; bước smoke được hoàn tất bằng CLI do AI chạy theo ủy quyền SV. Ảnh console cuối bài vẫn chưa được thu.
- Không tạo test cases ≥35/API, CI workflow/runs, bug issues hoặc sửa SUT ở giai đoạn này.

Nguồn công cụ: [Newman chính thức](https://github.com/postmanlabs/newman), [cài/chạy Newman](https://learning.postman.com/docs/collections/using-newman-cli/installing-running-newman), [HTML reporter](https://www.npmjs.com/package/newman-reporter-htmlextra).

````

## README.md

````text
# HW06 — API Testing

Sinh viên: **Võ Hữu Thắng — 23120355**. Lớp/khóa và deadline: sinh viên sẽ bổ sung sau.

## Trạng thái thực hiện

**Giai đoạn 1 — môi trường đã kiểm tra, chờ sinh viên review và commit baseline; smoke đã kiểm chứng bằng Postman CLI.** Commit Giai đoạn 0 `729f896` đã có trên origin/main. Chưa sinh/chạy bộ test nghiệp vụ HW06.

| Pool | Tính năng | API mục tiêu |
|---|---|---|
| A | FR-04 Profile | `PUT /api/users/me` |
| B | FR-08 Checkout | `POST /api/checkout` |
| C | FR-15 Cập nhật sản phẩm | `PUT /api/products/:id` |

Sinh viên đã xác nhận bộ ba không trùng nhóm. Báo cáo HW02 chỉ được dùng để xác định tính năng/pool; HW06 thiết kế test mới từ SRS và API contract hiện tại.

## Tài liệu điều hướng

- [Plan đã chốt](docs/HW06-PLAN.md).
- [Phạm vi và bàn giao Giai đoạn 0](docs/phase-00-scope.md).
- [Checklist yêu cầu và bằng chứng](docs/requirements-checklist.md).
- [Môi trường, lệnh chạy và bàn giao Giai đoạn 1](docs/phase-01-environment.md).
- [Postman CLI smoke đã chạy](evidence/environment/postman-cli-check.json); Desktop import là tùy chọn.
- [HTML smoke hạ tầng](evidence/environment/newman-smoke.html), [console](evidence/environment/newman-smoke-console.txt) và [verification](evidence/environment/phase-01-verification.json).
- [Tiến độ có cấu trúc](docs/progress.json) và [baseline nguồn SUT](docs/sut-baseline.json).
- [AI Audit Report](AI-Audit-Report.md) và [nhật ký liên tục](audit-evidence/live-conversation.md).
- [Đề bài](2026.HW06.API%20Testing_En.pdf).

## Quy trình

Mỗi chặng: HUMAN đưa yêu cầu → AI thực hiện → HUMAN review/quyết định → AI sửa theo phản hồi → HUMAN commit/push → chuyển chặng. Generation, human audit, human extension và execution của mỗi API có mốc commit riêng.

Giữ nguyên SUT. CI tăng dần: commit đầu có hai case thật đang pass; commit sau thêm một case tái hiện bug thật để có đúng một case fail; sau đó tiếp tục full suite và ghi toàn bộ kết quả. Báo cáo ghi đúng số case của từng run.

## Test summary — chưa có kết quả thực thi

| Chỉ số | Hiện tại |
|---|---|
| API mục tiêu đã chọn | 3 |
| Test case AI đã sinh cho HW06 | 0 |
| Test case HUMAN tự bổ sung cho HW06 | 0 |
| Test case HW06 đã thực thi | 0 |
| Pass / Fail từ thực thi HW06 | 0 / 0 |
| Bug HW06 đã tái hiện/xác nhận | 0 |
| Newman của bộ test nghiệp vụ / CI runs HW06 | Chưa chạy |
| Newman smoke hạ tầng riêng | 1 request, 2 assertions, 0 failures; không tính vào số case bài tập |

Các số 0 chỉ phản ánh chưa thực hiện, không phải hệ thống không có lỗi hoặc bài đã đạt yêu cầu. Các unit tests của audit logger không tính là test API HW06.

## Tự đánh giá — HUMAN điền cuối bài

| Tiêu chí | Điểm tối đa | Điểm SV tự chấm |
|---|---|---|
| API-A: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| API-B: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| API-C: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| AI-driven API test generator | 10 | Chưa chấm |
| Tổng | 100 | Chưa chấm |

Link repository theo cấu hình origin: [vhthawng/software-testing-hw06](https://github.com/vhthawng/software-testing-hw06). Đã xác minh PUBLIC và truy cập được bằng GitHub CLI trong Giai đoạn 1.

````
