# domain — analysis_only

```json
{
  "module": "domain",
  "operation_ids": [
    "publish"
  ],
  "applicability": {
    "status": "SELECTED",
    "reason": "Known synthetic rule"
  },
  "model": {
    "classes": [
      "length<1",
      "1<=length<=4",
      "length>4"
    ],
    "boundaries": [
      0,
      1,
      4,
      5
    ],
    "granularity": "one ASCII character",
    "risk_candidates": [
      "null with unknown validity"
    ]
  },
  "candidates": [
    {
      "id": "TC-L0-candidate",
      "operation_id": "publish",
      "coverage_ids": [
        "domain:len0"
      ],
      "design_basis": "SPEC",
      "requirement_ids": [
        "SYN-R1"
      ],
      "risk_ids": [],
      "preconditions": [
        "Independent fixture, no shared mutable state"
      ],
      "data": {
        "title": ""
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
            "title": ""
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
          "id": "TC-L0-status",
          "step_id": "request",
          "predicate": "Response status",
          "expected": 400,
          "observation": null,
          "oracle_ids": [
            "OR1"
          ],
          "coverage_ids": []
        },
        {
          "id": "TC-L0-state",
          "step_id": "read",
          "predicate": "State after attempt",
          "expected": "DRAFT",
          "observation": null,
          "oracle_ids": [
            "OR1"
          ],
          "coverage_ids": [
            "domain:len0"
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
      "id": "TC-L1-candidate",
      "operation_id": "publish",
      "coverage_ids": [
        "domain:len1"
      ],
      "design_basis": "SPEC",
      "requirement_ids": [
        "SYN-R1"
      ],
      "risk_ids": [],
      "preconditions": [
        "Independent fixture, no shared mutable state"
      ],
      "data": {
        "title": "x"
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
            "title": "x"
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
          "id": "TC-L1-status",
          "step_id": "request",
          "predicate": "Response status",
          "expected": 200,
          "observation": null,
          "oracle_ids": [
            "OR1"
          ],
          "coverage_ids": []
        },
        {
          "id": "TC-L1-state",
          "step_id": "read",
          "predicate": "State after attempt",
          "expected": "PUBLISHED",
          "observation": null,
          "oracle_ids": [
            "OR1",
            "OR2"
          ],
          "coverage_ids": [
            "domain:len1"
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
      "id": "TC-L4-candidate",
      "operation_id": "publish",
      "coverage_ids": [
        "domain:len4"
      ],
      "design_basis": "SPEC",
      "requirement_ids": [
        "SYN-R1"
      ],
      "risk_ids": [],
      "preconditions": [
        "Independent fixture, no shared mutable state"
      ],
      "data": {
        "title": "xxxx"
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
            "title": "xxxx"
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
          "id": "TC-L4-status",
          "step_id": "request",
          "predicate": "Response status",
          "expected": 200,
          "observation": null,
          "oracle_ids": [
            "OR1"
          ],
          "coverage_ids": []
        },
        {
          "id": "TC-L4-state",
          "step_id": "read",
          "predicate": "State after attempt",
          "expected": "PUBLISHED",
          "observation": null,
          "oracle_ids": [
            "OR1",
            "OR2"
          ],
          "coverage_ids": [
            "domain:len4"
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
      "id": "TC-L5-candidate",
      "operation_id": "publish",
      "coverage_ids": [
        "domain:len5"
      ],
      "design_basis": "SPEC",
      "requirement_ids": [
        "SYN-R1"
      ],
      "risk_ids": [],
      "preconditions": [
        "Independent fixture, no shared mutable state"
      ],
      "data": {
        "title": "xxxxx"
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
            "title": "xxxxx"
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
          "id": "TC-L5-status",
          "step_id": "request",
          "predicate": "Response status",
          "expected": 400,
          "observation": null,
          "oracle_ids": [
            "OR1"
          ],
          "coverage_ids": []
        },
        {
          "id": "TC-L5-state",
          "step_id": "read",
          "predicate": "State after attempt",
          "expected": "DRAFT",
          "observation": null,
          "oracle_ids": [
            "OR1"
          ],
          "coverage_ids": [
            "domain:len5"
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
      "id": "TC-PROBE-candidate",
      "operation_id": "publish",
      "coverage_ids": [
        "domain:null-probe"
      ],
      "design_basis": "RISK",
      "requirement_ids": [],
      "risk_ids": [
        "RISK-NULL"
      ],
      "preconditions": [
        "Independent fixture, no shared mutable state"
      ],
      "data": {
        "title": null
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
            "title": null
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
          "id": "TC-PROBE-observe",
          "step_id": "request",
          "predicate": "Record status/body and state",
          "expected": null,
          "observation": "Collect without verdict",
          "oracle_ids": [
            "OR-PROBE"
          ],
          "coverage_ids": [
            "domain:null-probe"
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
      "id": "domain:len0",
      "local_id": "len0",
      "operation_id": "publish",
      "module": "domain",
      "kind": "boundary_point",
      "predicate": "domain:len0",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R1"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR1"
      ],
      "feasibility": "FEASIBLE",
      "disposition": "IN_SCOPE",
      "rationale": "Declared before generation"
    },
    {
      "id": "domain:len1",
      "local_id": "len1",
      "operation_id": "publish",
      "module": "domain",
      "kind": "boundary_point",
      "predicate": "domain:len1",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R1"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR1"
      ],
      "feasibility": "FEASIBLE",
      "disposition": "IN_SCOPE",
      "rationale": "Declared before generation"
    },
    {
      "id": "domain:len4",
      "local_id": "len4",
      "operation_id": "publish",
      "module": "domain",
      "kind": "boundary_point",
      "predicate": "domain:len4",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R1"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR1"
      ],
      "feasibility": "FEASIBLE",
      "disposition": "IN_SCOPE",
      "rationale": "Declared before generation"
    },
    {
      "id": "domain:len5",
      "local_id": "len5",
      "operation_id": "publish",
      "module": "domain",
      "kind": "boundary_point",
      "predicate": "domain:len5",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R1"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR1"
      ],
      "feasibility": "FEASIBLE",
      "disposition": "IN_SCOPE",
      "rationale": "Declared before generation"
    },
    {
      "id": "domain:null-probe",
      "local_id": "null-probe",
      "operation_id": "publish",
      "module": "domain",
      "kind": "class",
      "predicate": "domain:null-probe",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [],
      "risk_ids": [],
      "oracle_ids": [
        "OR-PROBE"
      ],
      "feasibility": "FEASIBLE",
      "disposition": "IN_SCOPE",
      "rationale": "Declared before generation"
    }
  ],
  "risks": [
    {
      "id": "RISK-NULL",
      "failure_mode": "Null handling undefined",
      "impact": "Unknown client compatibility",
      "likelihood": "UNKNOWN",
      "rationale": "R5",
      "priority": "exploratory",
      "disposition": "IN_SCOPE",
      "requirement_ids": [],
      "gap_ids": []
    }
  ],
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
    "analysis/domain.md"
  ]
}
```
