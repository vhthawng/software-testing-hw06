# CI/CD report — hai mốc mẫu và mở rộng full regression suite

Repo: [vhthawng/software-testing-hw06](https://github.com/vhthawng/software-testing-hw06). SUT gitlink `85af3ba`, Node 24, fixtures disposable, MSSV `23120355`. [Workflow](../.github/workflows/api-tests.yml) checkout submodules → npm install tooling/backend → start copied SUT → Newman → upload actual reports even when tests fail → stop backend. No SUT fix, no continue-on-error masking.

| Mốc | Commit | Scope | Run thật | Kết quả |
|---|---|---|---|---|
| 1 | `5bedead32e104478631f982330504f952496e28d` | A-003, A-004 | [48114952562](https://github.com/vhthawng/software-testing-hw06/actions/runs/48114952562) | 2 Pass, 0 Fail, pipeline success |
| 2 | `bdae8c782c31528ac669ac0f698dbcf1fd0fb3f8` | Giữ hai case, thêm A-002 | [48115249862](https://github.com/vhthawng/software-testing-hw06/actions/runs/48115249862) | 2 Pass, chỉ A-002 Fail, 0 Blocked, pipeline failure |
| Mở rộng API-A | `485d315fbbdfc508256390185486376503ee9854` | Toàn bộ 48 case API-A (A-001–A-048) | [48117255609](https://github.com/vhthawng/software-testing-hw06/actions/runs/48117255609) | 19 Pass, 14 Fail (2 nhóm bug [#1](https://github.com/vhthawng/software-testing-hw06/issues/1), [#2](https://github.com/vhthawng/software-testing-hw06/issues/2)), 15 Inconclusive, 0 Blocked, pipeline failure |
| **Full suite (3 API)** | `08bd680e0120c9f36317184f70734127f21d1823` | **Toàn bộ 151 case** (API-A 48 + API-B 52 + API-C 51) | [48170414535](https://github.com/vhthawng/software-testing-hw06/actions/runs/48170414535) | **44 Pass, 65 Fail** (15 nhóm bug [#1](https://github.com/vhthawng/software-testing-hw06/issues/1)–[#15](https://github.com/vhthawng/software-testing-hw06/issues/15)), **42 Inconclusive, 0 Blocked**, pipeline failure, upload artifact `newman-full-suite-48170414535` |

Artifacts đã download để đối chiếu counts: [green metadata](../evidence/ci/green-run.json), [red metadata](../evidence/ci/red-run.json), [full-suite CI metadata](../evidence/ci/full-suite-run.json), thư mục `evidence/ci/green` và `evidence/ci/red` chứa HTML/trace/summary thực tế, cùng [local full-suite summary](../evidence/full-suite/latest-run.json). Các run đỏ thất bại ở step test do bug thật của SUT gốc `85af3ba`, không phải lỗi dependency/fixture/startup (0 Blocked).

![GitHub run xanh thật](../evidence/ci/green-run.png)

![GitHub run đỏ thật](../evidence/ci/red-run.png)

A-002 tái hiện [bug phone validation #1](https://github.com/vhthawng/software-testing-hw06/issues/1). Snapshot 2/3 case chỉ là hai mốc CI mẫu, không đại diện toàn bộ 48 case API-A hoặc suite ba API. Sau hai mốc này mới mở rộng CI; khi full suite có bug, giữ FAIL và báo đúng scope.

Action references đã kiểm tra: [checkout](https://github.com/actions/checkout), [setup-node](https://github.com/actions/setup-node), [upload-artifact](https://github.com/actions/upload-artifact). Reports native được redacted credentials trước khi publish; JSON trace là bản xuất từ actual executions, không packet capture nguyên byte.
