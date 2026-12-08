# response-schema — analysis_only

```json
{
  "module": "response-schema",
  "operation_ids": [
    "publish"
  ],
  "applicability": {
    "status": "SELECTED",
    "reason": "Known synthetic rule"
  },
  "model": {
    "variant": "200 application/json",
    "authority": "Text contract R4, not response example",
    "constraints": [
      "id required string",
      "state required PUBLISHED",
      "note optional string non-null"
    ],
    "uncovered": [
      "note value branch, fixture missing"
    ],
    "validator": "No response validator emitted; design-only predicates"
  },
  "candidates": [
    {
      "id": "TC-SCHEMA-candidate",
      "operation_id": "publish",
      "coverage_ids": [
        "response-schema:required"
      ],
      "design_basis": "SPEC",
      "requirement_ids": [
        "SYN-R4"
      ],
      "risk_ids": [],
      "preconditions": [
        "Independent fixture, no shared mutable state"
      ],
      "data": {
        "title": "ok"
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
          "id": "TC-SCHEMA-status",
          "step_id": "request",
          "predicate": "Response status",
          "expected": 200,
          "observation": null,
          "oracle_ids": [
            "OR4"
          ],
          "coverage_ids": []
        },
        {
          "id": "TC-SCHEMA-state",
          "step_id": "request",
          "predicate": "id string and state=PUBLISHED; note absence permitted",
          "expected": {
            "id": "L1",
            "state": "PUBLISHED"
          },
          "observation": null,
          "oracle_ids": [
            "OR4"
          ],
          "coverage_ids": [
            "response-schema:required"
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
      "id": "response-schema:required",
      "local_id": "required",
      "operation_id": "publish",
      "module": "response-schema",
      "kind": "schema_constraint",
      "predicate": "response-schema:required",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R4"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR4"
      ],
      "feasibility": "FEASIBLE",
      "disposition": "IN_SCOPE",
      "rationale": "Declared before generation"
    },
    {
      "id": "response-schema:note",
      "local_id": "note",
      "operation_id": "publish",
      "module": "response-schema",
      "kind": "schema_constraint",
      "predicate": "response-schema:note",
      "source_ids": [
        "SYN-SPEC"
      ],
      "requirement_ids": [
        "SYN-R4"
      ],
      "risk_ids": [],
      "oracle_ids": [
        "OR4"
      ],
      "feasibility": "UNKNOWN",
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
  "gaps": [
    {
      "id": "G-NOTE",
      "type": "SPEC_GAP",
      "description": "No recipe for producing note",
      "source_ids": [
        "SYN-SPEC"
      ],
      "affected_ids": [
        "response-schema:note"
      ],
      "question": "How to produce note?",
      "status": "OPEN",
      "resolution_source": null
    }
  ],
  "handoffs": [],
  "sources_used": [
    "SYN-SPEC"
  ],
  "artifacts": [
    "analysis/response-schema.md"
  ]
}
```
