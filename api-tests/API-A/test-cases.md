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

