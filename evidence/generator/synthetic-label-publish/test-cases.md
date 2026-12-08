# Synthetic test cases — Not Run

AI-origin only. Human verdicts unset. Initial snapshot remains immutable; changes appear in revision_history.

## TC-L0 — ASCII title length 0

```json
{
  "id": "TC-L0",
  "title": "ASCII title length 0",
  "operation_ids": [
    "publish"
  ],
  "design_basis": "SPEC",
  "requirement_ids": [
    "SYN-R1"
  ],
  "risk_ids": [],
  "techniques": [
    "domain"
  ],
  "coverage_ids": [
    "domain:len0"
  ],
  "candidate_ids": [
    "TC-L0-candidate"
  ],
  "validity": "INVALID",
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
  "readiness": "READY",
  "gap_ids": [],
  "ai_review_status": "AI_REVIEW_PASSED",
  "review_finding_ids": [],
  "actual": null,
  "execution_status": "Not Run",
  "evidence": [],
  "bug_links": [],
  "origin": "AI",
  "human_review": {
    "verdict": null,
    "reason": null,
    "correction": null,
    "source_ref": null
  },
  "revision_history": []
}
```

## TC-L1 — ASCII title length 1

```json
{
  "id": "TC-L1",
  "title": "ASCII title length 1",
  "operation_ids": [
    "publish"
  ],
  "design_basis": "SPEC",
  "requirement_ids": [
    "SYN-R1"
  ],
  "risk_ids": [],
  "techniques": [
    "domain"
  ],
  "coverage_ids": [
    "domain:len1"
  ],
  "candidate_ids": [
    "TC-L1-candidate"
  ],
  "validity": "VALID",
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
  "readiness": "READY",
  "gap_ids": [],
  "ai_review_status": "AI_REVIEW_PASSED",
  "review_finding_ids": [],
  "actual": null,
  "execution_status": "Not Run",
  "evidence": [],
  "bug_links": [],
  "origin": "AI",
  "human_review": {
    "verdict": null,
    "reason": null,
    "correction": null,
    "source_ref": null
  },
  "revision_history": [
    {
      "version": 2,
      "author": "AI",
      "source_ref": "phase-02 AI review",
      "reason": "Success-state oracle includes lifecycle rule R2",
      "changed_fields": [
        "assertions"
      ]
    }
  ]
}
```

## TC-L4 — ASCII title length 4

```json
{
  "id": "TC-L4",
  "title": "ASCII title length 4",
  "operation_ids": [
    "publish"
  ],
  "design_basis": "SPEC",
  "requirement_ids": [
    "SYN-R1"
  ],
  "risk_ids": [],
  "techniques": [
    "domain"
  ],
  "coverage_ids": [
    "domain:len4"
  ],
  "candidate_ids": [
    "TC-L4-candidate"
  ],
  "validity": "VALID",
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
  "readiness": "READY",
  "gap_ids": [],
  "ai_review_status": "AI_REVIEW_PASSED",
  "review_finding_ids": [],
  "actual": null,
  "execution_status": "Not Run",
  "evidence": [],
  "bug_links": [],
  "origin": "AI",
  "human_review": {
    "verdict": null,
    "reason": null,
    "correction": null,
    "source_ref": null
  },
  "revision_history": [
    {
      "version": 2,
      "author": "AI",
      "source_ref": "phase-02 AI review",
      "reason": "Success-state oracle includes lifecycle rule R2",
      "changed_fields": [
        "assertions"
      ]
    }
  ]
}
```

## TC-L5 — ASCII title length 5

```json
{
  "id": "TC-L5",
  "title": "ASCII title length 5",
  "operation_ids": [
    "publish"
  ],
  "design_basis": "SPEC",
  "requirement_ids": [
    "SYN-R1"
  ],
  "risk_ids": [],
  "techniques": [
    "domain"
  ],
  "coverage_ids": [
    "domain:len5"
  ],
  "candidate_ids": [
    "TC-L5-candidate"
  ],
  "validity": "INVALID",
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
  "readiness": "READY",
  "gap_ids": [],
  "ai_review_status": "AI_REVIEW_PASSED",
  "review_finding_ids": [],
  "actual": null,
  "execution_status": "Not Run",
  "evidence": [],
  "bug_links": [],
  "origin": "AI",
  "human_review": {
    "verdict": null,
    "reason": null,
    "correction": null,
    "source_ref": null
  },
  "revision_history": []
}
```

## TC-ALLOW — Owner approved publishes

```json
{
  "id": "TC-ALLOW",
  "title": "Owner approved publishes",
  "operation_ids": [
    "publish"
  ],
  "design_basis": "SPEC",
  "requirement_ids": [
    "SYN-R2",
    "SYN-R3"
  ],
  "risk_ids": [],
  "techniques": [
    "decision-table",
    "state-transition"
  ],
  "coverage_ids": [
    "decision-table:allow",
    "state-transition:publish"
  ],
  "candidate_ids": [
    "TC-ALLOW-candidate"
  ],
  "validity": "VALID",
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
  "readiness": "READY",
  "gap_ids": [],
  "ai_review_status": "AI_REVIEW_PASSED",
  "review_finding_ids": [],
  "actual": null,
  "execution_status": "Not Run",
  "evidence": [],
  "bug_links": [],
  "origin": "AI",
  "human_review": {
    "verdict": null,
    "reason": null,
    "correction": null,
    "source_ref": null
  },
  "revision_history": []
}
```

## TC-UNAPPROVED — Owner unapproved rejects

```json
{
  "id": "TC-UNAPPROVED",
  "title": "Owner unapproved rejects",
  "operation_ids": [
    "publish"
  ],
  "design_basis": "SPEC",
  "requirement_ids": [
    "SYN-R2"
  ],
  "risk_ids": [],
  "techniques": [
    "decision-table"
  ],
  "coverage_ids": [
    "decision-table:unapproved"
  ],
  "candidate_ids": [
    "TC-UNAPPROVED-candidate"
  ],
  "validity": "INVALID",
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
  "readiness": "READY",
  "gap_ids": [],
  "ai_review_status": "AI_REVIEW_PASSED",
  "review_finding_ids": [],
  "actual": null,
  "execution_status": "Not Run",
  "evidence": [],
  "bug_links": [],
  "origin": "AI",
  "human_review": {
    "verdict": null,
    "reason": null,
    "correction": null,
    "source_ref": null
  },
  "revision_history": []
}
```

## TC-NONOWNER — Nonowner rejected after owner control

```json
{
  "id": "TC-NONOWNER",
  "title": "Nonowner rejected after owner control",
  "operation_ids": [
    "publish"
  ],
  "design_basis": "SPEC",
  "requirement_ids": [
    "SYN-R2"
  ],
  "risk_ids": [],
  "techniques": [
    "decision-table",
    "security"
  ],
  "coverage_ids": [
    "decision-table:nonowner",
    "security:ownership"
  ],
  "candidate_ids": [
    "TC-NONOWNER-candidate"
  ],
  "validity": "INVALID",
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
  "readiness": "READY",
  "gap_ids": [],
  "ai_review_status": "AI_REVIEW_PASSED",
  "review_finding_ids": [],
  "actual": null,
  "execution_status": "Not Run",
  "evidence": [],
  "bug_links": [],
  "origin": "AI",
  "human_review": {
    "verdict": null,
    "reason": null,
    "correction": null,
    "source_ref": null
  },
  "revision_history": []
}
```

## TC-REPUBLISH — Repeat publish rejected

```json
{
  "id": "TC-REPUBLISH",
  "title": "Repeat publish rejected",
  "operation_ids": [
    "publish"
  ],
  "design_basis": "SPEC",
  "requirement_ids": [
    "SYN-R3"
  ],
  "risk_ids": [],
  "techniques": [
    "state-transition"
  ],
  "coverage_ids": [
    "state-transition:republish"
  ],
  "candidate_ids": [
    "TC-REPUBLISH-candidate"
  ],
  "validity": "INVALID",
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
  "readiness": "READY",
  "gap_ids": [],
  "ai_review_status": "AI_REVIEW_PASSED",
  "review_finding_ids": [],
  "actual": null,
  "execution_status": "Not Run",
  "evidence": [],
  "bug_links": [],
  "origin": "AI",
  "human_review": {
    "verdict": null,
    "reason": null,
    "correction": null,
    "source_ref": null
  },
  "revision_history": [
    {
      "version": 2,
      "author": "AI",
      "source_ref": "phase-02 AI review",
      "reason": "Reach PUBLISHED through explicit valid setup path with assertion",
      "changed_fields": [
        "steps",
        "assertions"
      ]
    }
  ]
}
```

## TC-SCHEMA — Success has required fields, optional note absent

```json
{
  "id": "TC-SCHEMA",
  "title": "Success has required fields, optional note absent",
  "operation_ids": [
    "publish"
  ],
  "design_basis": "SPEC",
  "requirement_ids": [
    "SYN-R4"
  ],
  "risk_ids": [],
  "techniques": [
    "response-schema"
  ],
  "coverage_ids": [
    "response-schema:required"
  ],
  "candidate_ids": [
    "TC-SCHEMA-candidate"
  ],
  "validity": "VALID",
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
  "readiness": "READY",
  "gap_ids": [],
  "ai_review_status": "AI_REVIEW_PASSED",
  "review_finding_ids": [],
  "actual": null,
  "execution_status": "Not Run",
  "evidence": [],
  "bug_links": [],
  "origin": "AI",
  "human_review": {
    "verdict": null,
    "reason": null,
    "correction": null,
    "source_ref": null
  },
  "revision_history": []
}
```

## TC-PROBE — Null exploratory input

```json
{
  "id": "TC-PROBE",
  "title": "Null exploratory input",
  "operation_ids": [
    "publish"
  ],
  "design_basis": "RISK",
  "requirement_ids": [],
  "risk_ids": [
    "RISK-NULL"
  ],
  "techniques": [
    "domain"
  ],
  "coverage_ids": [
    "domain:null-probe"
  ],
  "candidate_ids": [
    "TC-PROBE-candidate"
  ],
  "validity": "UNKNOWN",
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
  "readiness": "READY",
  "gap_ids": [],
  "ai_review_status": "AI_REVIEW_PASSED",
  "review_finding_ids": [],
  "actual": null,
  "execution_status": "Not Run",
  "evidence": [],
  "bug_links": [],
  "origin": "AI",
  "human_review": {
    "verdict": null,
    "reason": null,
    "correction": null,
    "source_ref": null
  },
  "revision_history": []
}
```

