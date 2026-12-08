# decision-table — analysis_only

```json
{
  "module": "decision-table",
  "operation_ids": [
    "publish"
  ],
  "applicability": {
    "status": "SELECTED",
    "reason": "Known synthetic rule"
  },
  "model": {
    "original": [
      {
        "id": "D1",
        "owner": true,
        "approved": true,
        "status": 200,
        "state": "PUBLISHED"
      },
      {
        "id": "D2",
        "owner": true,
        "approved": false,
        "status": 409,
        "state": "DRAFT"
      },
      {
        "id": "D3",
        "owner": false,
        "approved": true,
        "status": 403,
        "state": "DRAFT"
      },
      {
        "id": "D4",
        "owner": false,
        "approved": false,
        "status": 403,
        "state": "DRAFT"
      }
    ],
    "reduced": [
      {
        "id": "allow",
        "original_ids": [
          "D1"
        ]
      },
      {
        "id": "unapproved",
        "original_ids": [
          "D2"
        ]
      },
      {
        "id": "nonowner",
        "original_ids": [
          "D3",
          "D4"
        ],
        "dont_care": "approved",
        "reason": "Same response and unchanged state by R2"
      }
    ],
    "concrete_original_tested": [
      "D1",
      "D2",
      "D3"
    ]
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
      "id": "TC-UNAPPROVED-candidate",
      "operation_id": "publish",
      "coverage_ids": [
        "decision-table:unapproved"
      ],
      "design_basis": "SPEC",
      "requirement_ids": [
        "SYN-R2"
      ],
      "risk_ids": [],
      "preconditions": [
        "Independent fixture, no shared mutable state"
      ],
      "data": {
        "title": "ok",
        "actor": "A",
        "approved": false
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
          "approved": false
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
          "id": "TC-UNAPPROVED-status",
          "step_id": "request",
          "predicate": "Response status",
          "expected": 409,
          "observation": null,
          "oracle_ids": [
            "OR2"
          ],
          "coverage_ids": []
        },
        {
          "id": "TC-UNAPPROVED-state",
          "step_id": "read",
          "predicate": "State after attempt",
          "expected": "DRAFT",
          "observation": null,
          "oracle_ids": [
            "OR2"
          ],
          "coverage_ids": [
            "decision-table:unapproved"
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
      "id": "TC-NONOWNER-candidate",
      "operation_id": "publish",
      "coverage_ids": [
        "decision-table:nonowner",
        "security:ownership"
      ],
      "design_basis": "SPEC",
      "requirement_ids": [
        "SYN-R2"
      ],
      "risk_ids": [],
      "preconditions": [
        "Independent fixture, no shared mutable state"
      ],
      "data": {
        "title": "ok",
        "actor": "B",
        "approved": true
      },
      "steps": [
        {
          "id": "control",
          "order": 0,
          "method": "POST",
          "path": "/labels/control/publish",
          "auth": "A",
          "headers": {
            "X-Test-Run": "{{runId}}"
          },
          "body": {
            "title": "ok"
          },
          "fixture": "Fresh owner-approved control label"
        },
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
          "auth": "B",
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
          "id": "TC-NONOWNER-status",
          "step_id": "request",
          "predicate": "Response status",
          "expected": 403,
          "observation": null,
          "oracle_ids": [
            "OR2"
          ],
          "coverage_ids": []
        },
        {
          "id": "TC-NONOWNER-state",
          "step_id": "read",
          "predicate": "State after attempt",
          "expected": "DRAFT",
          "observation": null,
          "oracle_ids": [
            "OR2"
          ],
          "coverage_ids": [
            "decision-table:nonowner",
            "security:ownership"
          ]
        },
        {
          "id": "TC-NONOWNER-control",
          "step_id": "control",
          "predicate": "Owner control succeeds",
          "expected": 200,
          "observation": null,
          "oracle_ids": [
            "OR2"
          ],
          "coverage_ids": [
            "security:ownership"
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
      "id": "decision-table:allow",
      "local_id": "allow",
      "operation_id": "publish",
      "module": "decision-table",
      "kind": "decision_rule",
      "predicate": "decision-table:allow",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R2"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR2"
      ],
      "feasibility": "FEASIBLE",
      "disposition": "IN_SCOPE",
      "rationale": "Declared before generation"
    },
    {
      "id": "decision-table:unapproved",
      "local_id": "unapproved",
      "operation_id": "publish",
      "module": "decision-table",
      "kind": "decision_rule",
      "predicate": "decision-table:unapproved",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R2"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR2"
      ],
      "feasibility": "FEASIBLE",
      "disposition": "IN_SCOPE",
      "rationale": "Declared before generation"
    },
    {
      "id": "decision-table:nonowner",
      "local_id": "nonowner",
      "operation_id": "publish",
      "module": "decision-table",
      "kind": "decision_rule",
      "predicate": "decision-table:nonowner",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R2"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR2"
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
    "analysis/decision-table.md"
  ]
}
```
