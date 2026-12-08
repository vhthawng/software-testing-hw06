# state-transition — analysis_only

```json
{
  "module": "state-transition",
  "operation_ids": [
    "publish"
  ],
  "applicability": {
    "status": "SELECTED",
    "reason": "Known synthetic rule"
  },
  "model": {
    "states": [
      "DRAFT",
      "PUBLISHED"
    ],
    "transitions": [
      {
        "source": "DRAFT",
        "event": "publish",
        "guard": "owner and approved and valid title",
        "target": "PUBLISHED",
        "classification": "VALID"
      },
      {
        "source": "PUBLISHED",
        "event": "publish",
        "guard": "owner and approved and valid title",
        "target": "PUBLISHED",
        "classification": "INVALID"
      }
    ],
    "n_switch": 0,
    "setup": "Fresh fixture or valid publish path to PUBLISHED; inspect state after each event"
  },
  "candidates": [
    {
      "id": "TC-ALLOW-candidate",
      "operation_id": "publish",
      "coverage_ids": [
        "decision-table:allow",
        "state-transition:publish"
      ],
      "design_basis": "SPEC",
      "requirement_ids": [
        "SYN-R2",
        "SYN-R3"
      ],
      "risk_ids": [],
      "preconditions": [
        "Independent fixture, no shared mutable state"
      ],
      "data": {
        "title": "ok",
        "actor": "A",
        "approved": true
      },
      "steps": [
        {
          "id": "setup",
          "order": 1,
          "action": "Fresh label L1 in stated initial state; actors owner A and nonowner B",
          "initial_state": "DRAFT"
        },
        {
          "id": "request",
          "order": 2,
          "method": "POST",
          "path": "/labels/L1/publish",
          "auth": "A",
          "headers": {
            "X-Test-Run": "{{runId}}"
          },
          "body": {
            "title": "ok"
          },
          "approved": true
        },
        {
          "id": "read",
          "order": 3,
          "method": "GET",
          "path": "/labels/L1",
          "auth": "A",
          "headers": {
            "X-Test-Run": "{{runId}}"
          }
        }
      ],
      "assertions": [
        {
          "id": "TC-ALLOW-status",
          "step_id": "request",
          "predicate": "Response status",
          "expected": 200,
          "observation": null,
          "oracle_ids": [
            "OR2"
          ],
          "coverage_ids": []
        },
        {
          "id": "TC-ALLOW-state",
          "step_id": "read",
          "predicate": "State after attempt",
          "expected": "PUBLISHED",
          "observation": null,
          "oracle_ids": [
            "OR2",
            "OR3"
          ],
          "coverage_ids": [
            "decision-table:allow",
            "state-transition:publish"
          ]
        }
      ],
      "cleanup": [
        "Discard synthetic fixture"
      ],
      "dependency_ids": [],
      "readiness": "READY",
      "gap_ids": []
    },
    {
      "id": "TC-REPUBLISH-candidate",
      "operation_id": "publish",
      "coverage_ids": [
        "state-transition:republish"
      ],
      "design_basis": "SPEC",
      "requirement_ids": [
        "SYN-R3"
      ],
      "risk_ids": [],
      "preconditions": [
        "Independent fixture, no shared mutable state"
      ],
      "data": {
        "title": "ok",
        "actor": "A",
        "approved": true,
        "state": "PUBLISHED"
      },
      "steps": [
        {
          "id": "setup",
          "order": 1,
          "action": "Fresh label L1 in stated initial state; actors owner A and nonowner B",
          "initial_state": "DRAFT"
        },
        {
          "id": "setup-publish",
          "order": 1.5,
          "method": "POST",
          "path": "/labels/L1/publish",
          "auth": "A",
          "headers": {
            "X-Test-Run": "{{runId}}"
          },
          "body": {
            "title": "ok"
          },
          "approved": true
        },
        {
          "id": "request",
          "order": 2,
          "method": "POST",
          "path": "/labels/L1/publish",
          "auth": "A",
          "headers": {
            "X-Test-Run": "{{runId}}"
          },
          "body": {
            "title": "ok"
          },
          "approved": true
        },
        {
          "id": "read",
          "order": 3,
          "method": "GET",
          "path": "/labels/L1",
          "auth": "A",
          "headers": {
            "X-Test-Run": "{{runId}}"
          }
        }
      ],
      "assertions": [
        {
          "id": "TC-REPUBLISH-setup-state",
          "step_id": "setup-publish",
          "predicate": "Setup publishes successfully, verify returned state",
          "expected": {
            "status": 200,
            "state": "PUBLISHED"
          },
          "observation": null,
          "oracle_ids": [
            "OR2",
            "OR3"
          ],
          "coverage_ids": []
        },
        {
          "id": "TC-REPUBLISH-status",
          "step_id": "request",
          "predicate": "Response status",
          "expected": 409,
          "observation": null,
          "oracle_ids": [
            "OR3"
          ],
          "coverage_ids": []
        },
        {
          "id": "TC-REPUBLISH-state",
          "step_id": "read",
          "predicate": "State after attempt",
          "expected": "PUBLISHED",
          "observation": null,
          "oracle_ids": [
            "OR3"
          ],
          "coverage_ids": [
            "state-transition:republish"
          ]
        }
      ],
      "cleanup": [
        "Discard synthetic fixture"
      ],
      "dependency_ids": [],
      "readiness": "READY",
      "gap_ids": []
    }
  ],
  "obligations": [
    {
      "id": "state-transition:publish",
      "local_id": "publish",
      "operation_id": "publish",
      "module": "state-transition",
      "kind": "valid_transition",
      "predicate": "state-transition:publish",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R3"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR3"
      ],
      "feasibility": "FEASIBLE",
      "disposition": "IN_SCOPE",
      "rationale": "Declared before generation"
    },
    {
      "id": "state-transition:republish",
      "local_id": "republish",
      "operation_id": "publish",
      "module": "state-transition",
      "kind": "invalid_attempt",
      "predicate": "state-transition:republish",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R3"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR3"
      ],
      "feasibility": "FEASIBLE",
      "disposition": "IN_SCOPE",
      "rationale": "Declared before generation"
    }
  ],
  "risks": [],
  "oracles": [
    {
      "id": "OR1",
      "type": "SPEC",
      "certainty": "explicit",
      "source_ids": [
        "SYN-SPEC"
      ],
      "locator": "R1",
      "predicate": "title 1–4 ASCII",
      "rationale": "Independent fixture source",
      "applicability_limits": "Synthetic API only"
    },
    {
      "id": "OR2",
      "type": "SPEC",
      "certainty": "explicit",
      "source_ids": [
        "SYN-SPEC"
      ],
      "locator": "R2",
      "predicate": "owner/approved decision",
      "rationale": "Independent fixture source",
      "applicability_limits": "Synthetic API only"
    },
    {
      "id": "OR3",
      "type": "SPEC",
      "certainty": "explicit",
      "source_ids": [
        "SYN-SPEC"
      ],
      "locator": "R3",
      "predicate": "publish lifecycle",
      "rationale": "Independent fixture source",
      "applicability_limits": "Synthetic API only"
    },
    {
      "id": "OR4",
      "type": "SPEC",
      "certainty": "explicit",
      "source_ids": [
        "SYN-SPEC"
      ],
      "locator": "R4",
      "predicate": "success response constraints",
      "rationale": "Independent fixture source",
      "applicability_limits": "Synthetic API only"
    },
    {
      "id": "OR-PROBE",
      "type": "OBSERVATION",
      "certainty": "unknown",
      "source_ids": [
        "SYN-SPEC"
      ],
      "locator": "R5",
      "predicate": "Record behavior with title null",
      "rationale": "No oracle",
      "applicability_limits": "No verdict"
    }
  ],
  "gaps": [],
  "handoffs": [],
  "sources_used": [
    "SYN-SPEC"
  ],
  "artifacts": [
    "analysis/state-transition.md"
  ]
}
```
