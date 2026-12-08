# Unified Coverage Matrix — API-B (`POST /api/checkout`) — Sau Human Audit & Extension

*Lưu ý:* Đây là **designed coverage** (chưa thực thi API: `executed = 0`, `verified = 0`).

## 1. Tính lại độ phủ sau phản hồi của SV

1. **Đánh giá lại tập AI ban đầu (46 case trước human audit/extension):**
   - Sau khi bổ sung các nghĩa vụ bị thiếu theo nhận xét SV (`st:tr_confirmed_canceled_admin`, `st:inv_backward_shipping_pending`, `dom:cart_add_same_item_twice`, `sec:empty_cart_cross_owner_tamper`, `dom:shipping_address_persistence`, `st:concurrent_checkout_risk`), tập AI ban đầu chỉ phủ **42/46** (91.30%) nghĩa vụ `FEASIBLE` (và chưa tính việc thiếu assertions chi tiết trên `B-026`, `B-029`, `B-031`, `B-039`–`B-043`). Con số `42/42 (100%)` ban đầu là đánh giá quá cao do thiếu nghĩa vụ.
2. **Độ phủ sau khi áp dụng sửa lỗi thiết kế + tích hợp 6 case HUMAN (`B-047`–`B-052`):**
   - **Tổng số case duy nhất:** **52** (46 AI + 6 HUMAN; `READY`: 32, `NEEDS_CLARIFICATION`: 20, `BLOCKED`: 0).
   - **Feasible IN_SCOPE obligations có assertion đạt chuẩn:** **46/46** (100.00%) — lưu ý một phần nghĩa vụ thuộc các case AI đang giữ nhãn lịch sử `INCOMPLETE` sau khi AI áp dụng sửa assertions (`B-026`, `B-029`, `B-031`, `B-039`–`B-043`).
   - **Obligations trạng thái `UNKNOWN` (cần làm rõ / probe):** **13** (`dom:total_presence_type_gap`, `dom:address_policy_gap`, `dom:empty_cart_gap`, `dom:cart_price_authority_gap`, `dt:r3_empty_match`, `sec:xss_api_boundary`, `st:cart_replay_empty_gap`, `st:ambig_admin_cancel_shipping`, `rs:success_contract_gap`, `rs:error_contract_gap`, `sec:sql_parameterized_proof`, `dom:shipping_address_persistence`, `st:concurrent_checkout_risk`) — gồm thêm `dom:shipping_address_persistence` (`B-048`, `GAP-B-13`) và `st:concurrent_checkout_risk` (`B-049`, `GAP-B-14`), nên `B-ORDER-INIT` và `B-CART-CLEAR` chuyển trung thực từ `FULL` sang `PARTIAL`!

## 2. Độ phủ theo Requirement nguyên tử (tính lại)

| Internal ID | External SRS ID | Nghĩa vụ liên kết | Trạng thái thiết kế |
|---|---|---|---|
| `B-AUTH` | FR-08 | `dt:r1_valid_match`, `dt:r2_valid_mismatch`, `dt:red_unauth`, `sec:jwt_missing`, `sec:jwt_malformed`, `sec:jwt_bad_sig`, `sec:jwt_tampered_sub`, `sec:jwt_expired` | **FULL** |
| `B-SERVER-TOTAL` | FR-08 | `dom:cart_single_qty1`, `dom:cart_multi_qty`, `dom:cart_multi_items`, `dom:total_on_match`, `dom:total_off_below`, `dom:total_off_above`, `dom:total_zero`, `dom:total_negative`, `dom:total_underpay_inpoint`, `dt:r1_valid_match`, `dt:r2_valid_mismatch`, `dt:r4_empty_mismatch`, `dom:cart_add_same_item_twice`, `sec:empty_cart_cross_owner_tamper` | **FULL** |
| `B-CART-CLEAR` | FR-08 | `dom:cart_single_qty1`, `dom:cart_multi_qty`, `dom:cart_multi_items`, `dt:r1_valid_match`, `sec:ownership_isolation`, `st:cart_clear_and_refill`, `dom:cart_add_same_item_twice`, `st:concurrent_checkout_risk` | **PARTIAL** |
| `B-ORDER-INIT` | FR-08 | `dom:cart_single_qty1`, `dom:cart_multi_qty`, `dom:cart_multi_items`, `dom:total_on_match`, `dt:r1_valid_match`, `sec:mass_assignment`, `st:cart_clear_and_refill`, `st:state_pending`, `dom:cart_add_same_item_twice`, `dom:shipping_address_persistence` | **PARTIAL** |
| `B-STATE-VALID` | FR-10 | `st:state_pending`, `st:state_confirmed`, `st:state_shipping`, `st:state_delivered`, `st:state_canceled`, `st:tr_pending_confirmed`, `st:tr_confirmed_shipping`, `st:tr_shipping_delivered`, `st:tr_pending_canceled_user`, `st:tr_pending_canceled_admin`, `st:tr_confirmed_canceled_user`, `st:sw_pending_confirmed_shipping`, `st:sw_confirmed_shipping_delivered`, `st:sw_pending_confirmed_canceled`, `st:tr_confirmed_canceled_admin` | **FULL** |
| `B-STATE-GUARD` | FR-10 | `sec:admin_role_order_status`, `st:inv_user_cancel_shipping`, `st:inv_from_delivered`, `st:inv_from_canceled`, `st:inv_skip_transitions`, `st:inv_backward_transitions`, `st:inv_backward_shipping_pending` | **FULL** |
| `B-OWNERSHIP` | FR-11 | `sec:jwt_tampered_sub`, `sec:mass_assignment`, `sec:ownership_isolation`, `sec:sql_behavioral`, `sec:empty_cart_cross_owner_tamper` | **FULL** |
| `B-SEC-JWT` | SEC-02 | `dt:red_unauth`, `sec:jwt_missing`, `sec:jwt_malformed`, `sec:jwt_bad_sig`, `sec:jwt_tampered_sub`, `sec:jwt_expired` | **FULL** |
| `B-SEC-ADMIN` | SEC-03 | `sec:admin_role_order_status` | **FULL** |
| `B-SEC-SQL` | SEC-05 | `sec:sql_behavioral`, `sec:sql_parameterized_proof` | **PARTIAL** |
| `B-SEC-XSS-BOUNDARY` | SEC-04 | `sec:xss_api_boundary` | **UNCOVERED** |

## 3. Chi tiết toàn bộ 59 nghĩa vụ

| Obligation ID | Module | Kind | Feasibility | Test Case IDs | Designed Status |
|---|---|---|---|---|---|
| `dom:cart_single_qty1` | domain | class | FEASIBLE | B-001 | DESIGNED |
| `dom:cart_multi_qty` | domain | class | FEASIBLE | B-002 | DESIGNED |
| `dom:cart_multi_items` | domain | class | FEASIBLE | B-003 | DESIGNED |
| `dom:total_on_match` | domain | boundary_point | FEASIBLE | B-001 | DESIGNED |
| `dom:total_off_below` | domain | boundary_point | FEASIBLE | B-004 | DESIGNED |
| `dom:total_off_above` | domain | boundary_point | FEASIBLE | B-005 | DESIGNED |
| `dom:total_zero` | domain | boundary_point | FEASIBLE | B-006 | DESIGNED |
| `dom:total_negative` | domain | class | FEASIBLE | B-007 | DESIGNED |
| `dom:total_underpay_inpoint` | domain | class | FEASIBLE | B-008 | DESIGNED |
| `dom:total_presence_type_gap` | domain | class | UNKNOWN | B-009, B-010, B-011, B-012 | CLARIFICATION / PROBE |
| `dom:address_policy_gap` | domain | class | UNKNOWN | B-013, B-014, B-015, B-016, B-017, B-018, B-019 | CLARIFICATION / PROBE |
| `dom:empty_cart_gap` | domain | class | UNKNOWN | B-020 | CLARIFICATION / PROBE |
| `dom:cart_price_authority_gap` | domain | class | UNKNOWN | B-021 | CLARIFICATION / PROBE |
| `dt:r1_valid_match` | decision-table | decision_rule | FEASIBLE | B-001 | DESIGNED |
| `dt:r2_valid_mismatch` | decision-table | decision_rule | FEASIBLE | B-004 | DESIGNED |
| `dt:r3_empty_match` | decision-table | decision_rule | UNKNOWN | B-020 | CLARIFICATION / PROBE |
| `dt:r4_empty_mismatch` | decision-table | decision_rule | FEASIBLE | B-022 | DESIGNED |
| `dt:red_unauth` | decision-table | decision_rule | FEASIBLE | B-023 | DESIGNED |
| `sec:jwt_missing` | security | security_check | FEASIBLE | B-023 | DESIGNED |
| `sec:jwt_malformed` | security | security_check | FEASIBLE | B-024 | DESIGNED |
| `sec:jwt_bad_sig` | security | security_check | FEASIBLE | B-025 | DESIGNED |
| `sec:jwt_tampered_sub` | security | security_check | FEASIBLE | B-026 | DESIGNED |
| `sec:jwt_expired` | security | security_check | FEASIBLE | B-027 | DESIGNED |
| `sec:mass_assignment` | security | security_check | FEASIBLE | B-028 | DESIGNED |
| `sec:ownership_isolation` | security | security_check | FEASIBLE | B-029 | DESIGNED |
| `sec:admin_role_order_status` | security | security_check | FEASIBLE | B-030 | DESIGNED |
| `sec:sql_behavioral` | security | security_check | FEASIBLE | B-031 | DESIGNED |
| `sec:xss_api_boundary` | security | security_check | UNKNOWN | B-032 | CLARIFICATION / PROBE |
| `st:cart_clear_and_refill` | state-transition | valid_transition | FEASIBLE | B-033 | DESIGNED |
| `st:cart_replay_empty_gap` | state-transition | invalid_attempt | UNKNOWN | B-034 | CLARIFICATION / PROBE |
| `st:state_pending` | state-transition | state | FEASIBLE | B-001, B-035 | DESIGNED |
| `st:state_confirmed` | state-transition | state | FEASIBLE | B-035 | DESIGNED |
| `st:state_shipping` | state-transition | state | FEASIBLE | B-035 | DESIGNED |
| `st:state_delivered` | state-transition | state | FEASIBLE | B-035 | DESIGNED |
| `st:state_canceled` | state-transition | state | FEASIBLE | B-036 | DESIGNED |
| `st:tr_pending_confirmed` | state-transition | valid_transition | FEASIBLE | B-035 | DESIGNED |
| `st:tr_confirmed_shipping` | state-transition | valid_transition | FEASIBLE | B-035 | DESIGNED |
| `st:tr_shipping_delivered` | state-transition | valid_transition | FEASIBLE | B-035 | DESIGNED |
| `st:tr_pending_canceled_user` | state-transition | valid_transition | FEASIBLE | B-036 | DESIGNED |
| `st:tr_pending_canceled_admin` | state-transition | valid_transition | FEASIBLE | B-038 | DESIGNED |
| `st:tr_confirmed_canceled_user` | state-transition | valid_transition | FEASIBLE | B-037 | DESIGNED |
| `st:sw_pending_confirmed_shipping` | state-transition | n_switch_sequence | FEASIBLE | B-035 | DESIGNED |
| `st:sw_confirmed_shipping_delivered` | state-transition | n_switch_sequence | FEASIBLE | B-035 | DESIGNED |
| `st:sw_pending_confirmed_canceled` | state-transition | n_switch_sequence | FEASIBLE | B-037 | DESIGNED |
| `st:inv_user_cancel_shipping` | state-transition | invalid_attempt | FEASIBLE | B-039 | DESIGNED |
| `st:inv_from_delivered` | state-transition | invalid_attempt | FEASIBLE | B-040 | DESIGNED |
| `st:inv_from_canceled` | state-transition | invalid_attempt | FEASIBLE | B-041 | DESIGNED |
| `st:inv_skip_transitions` | state-transition | invalid_attempt | FEASIBLE | B-042 | DESIGNED |
| `st:inv_backward_transitions` | state-transition | invalid_attempt | FEASIBLE | B-043 | DESIGNED |
| `st:ambig_admin_cancel_shipping` | state-transition | invalid_attempt | UNKNOWN | B-044 | CLARIFICATION / PROBE |
| `rs:success_contract_gap` | response-schema | response_variant | UNKNOWN | B-045 | CLARIFICATION / PROBE |
| `rs:error_contract_gap` | response-schema | response_variant | UNKNOWN | B-046 | CLARIFICATION / PROBE |
| `sec:sql_parameterized_proof` | security | security_check | UNKNOWN | — | CLARIFICATION / PROBE |
| `dom:cart_add_same_item_twice` | domain | class | FEASIBLE | B-047 | DESIGNED |
| `dom:shipping_address_persistence` | domain | class | UNKNOWN | B-048 | CLARIFICATION / PROBE |
| `st:concurrent_checkout_risk` | state-transition | invalid_attempt | UNKNOWN | B-049 | CLARIFICATION / PROBE |
| `sec:empty_cart_cross_owner_tamper` | security | security_check | FEASIBLE | B-050 | DESIGNED |
| `st:tr_confirmed_canceled_admin` | state-transition | valid_transition | FEASIBLE | B-051 | DESIGNED |
| `st:inv_backward_shipping_pending` | state-transition | invalid_attempt | FEASIBLE | B-052 | DESIGNED |
