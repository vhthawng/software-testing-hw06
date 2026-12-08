# Unified Coverage Matrix — API-C (`PUT /api/products/:id`) — Sau Human Audit & Extension

*Designed coverage (chưa thực thi API: `executed = 0`, `verified = 0`).*

1. **Đánh giá lại tập AI ban đầu (44 case trước human audit/extension):** sau khi bổ sung 6 nghĩa vụ khả thi còn thiếu theo phản hồi SV (`dom:cat_negative`, `dom:cat_non_numeric`, `dom:empty_body_all_missing`, `st:cat_deleted_update`, `sec:user_role_body_tamper`, `dom:single_field_price_update`), tập AI ban đầu thực tế chỉ phủ **33/39** (84.62%) nghĩa vụ khả thi (không phải 100%).
2. **Sau khi áp dụng sửa kỹ thuật + tích hợp 6 case HUMAN (`C-045`–`C-050`):** tổng **51 case duy nhất** (45 AI gồm bản tách `C-024B` + 6 HUMAN; `READY`: 35, `NEEDS_CLARIFICATION`: 16, `BLOCKED`: 0); phủ **39/39** nghĩa vụ `FEASIBLE` và giữ mở **11** nghĩa vụ `UNKNOWN`.

## Độ phủ theo Requirement nguyên tử (tính lại)

| Internal ID | External SRS ID | Nghĩa vụ liên kết | Trạng thái thiết kế |
|---|---|---|---|
| `C-AUTH` | FR-12 | `dom:nominal_update`, `dt:r1_admin_valid`, `dt:red_unauth`, `sec:jwt_missing`, `sec:jwt_malformed`, `sec:jwt_bad_sig`, `sec:jwt_tampered_role`, `sec:jwt_expired_admin`, `rs:error_contract_gap` | **PARTIAL** |
| `C-ADMIN-ROLE` | FR-12 | `dom:nominal_update`, `dt:r1_admin_valid`, `dt:red_non_admin`, `sec:jwt_tampered_role`, `sec:user_role_denied`, `sec:user_role_body_tamper` | **FULL** |
| `C-NAME` | FR-15 | `dom:nominal_update`, `dom:name_len_1_on`, `dom:name_len_0_off`, `dom:name_len_255_on`, `dom:name_len_256_off`, `dom:name_missing`, `dom:name_null`, `dt:r2_admin_invalid_input`, `st:seq_valid_updates`, `dom:empty_body_all_missing` | **FULL** |
| `C-PRICE` | FR-15 | `dom:nominal_update`, `dom:price_0_on_open`, `dom:price_1_off_pos`, `dom:price_neg1_off`, `dom:price_neg_deep`, `dom:price_missing`, `dom:price_null`, `dom:price_non_numeric`, `dt:r2_admin_invalid_input`, `st:seq_valid_updates`, `st:seq_invalid_recovery`, `dom:empty_body_all_missing`, `dom:single_field_price_update` | **FULL** |
| `C-CATEGORY` | FR-15 | `dom:nominal_update`, `dom:cat_nonexistent`, `dom:cat_zero_neg`, `dom:cat_missing`, `dom:cat_null`, `dt:r2_admin_invalid_input`, `st:seq_valid_updates`, `dom:cat_negative`, `dom:cat_non_numeric`, `dom:empty_body_all_missing`, `st:cat_deleted_update` | **FULL** |
| `C-ISOLATION` | FR-15 | `dom:nominal_update`, `dom:name_len_1_on`, `dom:name_len_255_on`, `dom:price_1_off_pos`, `dom:path_id_gap`, `dt:r1_admin_valid`, `sec:body_id_override`, `sec:sql_behavioral`, `st:seq_valid_updates`, `st:seq_invalid_recovery`, `st:seq_idempotent_repeat`, `st:update_after_delete`, `dom:single_field_price_update` | **PARTIAL** |
| `C-SEC-SQL` | SEC-05 | `sec:sql_behavioral`, `sec:sql_parameterized_proof` | **PARTIAL** |
| `C-SEC-XSS-BOUNDARY` | SEC-04 | `sec:xss_api_boundary` | **UNCOVERED** |

## Chi tiết toàn bộ 50 nghĩa vụ

| Obligation ID | Module | Kind | Feasibility | Test Case IDs | Designed Status |
|---|---|---|---|---|---|
| `dom:nominal_update` | domain | class | FEASIBLE | C-001 | DESIGNED |
| `dom:name_len_1_on` | domain | boundary_point | FEASIBLE | C-002 | DESIGNED |
| `dom:name_len_0_off` | domain | boundary_point | FEASIBLE | C-005 | DESIGNED |
| `dom:name_len_255_on` | domain | boundary_point | FEASIBLE | C-003 | DESIGNED |
| `dom:name_len_256_off` | domain | boundary_point | FEASIBLE | C-004 | DESIGNED |
| `dom:name_missing` | domain | class | FEASIBLE | C-007 | DESIGNED |
| `dom:name_null` | domain | class | FEASIBLE | C-008 | DESIGNED |
| `dom:name_gap_probes` | domain | class | UNKNOWN | C-006, C-009, C-010 | CLARIFICATION / PROBE |
| `dom:price_0_on_open` | domain | boundary_point | FEASIBLE | C-011 | DESIGNED |
| `dom:price_1_off_pos` | domain | boundary_point | FEASIBLE | C-014 | DESIGNED |
| `dom:price_neg1_off` | domain | boundary_point | FEASIBLE | C-012 | DESIGNED |
| `dom:price_neg_deep` | domain | class | FEASIBLE | C-013 | DESIGNED |
| `dom:price_missing` | domain | class | FEASIBLE | C-016 | DESIGNED |
| `dom:price_null` | domain | class | FEASIBLE | C-017 | DESIGNED |
| `dom:price_non_numeric` | domain | class | FEASIBLE | C-018 | DESIGNED |
| `dom:price_gap_probes` | domain | class | UNKNOWN | C-015, C-019 | CLARIFICATION / PROBE |
| `dom:cat_nonexistent` | domain | class | FEASIBLE | C-020 | DESIGNED |
| `dom:cat_zero_neg` | domain | class | FEASIBLE | C-021 | DESIGNED |
| `dom:cat_missing` | domain | class | FEASIBLE | C-022 | DESIGNED |
| `dom:cat_null` | domain | class | FEASIBLE | C-023 | DESIGNED |
| `dom:optional_fields_gap` | domain | class | UNKNOWN | C-024, C-025, C-026 | CLARIFICATION / PROBE |
| `dom:path_id_gap` | domain | class | UNKNOWN | C-027, C-028 | CLARIFICATION / PROBE |
| `dt:r1_admin_valid` | decision-table | decision_rule | FEASIBLE | C-001 | DESIGNED |
| `dt:r2_admin_invalid_input` | decision-table | decision_rule | FEASIBLE | C-004 | DESIGNED |
| `dt:red_unauth` | decision-table | decision_rule | FEASIBLE | C-029 | DESIGNED |
| `dt:red_non_admin` | decision-table | decision_rule | FEASIBLE | C-034 | DESIGNED |
| `sec:jwt_missing` | security | security_check | FEASIBLE | C-029 | DESIGNED |
| `sec:jwt_malformed` | security | security_check | FEASIBLE | C-030 | DESIGNED |
| `sec:jwt_bad_sig` | security | security_check | FEASIBLE | C-031 | DESIGNED |
| `sec:jwt_tampered_role` | security | security_check | FEASIBLE | C-032 | DESIGNED |
| `sec:jwt_expired_admin` | security | security_check | FEASIBLE | C-033 | DESIGNED |
| `sec:user_role_denied` | security | security_check | FEASIBLE | C-034 | DESIGNED |
| `sec:body_id_override` | security | security_check | FEASIBLE | C-035 | DESIGNED |
| `sec:sql_behavioral` | security | security_check | FEASIBLE | C-036 | DESIGNED |
| `sec:xss_api_boundary` | security | security_check | UNKNOWN | C-037 | CLARIFICATION / PROBE |
| `st:seq_valid_updates` | state-transition | valid_transition | FEASIBLE | C-038 | DESIGNED |
| `st:seq_invalid_recovery` | state-transition | invalid_attempt | FEASIBLE | C-039 | DESIGNED |
| `st:seq_idempotent_repeat` | state-transition | valid_transition | FEASIBLE | C-040 | DESIGNED |
| `rs:success_contract_gap` | response-schema | response_variant | UNKNOWN | C-042 | CLARIFICATION / PROBE |
| `rs:error_contract_gap` | response-schema | response_variant | UNKNOWN | C-043 | CLARIFICATION / PROBE |
| `rs:get_price_type_consistency` | response-schema | response_variant | UNKNOWN | C-044 | CLARIFICATION / PROBE |
| `sec:sql_parameterized_proof` | security | security_check | UNKNOWN | — | CLARIFICATION / PROBE |
| `st:update_after_delete` | state-transition | invalid_attempt | UNKNOWN | C-041 | CLARIFICATION / PROBE |
| `dom:cat_negative` | domain | class | FEASIBLE | C-045 | DESIGNED |
| `dom:cat_non_numeric` | domain | class | FEASIBLE | C-046 | DESIGNED |
| `dom:empty_body_all_missing` | decision-table | decision_rule | FEASIBLE | C-047 | DESIGNED |
| `st:cat_deleted_update` | state-transition | invalid_attempt | FEASIBLE | C-048 | DESIGNED |
| `sec:user_role_body_tamper` | security | security_check | FEASIBLE | C-049 | DESIGNED |
| `dom:single_field_price_update` | domain | class | FEASIBLE | C-050 | DESIGNED |
| `dom:image_empty_gap` | domain | class | UNKNOWN | C-024B | CLARIFICATION / PROBE |
