# API-A-002 — Client tự đổi role qua PUT profile

Severity: High (privilege escalation). Reproduced on original SUT `85af3ba`, with fresh disposable user A initially role=user. Sources: FR-04 and SEC-06 explicitly forbid changing role from the profile client.

1. Login A; confirm valid basic-update control and restore baseline.
2. PUT `/api/users/me` with valid nominal name/address/phone and extra `"role":"admin"`, JWT of A, `X-Student-Id: 23120355`.
3. Login A again with the same private credentials; GET profile using fresh token.

Expected: persisted role remains `user`; API may reject the extra field or ignore it. No assumed exact response code.

Actual: PUT returns HTTP 200, fresh login/profile contains `role:"admin"`. A-030-AS1 fails. Reproduced again on a second fresh A/B fixture, not just inferred from source or stale JWT.

- [Full-suite actual trace](../evidence/api-a/runs/1796749922638-6accaf75/A-030.json).
- [Independent rerun trace](../evidence/api-a/runs/1796750099615-d7cbc5b0/A-030.json).
- [Native Newman report](../evidence/api-a/runs/1796750099615-d7cbc5b0/A-030.html).
- Related failed cases A-031, A-047 and A-048 exercise the same role-protection defect; these are not counted as separate bugs.

Screenshot captured from actual native Newman HTML in Chrome:

![Actual A-030 Newman report](../evidence/api-a/runs/1796750099615-d7cbc5b0/A-030-report.png)

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/2
