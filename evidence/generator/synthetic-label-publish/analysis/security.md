# security — analysis_only

```json
{
  "module": "security",
  "operation_ids": [
    "publish"
  ],
  "applicability": {
    "status": "SELECTED",
    "reason": "Known synthetic rule"
  },
  "model": {
    "permissions": [
      {
        "actor": "owner",
        "approved": true,
        "allow": true
      },
      {
        "actor": "nonowner",
        "approved": true,
        "allow": false
      }
    ],
    "control": "Separate fresh owner-approved label, same payload",
    "observations": [
      "status",
      "state after attempt"
    ]
  },
  "candidates": [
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
      "id": "security:ownership",
      "local_id": "ownership",
      "operation_id": "publish",
      "module": "security",
      "kind": "security_check",
      "predicate": "security:ownership",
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
    "analysis/security.md"
  ]
}
```
