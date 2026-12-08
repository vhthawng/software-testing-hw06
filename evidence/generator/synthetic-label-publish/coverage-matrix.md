# Synthetic coverage — designed only

| Obligation | Kind | Feasibility | Case links | Designed |
|---|---|---|---|---|
| domain:len0 | boundary_point | FEASIBLE | TC-L0 | Yes |
| domain:len1 | boundary_point | FEASIBLE | TC-L1 | Yes |
| domain:len4 | boundary_point | FEASIBLE | TC-L4 | Yes |
| domain:len5 | boundary_point | FEASIBLE | TC-L5 | Yes |
| decision-table:allow | decision_rule | FEASIBLE | TC-ALLOW | Yes |
| decision-table:unapproved | decision_rule | FEASIBLE | TC-UNAPPROVED | Yes |
| decision-table:nonowner | decision_rule | FEASIBLE | TC-NONOWNER | Yes |
| state-transition:publish | valid_transition | FEASIBLE | TC-ALLOW | Yes |
| state-transition:republish | invalid_attempt | FEASIBLE | TC-REPUBLISH | Yes |
| security:ownership | security_check | FEASIBLE | TC-NONOWNER | Yes |
| response-schema:required | schema_constraint | FEASIBLE | TC-SCHEMA | Yes |
| response-schema:note | schema_constraint | UNKNOWN | — | No |
| domain:null-probe | class | FEASIBLE | TC-PROBE | No |

11/12 feasible obligations have oracle-backed assertions; 1 UNKNOWN optional-value fixture gap reported separately. Probe not credited. Executed=0, verified=0. Empty denominator=N/A.

Decision rules: 3/3 reduced; concrete original combinations selected=3/4, mapping preserved without claiming 4/4.

Requirements: SYN-R1 FULL, SYN-R2 FULL, SYN-R3 FULL, SYN-R4 PARTIAL.
