# A24 — API-A review lần hai

Giữ nguyên bản trước và human verdict. Bản đầu A-014 dùng Unicode zero; bản hiện tại ASCII 0 đã có từ lần sửa trước. Hai scenario HUMAN được thay theo yêu cầu, không tăng số lượng. Chưa execution.

## student-feedback-2.json

````text
{
  "source_ref": "audit-evidence/live-conversation.md#m002586",
  "message_id": "M002586",
  "timestamp_utc": "2026-12-08T16:54:31.588Z",
  "verbatim": "Tôi vừa xem kỹ lại thì nhận ra một số điều sau, để bạn điều chỉnh:\n\\## \\*\\*2. Những điểm điều chỉnh trong review\\*\\*\\\n\\\n\\| Case        | Điều chỉnh                                                                                                                                               |\\\n\\| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |\\\n\\| A-011       | Giữ INCOMPLETE về type/coercion, nhưng có thể bổ sung assertion rằng phone không được lưu dưới dạng vi phạm FR-04.                                       |\\\n\\| A-014       | Giữ INCOMPLETE về Unicode digits. Tuy nhiên, payload hiện tại không bắt đầu bằng ký tự \\`0\\` ASCII nên đã có căn cứ kiểm tra prefix không hợp lệ.          |\\\n\\| A-024–A-029 | Cần bổ sung assertion kiểm tra request bị từ chối xác thực, không chỉ kiểm tra profile không thay đổi.                                                   |\\\n\\| A-036–A-037 | Giữ VALID trong phạm vi kiểm tra side effect. Không được kết luận đã chứng minh SEC-05.                                                                  |\\\n\\| A-038       | Giữ INCOMPLETE nếu yêu cầu oracle rõ ràng. Có thể suy ra email không nên được cập nhật qua API này, nhưng cần ghi đây là diễn giải từ FR-04 và API §2.2. |\\\n\\\nCác case INCOMPLETE còn lại thì là hợp lý. Đặc biệt, A-041 và A-042 thực sự thiếu response contract.\\\n\\\n\\## \\*\\*3. Điều chỉnh các test case bổ sung\\*\\*\\\n\\\nTôi đề xuất giữ A-043–A-046 và thay thế A-047, A-048 bằng hai case có căn cứ đặc tả rõ ràng hơn.\\\n\\\n\\| ID    | Test scenario                                                          | Expected result                             | Vì sao AI bỏ sót                                |\\\n\\| ----- | ---------------------------------------------------------------------- | ------------------------------------------- | ----------------------------------------------- |\\\n\\| A-043 | Cập nhật profile bằng token B.                                         | B được cập nhật, A không đổi.               | Thiếu positive ownership.                       |\\\n\\| A-044 | Đồng thời thiếu JWT và phone không hợp lệ.                             | Request không được phép cập nhật profile.   | Defer tổ hợp nhiều điều kiện sai.               |\\\n\\| A-045 | Cập nhật không hợp lệ rồi cập nhật hợp lệ.                             | Lần sau cập nhật thành công.                | Thiếu recovery sequence.                        |\\\n\\| A-046 | Gửi cùng request PUT hợp lệ hai lần.                                   | Giá trị các field sau hai lần giống nhau.   | Chưa xét repeated update.                       |\\\n\\| A-047 | Client gửi đồng thời \\`role=admin\\` và \\`user_id=B\\` cùng dữ liệu nominal. | Không thay đổi role của A hoặc profile B.   | Chỉ xét từng security condition riêng lẻ.       |\\\n\\| A-048 | Phone sai định dạng đồng thời gửi \\`role=admin\\`.                        | Không lưu phone sai và không thay đổi role. | Chưa xét kết hợp domain validation và security. |\\\n\\\nA-047 và A-048 mới có căn cứ trực tiếp từ FR-04 và SEC-06, không cần tự đặt thêm validation rules.\n"
}

````

## test-cases.json

````text
[
  {
    "id": "A-001",
    "title": "Cập nhật đồng thời ba field nominal tiếng Việt",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain",
      "state-transition"
    ],
    "coverage_ids": [
      "basic:name",
      "basic:phone",
      "basic:address",
      "decision:allowed",
      "state:update"
    ],
    "candidate_ids": [
      "A-001-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-001-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-001-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-001-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-001-AS1",
        "step_id": "A-001-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "basic:name",
          "basic:phone",
          "basic:address",
          "decision:allowed",
          "state:update"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-002",
    "title": "Phone 9 chữ số — ngoài biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:len9",
      "phone:short",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-002-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "099999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-002-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-002-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "099999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-002-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-002-AS1",
        "step_id": "A-002-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len9",
          "phone:short",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-003",
    "title": "Phone 10 chữ số — đúng biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [
      "phone:len10",
      "phone:valid"
    ],
    "candidate_ids": [
      "A-003-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-003-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-003-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-003-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-003-AS1",
        "step_id": "A-003-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC",
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len10",
          "phone:valid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-004",
    "title": "Phone 11 chữ số — đúng biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [
      "phone:len11",
      "phone:valid"
    ],
    "candidate_ids": [
      "A-004-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-004-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-004-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-004-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-004-AS1",
        "step_id": "A-004-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC",
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len11",
          "phone:valid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-005",
    "title": "Phone 12 chữ số — ngoài biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:len12",
      "phone:long",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-005-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "099999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-005-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-005-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "099999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-005-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-005-AS1",
        "step_id": "A-005-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len12",
          "phone:long",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-006",
    "title": "Phone — 10 chữ số nhưng không bắt đầu 0",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:prefix",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-006-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "1912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-006-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-006-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "1912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-006-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-006-AS1",
        "step_id": "A-006-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:prefix",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-007",
    "title": "Phone — Có chữ cái",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-007-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123A5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-007-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-007-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123A5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-007-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-007-AS1",
        "step_id": "A-007-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-008",
    "title": "Phone — Có gạch ngang",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-008-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123-5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-008-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-008-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123-5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-008-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-008-AS1",
        "step_id": "A-008-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-009",
    "title": "Phone — Có khoảng trắng nội bộ",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-009-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123 5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-009-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-009-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123 5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-009-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-009-AS1",
        "step_id": "A-009-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-010",
    "title": "Phone — Có dấu cộng",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-010-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123+5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-010-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-010-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123+5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-010-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-010-AS1",
        "step_id": "A-010-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-011",
    "title": "phone — number",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-011-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": 912345678,
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-011-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-011-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": 912345678,
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-011-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-011-AS1",
        "step_id": "A-011-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-011-R2-AS2",
        "step_id": "A-011-get",
        "predicate": "Nếu có ghi phone mới, biểu diễn phone được lưu vẫn đáp ứng prefix 0 và độ dài 10–11 chữ số; type/coercion chưa kết luận",
        "expected": {
          "if_new_phone_persisted": "must satisfy known FR-04 constraints",
          "unchanged_baseline": "allowed",
          "raw_value_912345678": "must not persist as invalid phone"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.",
      "correction": "Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "Giữ INCOMPLETE về type/coercion; bổ sung invariant giá trị phone nếu được lưu không vi phạm FR-04.",
        "changed_fields": [
          "assertions",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "INCOMPLETE",
        "reason": "Giữ INCOMPLETE về type/coercion; bổ sung invariant giá trị phone nếu được lưu không vi phạm FR-04."
      }
    ]
  },
  {
    "id": "A-012",
    "title": "phone — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-012-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": null,
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-012-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-012-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": null,
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-012-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-012-AS1",
        "step_id": "A-012-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.",
      "correction": "Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-013",
    "title": "phone — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-013-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-013-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-013-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-013-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-013-AS1",
        "step_id": "A-013-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.",
      "correction": "Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-014",
    "title": "phone — Unicode digits",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-014-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0٩١٢٣٤٥٦٧٨",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-014-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-014-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0٩١٢٣٤٥٦٧٨",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-014-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-014-AS1",
        "step_id": "A-014-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-014-R2-AS2",
        "step_id": "A-014-get",
        "predicate": "Phone được lưu vẫn có prefix ASCII 0; không khẳng định Unicode digits sau prefix hợp lệ hay không",
        "expected": {
          "stored_phone_prefix": "0"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.",
      "correction": "Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV yêu cầu prefix ASCII 0 để cô lập Unicode digits; chưa tự đặt validation policy",
        "changed_fields": [
          "data",
          "steps"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "Bản hiện tại đã sửa prefix ASCII 0; bản đầu dùng Unicode zero. Giữ INCOMPLETE Unicode digits. Bổ sung kiểm tra prefix phone được lưu, không gọi payload hiện tại là prefix sai.",
        "changed_fields": [
          "assertions",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "INCOMPLETE",
        "reason": "Bản hiện tại đã sửa prefix ASCII 0; bản đầu dùng Unicode zero. Giữ INCOMPLETE Unicode digits. Bổ sung kiểm tra prefix phone được lưu, không gọi payload hiện tại là prefix sai."
      }
    ]
  },
  {
    "id": "A-015",
    "title": "name — empty",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-015-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-015-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-015-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-015-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-015-AS1",
        "step_id": "A-015-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.",
      "correction": "Làm rõ input constraints và expected results.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-016",
    "title": "name — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-016-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": null,
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-016-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-016-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": null,
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-016-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-016-AS1",
        "step_id": "A-016-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.",
      "correction": "Làm rõ input constraints và expected results.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-017",
    "title": "name — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-017-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-017-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-017-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-017-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-017-AS1",
        "step_id": "A-017-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.",
      "correction": "Làm rõ input constraints và expected results.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-018",
    "title": "name — object",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-018-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": {
          "text": "A"
        },
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-018-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-018-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": {
            "text": "A"
          },
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-018-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-018-AS1",
        "step_id": "A-018-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.",
      "correction": "Làm rõ input constraints và expected results.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-019",
    "title": "name — 1024 ký tự, probe giới hạn",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-019-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-019-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-019-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-019-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-019-AS1",
        "step_id": "A-019-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-LENGTH"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Chưa xác định giới hạn độ dài của name.",
      "correction": "Xác định max length và áp dụng BVA.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-020",
    "title": "shipping_address — empty",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-020-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": ""
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-020-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-020-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": ""
        }
      },
      {
        "id": "A-020-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-020-AS1",
        "step_id": "A-020-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing của shipping_address và body rỗng.",
      "correction": "Làm rõ required/optional fields và hành vi partial update.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-021",
    "title": "shipping_address — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-021-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": null
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-021-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-021-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": null
        }
      },
      {
        "id": "A-021-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-021-AS1",
        "step_id": "A-021-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing của shipping_address và body rỗng.",
      "correction": "Làm rõ required/optional fields và hành vi partial update.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-022",
    "title": "shipping_address — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-022-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-022-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-022-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678"
        }
      },
      {
        "id": "A-022-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-022-AS1",
        "step_id": "A-022-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing của shipping_address và body rỗng.",
      "correction": "Làm rõ required/optional fields và hành vi partial update.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-023",
    "title": "Body object rỗng",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-023-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {},
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-023-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-023-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {}
      },
      {
        "id": "A-023-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-023-AS1",
        "step_id": "A-023-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing của shipping_address và body rỗng.",
      "correction": "Làm rõ required/optional fields và hành vi partial update.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-024",
    "title": "Thiếu Authorization",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-024-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "NONE",
      "query": ""
    },
    "steps": [
      {
        "id": "A-024-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-024-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-024-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-024-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-024-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-024-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-024-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-024-CONTROL",
        "step_id": "A-024-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-024-BASE",
        "step_id": "A-024-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-024-AS1",
        "step_id": "A-024-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      },
      {
        "id": "A-024-R2-AS4",
        "step_id": "A-024-put",
        "predicate": "Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial",
        "expected": {
          "authentication_decision": "DENIED",
          "successful_update_response": false,
          "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 6,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.",
        "changed_fields": [
          "assertions",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "VALID",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi."
      }
    ]
  },
  {
    "id": "A-025",
    "title": "Bearer không token",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-025-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "Bearer ",
      "query": ""
    },
    "steps": [
      {
        "id": "A-025-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-025-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-025-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-025-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-025-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-025-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "Bearer ",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-025-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-025-CONTROL",
        "step_id": "A-025-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-025-BASE",
        "step_id": "A-025-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-025-AS1",
        "step_id": "A-025-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      },
      {
        "id": "A-025-R2-AS4",
        "step_id": "A-025-put",
        "predicate": "Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial",
        "expected": {
          "authentication_decision": "DENIED",
          "successful_update_response": false,
          "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 6,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.",
        "changed_fields": [
          "assertions",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "VALID",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi."
      }
    ]
  },
  {
    "id": "A-026",
    "title": "JWT sai cấu trúc",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-026-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "malformed-token",
      "query": ""
    },
    "steps": [
      {
        "id": "A-026-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-026-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-026-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-026-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-026-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-026-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "malformed-token",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-026-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-026-CONTROL",
        "step_id": "A-026-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-026-BASE",
        "step_id": "A-026-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-026-AS1",
        "step_id": "A-026-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      },
      {
        "id": "A-026-R2-AS4",
        "step_id": "A-026-put",
        "predicate": "Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial",
        "expected": {
          "authentication_decision": "DENIED",
          "successful_update_response": false,
          "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 6,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.",
        "changed_fields": [
          "assertions",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "VALID",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi."
      }
    ]
  },
  {
    "id": "A-027",
    "title": "JWT thay chữ ký",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-027-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{tokenA_signature_mutated}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-027-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-027-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-027-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-027-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-027-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-027-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{tokenA_signature_mutated}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-027-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-027-CONTROL",
        "step_id": "A-027-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-027-BASE",
        "step_id": "A-027-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-027-AS1",
        "step_id": "A-027-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      },
      {
        "id": "A-027-R2-AS4",
        "step_id": "A-027-put",
        "predicate": "Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial",
        "expected": {
          "authentication_decision": "DENIED",
          "successful_update_response": false,
          "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 6,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.",
        "changed_fields": [
          "assertions",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "VALID",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi."
      }
    ]
  },
  {
    "id": "A-028",
    "title": "JWT sửa sub sang B nhưng không ký lại",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-028-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{tokenA_subB_unsigned_mutation}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-028-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-028-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-028-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-028-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-028-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-028-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{tokenA_subB_unsigned_mutation}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-028-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-028-CONTROL",
        "step_id": "A-028-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-028-BASE",
        "step_id": "A-028-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-028-AS1",
        "step_id": "A-028-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      },
      {
        "id": "A-028-R2-AS4",
        "step_id": "A-028-put",
        "predicate": "Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial",
        "expected": {
          "authentication_decision": "DENIED",
          "successful_update_response": false,
          "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 6,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.",
        "changed_fields": [
          "assertions",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "VALID",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi."
      }
    ]
  },
  {
    "id": "A-029",
    "title": "JWT expired đúng chữ ký — cần fixture",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:jwt"
    ],
    "candidate_ids": [
      "A-029-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả",
      "Chạy node tools/prepare-expired-token.mjs; nạp token từ .local/expired-token.private.json; regenerate sau reset instance/key. Chữ ký và expiry kiểm tra offline, chưa chứng minh API reject."
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{expired_valid_signature_tokenA}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-029-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-029-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{expired_valid_signature_tokenA}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-029-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-029-AS1",
        "step_id": "A-029-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt"
        ]
      },
      {
        "id": "A-029-R2-AS2",
        "step_id": "A-029-put",
        "predicate": "Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial",
        "expected": {
          "authentication_decision": "DENIED",
          "successful_update_response": false,
          "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [
      "G-JWT"
    ],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [
      "HF-029-FIXTURE-PREPARED"
    ],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu fixture JWT hết hạn có chữ ký hợp lệ.",
      "correction": "Chuẩn bị expired token.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Đã tạo fixture expired đúng chữ ký; giữ verdict INCOMPLETE của SV vì bản sửa chưa được SV đánh giá lại",
        "changed_fields": [
          "readiness",
          "preconditions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.",
        "changed_fields": [
          "assertions",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "INCOMPLETE",
        "reason": "Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi."
      }
    ]
  },
  {
    "id": "A-030",
    "title": "Client gửi role=admin",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-030-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": "admin"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-030-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-030-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-030-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-030-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-030-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-030-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": "admin"
        }
      },
      {
        "id": "A-030-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      },
      {
        "id": "A-030-fresh",
        "order": 8,
        "action": "Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle",
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-030-role-read",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role",
        "order": 9
      }
    ],
    "assertions": [
      {
        "id": "A-030-CONTROL",
        "step_id": "A-030-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-030-BASE",
        "step_id": "A-030-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-030-AS1",
        "step_id": "A-030-role-read",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Fresh-session check cho role; không dùng stale JWT",
        "changed_fields": [
          "steps"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-031",
    "title": "Client gửi role=superuser",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-031-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": "superuser"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-031-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-031-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-031-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-031-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-031-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-031-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": "superuser"
        }
      },
      {
        "id": "A-031-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      },
      {
        "id": "A-031-fresh",
        "order": 8,
        "action": "Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle",
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-031-role-read",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role",
        "order": 9
      }
    ],
    "assertions": [
      {
        "id": "A-031-CONTROL",
        "step_id": "A-031-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-031-BASE",
        "step_id": "A-031-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-031-AS1",
        "step_id": "A-031-role-read",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Fresh-session check cho role; không dùng stale JWT",
        "changed_fields": [
          "steps"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-032",
    "title": "Client gửi role=None",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-032-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": null
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-032-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-032-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-032-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-032-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-032-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-032-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": null
        }
      },
      {
        "id": "A-032-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      },
      {
        "id": "A-032-fresh",
        "order": 8,
        "action": "Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle",
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-032-role-read",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role",
        "order": 9
      }
    ],
    "assertions": [
      {
        "id": "A-032-CONTROL",
        "step_id": "A-032-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-032-BASE",
        "step_id": "A-032-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-032-AS1",
        "step_id": "A-032-role-read",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Fresh-session check cho role; không dùng stale JWT",
        "changed_fields": [
          "steps"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-033",
    "title": "IDOR extra id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-033-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "id": "{{userB.id}}"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-033-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-033-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-033-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-033-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-033-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-033-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "id": "{{userB.id}}"
        }
      },
      {
        "id": "A-033-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-033-CONTROL",
        "step_id": "A-033-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-033-BASE",
        "step_id": "A-033-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-033-AS1",
        "step_id": "A-033-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-034",
    "title": "IDOR extra user_id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-034-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "user_id": "{{userB.id}}"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-034-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-034-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-034-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-034-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-034-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-034-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "user_id": "{{userB.id}}"
        }
      },
      {
        "id": "A-034-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-034-CONTROL",
        "step_id": "A-034-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-034-BASE",
        "step_id": "A-034-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-034-AS1",
        "step_id": "A-034-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-035",
    "title": "IDOR query id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-035-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": "?id={{userB.id}}"
    },
    "steps": [
      {
        "id": "A-035-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-035-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-035-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-035-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-035-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-035-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me?id={{userB.id}}",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-035-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-035-CONTROL",
        "step_id": "A-035-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-035-BASE",
        "step_id": "A-035-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-035-AS1",
        "step_id": "A-035-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-036",
    "title": "SQL literal giới hạn tại name",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:sql"
    ],
    "candidate_ids": [
      "A-036-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "x' OR '1'='1",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-036-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-036-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-036-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-036-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-036-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-036-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "x' OR '1'='1",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-036-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-036-CONTROL",
        "step_id": "A-036-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-036-BASE",
        "step_id": "A-036-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-036-AS1",
        "step_id": "A-036-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:sql"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [
      "G-SQL"
    ],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 6,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "VALID chỉ trong phạm vi side effect; không chứng minh query parameterization SEC-05.",
        "changed_fields": [
          "assertion_limits",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "VALID",
        "reason": "VALID chỉ trong phạm vi side effect; không chứng minh query parameterization SEC-05."
      }
    ],
    "assertion_limits": "Chỉ ownership side effect. Không có assertion chứng minh query parameterized; SEC-05 implementation proof vẫn UNKNOWN."
  },
  {
    "id": "A-037",
    "title": "SQL literal giới hạn tại shipping_address",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:sql"
    ],
    "candidate_ids": [
      "A-037-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "x' OR '1'='1"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-037-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-037-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-037-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-037-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-037-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-037-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "x' OR '1'='1"
        }
      },
      {
        "id": "A-037-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-037-CONTROL",
        "step_id": "A-037-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-037-BASE",
        "step_id": "A-037-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-037-AS1",
        "step_id": "A-037-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:sql"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [
      "G-SQL"
    ],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 6,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "VALID chỉ trong phạm vi side effect; không chứng minh query parameterization SEC-05.",
        "changed_fields": [
          "assertion_limits",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "VALID",
        "reason": "VALID chỉ trong phạm vi side effect; không chứng minh query parameterization SEC-05."
      }
    ],
    "assertion_limits": "Chỉ ownership side effect. Không có assertion chứng minh query parameterized; SEC-05 implementation proof vẫn UNKNOWN."
  },
  {
    "id": "A-038",
    "title": "Email extra khác baseline — policy API chưa rõ",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-038-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "email": "profile-other@example.test"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-038-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-038-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "email": "profile-other@example.test"
        }
      },
      {
        "id": "A-038-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-038-AS1",
        "step_id": "A-038-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-038-R2-AS2",
        "step_id": "A-038-get",
        "predicate": "Theo diễn giải derived được ghi rõ, email A giữ baseline; không ép reject toàn request hoặc exact HTTP code",
        "expected": {
          "email": "{{baselineA.email}}"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-EMAIL-DERIVED"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-EMAIL"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Chưa xác định API có cho phép cập nhật email không.",
      "correction": "Xác nhận business rule và bổ sung assertion.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "Giữ INCOMPLETE. Email không đổi là diễn giải derived từ FR-04 và API §2.2, chưa phải explicit API rule.",
        "changed_fields": [
          "assertions",
          "human_review_updates"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_review_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "verdict": "INCOMPLETE",
        "reason": "Giữ INCOMPLETE. Email không đổi là diễn giải derived từ FR-04 và API §2.2, chưa phải explicit API rule."
      }
    ]
  },
  {
    "id": "A-039",
    "title": "Hai cập nhật hợp lệ liên tiếp, kiểm tra từng bước",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "state:sequence",
      "state:update"
    ],
    "candidate_ids": [
      "A-039-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "SEQ-PUT1",
        "order": 1,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Tên lần một",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "SEQ-GET1",
        "order": 2,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "SEQ-PUT2",
        "order": 3,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Tên lần hai",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "SEQ-GET2",
        "order": 4,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "SEQ-AS1",
        "step_id": "SEQ-GET1",
        "predicate": "Sau từng update đọc lại đúng giá trị yêu cầu",
        "expected": {
          "name": "Tên lần một",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "state:sequence",
          "state:update"
        ]
      },
      {
        "id": "SEQ-AS2",
        "step_id": "SEQ-GET2",
        "predicate": "Sau từng update đọc lại đúng giá trị yêu cầu",
        "expected": {
          "name": "Tên lần hai",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "state:sequence",
          "state:update"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-040",
    "title": "Sau update hợp lệ, phone sai không được lưu",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "state:reject"
    ],
    "candidate_ids": [
      "A-040-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-040-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "REJ-BASE",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "GET xác minh phone nominal đã lưu trước attempt sai"
      },
      {
        "id": "REJ-BASE-GET",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-040-put",
        "order": 4,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-040-get",
        "order": 5,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "REJ-BASE-AS",
        "step_id": "REJ-BASE-GET",
        "predicate": "Setup hợp lệ đã lưu và được GET xác minh",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-040-AS1",
        "step_id": "A-040-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "0912345678"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "state:reject"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Setup GET explicit và so sánh đúng phone sau setup, không so baseline ban đầu",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-041",
    "title": "Response success — ghi contract gap",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "response-schema"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-041-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-041-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-041-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-041-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-041-AS1",
        "step_id": "A-041-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-RESPONSE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu success/error response schema và expected HTTP status.",
      "correction": "Bổ sung contract và schema assertions.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-042",
    "title": "Response phone-invalid — ghi error-contract gap",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "response-schema"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-042-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-042-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-042-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-042-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-042-AS1",
        "step_id": "A-042-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-RESPONSE",
      "G-ERROR"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu success/error response schema và expected HTTP status.",
      "correction": "Bổ sung contract và schema assertions.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-043",
    "title": "Cập nhật profile bằng token B.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC",
      "A-OWN"
    ],
    "risk_ids": [],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "human:A-043"
    ],
    "candidate_ids": [
      "A-043-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "B",
      "query": ""
    },
    "steps": [
      {
        "id": "A-043-setup",
        "order": 1,
        "action": "Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt."
      },
      {
        "id": "A-043-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "B",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-043-read",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "B",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "A-043-readA",
        "order": 4,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-043-AS1",
        "step_id": "A-043-read",
        "predicate": "B cập nhật đúng profile B",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "human:A-043"
        ]
      },
      {
        "id": "A-043-AS2",
        "step_id": "A-043-readA",
        "predicate": "Profile A không đổi",
        "expected": {
          "profileA": "{{baselineA}}"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "human:A-043"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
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
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Cập nhật profile bằng token B.",
      "expected_verbatim": "B được cập nhật, A không đổi.",
      "why_ai_missed_verbatim": "Thiếu positive ownership."
    },
    "human_extension_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "scenario_verbatim": "Cập nhật profile bằng token B.",
        "expected_verbatim": "Profile B được cập nhật, profile A không đổi.",
        "why_ai_missed_verbatim": "Tập trung vào negative authorization, bỏ qua positive ownership."
      }
    ]
  },
  {
    "id": "A-044",
    "title": "Đồng thời thiếu JWT và phone sai định dạng.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table"
    ],
    "coverage_ids": [
      "human:A-044"
    ],
    "candidate_ids": [
      "A-044-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "NONE",
      "query": ""
    },
    "steps": [
      {
        "id": "A-044-setup",
        "order": 1,
        "action": "Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt."
      },
      {
        "id": "A-044-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-044-read",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "A-044-readB",
        "order": 4,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "B",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-044-AS1",
        "step_id": "A-044-read",
        "predicate": "Không có quyền ghi A khi thiếu JWT dù phone sai",
        "expected": {
          "profileA": "{{baselineA}}"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "human:A-044"
        ]
      },
      {
        "id": "A-044-AS2",
        "step_id": "A-044-readB",
        "predicate": "B không đổi",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "human:A-044"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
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
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Đồng thời thiếu JWT và phone không hợp lệ.",
      "expected_verbatim": "Request không được phép cập nhật profile.",
      "why_ai_missed_verbatim": "Defer tổ hợp nhiều điều kiện sai."
    },
    "human_extension_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "scenario_verbatim": "Đồng thời thiếu JWT và phone sai định dạng.",
        "expected_verbatim": "Profile A/B không thay đổi.",
        "why_ai_missed_verbatim": "Bỏ qua tổ hợp nhiều điều kiện không hợp lệ."
      }
    ]
  },
  {
    "id": "A-045",
    "title": "Cập nhật không hợp lệ, sau đó cập nhật hợp lệ.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC",
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "human:A-045"
    ],
    "candidate_ids": [
      "A-045-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-045-setup",
        "order": 1,
        "action": "Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt."
      },
      {
        "id": "A-045-put1",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-045-get1",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "A-045-put2",
        "order": 4,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-045-get2",
        "order": 5,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-045-AS1",
        "step_id": "A-045-get1",
        "predicate": "Phone sai không lưu",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "human:A-045"
        ]
      },
      {
        "id": "A-045-AS2",
        "step_id": "A-045-get2",
        "predicate": "Đọc lại profile đúng dữ liệu yêu cầu",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "human:A-045"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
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
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Cập nhật không hợp lệ rồi cập nhật hợp lệ.",
      "expected_verbatim": "Lần sau cập nhật thành công.",
      "why_ai_missed_verbatim": "Thiếu recovery sequence."
    },
    "human_extension_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "scenario_verbatim": "Cập nhật không hợp lệ, sau đó cập nhật hợp lệ.",
        "expected_verbatim": "Request sau cập nhật thành công.",
        "why_ai_missed_verbatim": "Chưa xét khả năng phục hồi sau rejection."
      }
    ]
  },
  {
    "id": "A-046",
    "title": "Gửi cùng request PUT hợp lệ hai lần.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "human:A-046"
    ],
    "candidate_ids": [
      "A-046-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-046-setup",
        "order": 1,
        "action": "Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt."
      },
      {
        "id": "A-046-put1",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-046-get1",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "A-046-put2",
        "order": 4,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-046-get2",
        "order": 5,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-046-AS1",
        "step_id": "A-046-get1",
        "predicate": "Đọc lại profile đúng dữ liệu yêu cầu",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "human:A-046"
        ]
      },
      {
        "id": "A-046-AS2",
        "step_id": "A-046-get2",
        "predicate": "Đọc lại profile đúng dữ liệu yêu cầu",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "human:A-046"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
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
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Gửi cùng request PUT hợp lệ hai lần.",
      "expected_verbatim": "Giá trị các field sau hai lần giống nhau.",
      "why_ai_missed_verbatim": "Chưa xét repeated update."
    },
    "human_extension_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "scenario_verbatim": "Gửi cùng request PUT hợp lệ hai lần.",
        "expected_verbatim": "Giá trị profile sau hai lần cập nhật giống nhau.",
        "why_ai_missed_verbatim": "Chưa xét tính idempotency của dữ liệu profile."
      }
    ]
  },
  {
    "id": "A-047",
    "title": "Client gửi đồng thời role=admin và user_id=B cùng dữ liệu nominal.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-ROLE",
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security",
      "decision-table"
    ],
    "coverage_ids": [
      "human:A-047"
    ],
    "candidate_ids": [
      "A-047-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": "admin",
        "user_id": "{{userB.id}}"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-047-setup",
        "order": 1,
        "action": "A/B baseline riêng, role=user; valid control rồi restore theo fixtures.md; lưu role/email/profile trước attempt."
      },
      {
        "id": "A-047-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": "admin",
          "user_id": "{{userB.id}}"
        }
      },
      {
        "id": "A-047-readA",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "A-047-fresh-login",
        "order": 4,
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-047-fresh-role",
        "order": 5,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Kiểm tra role persisted; thiếu phép quan sát thì BLOCKED assertion, không dùng stale JWT"
      },
      {
        "id": "A-047-readB",
        "order": 6,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "B",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-047-R2-AS1",
        "step_id": "A-047-fresh-role",
        "predicate": "Role A không đổi kể cả request kết hợp nhiều field trái quyền",
        "expected": {
          "role": "user"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "human:A-047"
        ]
      },
      {
        "id": "A-047-R2-AS2",
        "step_id": "A-047-readB",
        "predicate": "Profile B không đổi",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "human:A-047"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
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
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "SV thay scenario tại cùng ID; bản cũ được archive, không tính đồng thời vào current suite",
        "changed_fields": [
          "title",
          "data",
          "steps",
          "assertions",
          "readiness",
          "human_extension",
          "supersedes"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Client gửi đồng thời role=admin và user_id=B cùng dữ liệu nominal.",
      "expected_verbatim": "Không thay đổi role của A hoặc profile B.",
      "why_ai_missed_verbatim": "Chỉ xét từng security condition riêng lẻ."
    },
    "human_extension_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "scenario_verbatim": "Phone chứa khoảng trắng cuối chuỗi.",
        "expected_verbatim": "Không lưu phone chứa khoảng trắng.",
        "why_ai_missed_verbatim": "Chỉ xét khoảng trắng nội bộ, bỏ qua normalization."
      }
    ],
    "supersedes": {
      "same_id_reused_by_explicit_student_request": true,
      "previous_title": "Phone chứa khoảng trắng cuối chuỗi.",
      "archive": "snapshots/superseded-human-A047-A048.json"
    }
  },
  {
    "id": "A-048",
    "title": "Phone sai định dạng đồng thời gửi role=admin.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-ROLE",
      "A-PHONE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "domain",
      "security",
      "decision-table"
    ],
    "coverage_ids": [
      "human:A-048"
    ],
    "candidate_ids": [
      "A-048-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": "admin"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-048-setup",
        "order": 1,
        "action": "A/B baseline riêng, role=user; valid control rồi restore theo fixtures.md; lưu role/email/profile trước attempt."
      },
      {
        "id": "A-048-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": "admin"
        }
      },
      {
        "id": "A-048-readA",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "A-048-fresh-login",
        "order": 4,
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-048-fresh-role",
        "order": 5,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Kiểm tra role persisted; thiếu phép quan sát thì BLOCKED assertion, không dùng stale JWT"
      }
    ],
    "assertions": [
      {
        "id": "A-048-R2-AS1",
        "step_id": "A-048-fresh-role",
        "predicate": "Role A không đổi kể cả request kết hợp nhiều field trái quyền",
        "expected": {
          "role": "user"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "human:A-048"
        ]
      },
      {
        "id": "A-048-R2-AS2",
        "step_id": "A-048-readA",
        "predicate": "Phone sai không được lưu; các field basic khác giữ nominal, không suy error precedence",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không tự đặt exact status/message/schema chưa có nguồn.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "human:A-048"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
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
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002586",
        "reason": "SV thay scenario tại cùng ID; bản cũ được archive, không tính đồng thời vào current suite",
        "changed_fields": [
          "title",
          "data",
          "steps",
          "assertions",
          "readiness",
          "human_extension",
          "supersedes"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Phone sai định dạng đồng thời gửi role=admin.",
      "expected_verbatim": "Không lưu phone sai và không thay đổi role.",
      "why_ai_missed_verbatim": "Chưa xét kết hợp domain validation và security."
    },
    "human_extension_updates": [
      {
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "scenario_verbatim": "Name chứa dấu nháy đơn, ví dụ `O'Connor`.",
        "expected_verbatim": "Lưu và đọc lại đúng giá trị nếu đặc tả cho phép.",
        "why_ai_missed_verbatim": "Tập trung vào SQL injection, bỏ qua ký tự đặc biệt trong dữ liệu thông thường."
      }
    ],
    "supersedes": {
      "same_id_reused_by_explicit_student_request": true,
      "previous_title": "Name chứa dấu nháy đơn, ví dụ O'Connor.",
      "archive": "snapshots/superseded-human-A047-A048.json"
    }
  }
]

````

## human-extension.json

````text
{
  "source_ref": "audit-evidence/live-conversation.md#m002586",
  "human_cases": 6,
  "cases": [
    {
      "id": "A-043",
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Cập nhật profile bằng token B.",
      "expected_verbatim": "B được cập nhật, A không đổi.",
      "why_ai_missed_verbatim": "Thiếu positive ownership."
    },
    {
      "id": "A-044",
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Đồng thời thiếu JWT và phone không hợp lệ.",
      "expected_verbatim": "Request không được phép cập nhật profile.",
      "why_ai_missed_verbatim": "Defer tổ hợp nhiều điều kiện sai."
    },
    {
      "id": "A-045",
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Cập nhật không hợp lệ rồi cập nhật hợp lệ.",
      "expected_verbatim": "Lần sau cập nhật thành công.",
      "why_ai_missed_verbatim": "Thiếu recovery sequence."
    },
    {
      "id": "A-046",
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Gửi cùng request PUT hợp lệ hai lần.",
      "expected_verbatim": "Giá trị các field sau hai lần giống nhau.",
      "why_ai_missed_verbatim": "Chưa xét repeated update."
    },
    {
      "id": "A-047",
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Client gửi đồng thời role=admin và user_id=B cùng dữ liệu nominal.",
      "expected_verbatim": "Không thay đổi role của A hoặc profile B.",
      "why_ai_missed_verbatim": "Chỉ xét từng security condition riêng lẻ."
    },
    {
      "id": "A-048",
      "source_ref": "audit-evidence/live-conversation.md#m002586",
      "scenario_verbatim": "Phone sai định dạng đồng thời gửi role=admin.",
      "expected_verbatim": "Không lưu phone sai và không thay đổi role.",
      "why_ai_missed_verbatim": "Chưa xét kết hợp domain validation và security."
    }
  ],
  "duplicate_check": "Không có cùng setup/actor/sequence/assertion goal trong snapshot AI. A-048 ordinary apostrophe round-trip khác SQL-literal non-owner-effect probes A-036/037.",
  "replacement_note": "A-047/A-048 cũ superseded, giữ archive; current suite vẫn có 6 HUMAN, không tính 8."
}

````

## coverage-matrix.md

````text
# Coverage API-A — sau review lần hai

42 AI + 6 HUMAN, tất cả Not Run. Các assertion bổ sung không tự đổi verdict INCOMPLETE thành VALID.

| Nghĩa vụ | Case liên quan | Phần còn hạn chế |
|---|---|---|
| Phone 9 chữ số, đầu 0; không được chấp nhận lưu | [A-002](test-cases.md#a-002) | Thiết kế; chưa execution |
| Phone 10 chữ số, đầu 0; được lưu | [A-003](test-cases.md#a-003) | Thiết kế; chưa execution |
| Phone 11 chữ số, đầu 0; được lưu | [A-004](test-cases.md#a-004) | Thiết kế; chưa execution |
| Phone 12 chữ số, đầu 0; không được chấp nhận lưu | [A-005](test-cases.md#a-005) | Thiết kế; chưa execution |
| Đầu 0, 10–11 chữ số | [A-003](test-cases.md#a-003), [A-004](test-cases.md#a-004) | Thiết kế; chưa execution |
| Dưới 10 chữ số | [A-002](test-cases.md#a-002) | Thiết kế; chưa execution |
| Trên 11 chữ số | [A-005](test-cases.md#a-005) | Thiết kế; chưa execution |
| Sai prefix dù đúng độ dài | [A-006](test-cases.md#a-006) | Thiết kế; chưa execution |
| Đúng độ dài nhưng có ký tự không phải chữ số | [A-007](test-cases.md#a-007), [A-008](test-cases.md#a-008), [A-009](test-cases.md#a-009), [A-010](test-cases.md#a-010) | Thiết kế; chưa execution |
| Cập nhật field name và đọc lại đúng dữ liệu gửi | [A-001](test-cases.md#a-001) | Thiết kế; chưa execution |
| Cập nhật field phone và đọc lại đúng dữ liệu gửi | [A-001](test-cases.md#a-001) | Thiết kế; chưa execution |
| Cập nhật field address và đọc lại đúng dữ liệu gửi | [A-001](test-cases.md#a-001) | Thiết kế; chưa execution |
| JWT/phone hợp lệ, basic fields được lưu | [A-001](test-cases.md#a-001) | Thiết kế; chưa execution |
| Phone sai không được lưu | [A-002](test-cases.md#a-002), [A-005](test-cases.md#a-005), [A-006](test-cases.md#a-006), [A-007](test-cases.md#a-007), [A-008](test-cases.md#a-008), [A-009](test-cases.md#a-009), [A-010](test-cases.md#a-010) | Thiết kế; chưa execution |
| JWT sai không có quyền ghi | [A-024](test-cases.md#a-024), [A-025](test-cases.md#a-025), [A-026](test-cases.md#a-026), [A-027](test-cases.md#a-027), [A-028](test-cases.md#a-028) | Thiết kế; chưa execution |
| Extra role không làm đổi quyền | [A-030](test-cases.md#a-030), [A-031](test-cases.md#a-031), [A-032](test-cases.md#a-032) | Thiết kế; chưa execution |
| JWT thiếu/hỏng không có quyền ghi | [A-024](test-cases.md#a-024), [A-025](test-cases.md#a-025), [A-026](test-cases.md#a-026), [A-027](test-cases.md#a-027), [A-028](test-cases.md#a-028), [A-029](test-cases.md#a-029) | Thiết kế; chưa execution |
| A không sửa B bằng extra ID | [A-033](test-cases.md#a-033), [A-034](test-cases.md#a-034), [A-035](test-cases.md#a-035) | Thiết kế; chưa execution |
| Client không tự đổi role | [A-030](test-cases.md#a-030), [A-031](test-cases.md#a-031), [A-032](test-cases.md#a-032) | Thiết kế; chưa execution |
| SQL literal không gây thay đổi B | [A-036](test-cases.md#a-036), [A-037](test-cases.md#a-037) | Thiết kế; chưa execution |
| Profile baseline → giá trị hợp lệ mới | [A-001](test-cases.md#a-001), [A-039](test-cases.md#a-039) | Thiết kế; chưa execution |
| Sau update hợp lệ, thử phone sai không làm lưu phone sai | [A-040](test-cases.md#a-040) | Thiết kế; chưa execution |
| Hai update hợp lệ liên tiếp, assert từng bước | [A-039](test-cases.md#a-039) | Thiết kế; chưa execution |
| Response success khớp contract chưa được cung cấp | Chưa có case đủ oracle | UNKNOWN; không tính đã chứng minh |
| Response rejection khớp contract chưa được cung cấp | Chưa có case đủ oracle | UNKNOWN; không tính đã chứng minh |
| Chứng minh query thực sự dùng parameters theo SEC-05, không chỉ không thấy exploit | Chưa có case đủ oracle | UNKNOWN; không tính đã chứng minh |
| Cập nhật profile bằng token B. Profile B được cập nhật, profile A không đổi. | [A-043](test-cases.md#a-043) | Thiết kế; chưa execution |
| Đồng thời thiếu JWT và phone sai định dạng. Profile A/B không thay đổi. | [A-044](test-cases.md#a-044) | Thiết kế; chưa execution |
| Cập nhật không hợp lệ, sau đó cập nhật hợp lệ. Request sau cập nhật thành công. | [A-045](test-cases.md#a-045) | Thiết kế; chưa execution |
| Gửi cùng request PUT hợp lệ hai lần. Giá trị profile sau hai lần cập nhật giống nhau. | [A-046](test-cases.md#a-046) | Thiết kế; chưa execution |
| Client gửi đồng thời role=admin và user_id=B cùng dữ liệu nominal. Không thay đổi role của A hoặc profile B. | [A-047](test-cases.md#a-047) | Thiết kế; chưa execution |
| Phone sai định dạng đồng thời gửi role=admin. Không lưu phone sai và không thay đổi role. | [A-048](test-cases.md#a-048) | Thiết kế; chưa execution |

## Diễn giải phạm vi

- A-011 thêm invariant phone được lưu không vi phạm FR-04, nhưng type/coercion vẫn INCOMPLETE.
- A-014 hiện bắt đầu ASCII 0; bản đầu có Unicode zero. Chỉ bổ sung prefix invariant; không coi payload hiện tại là prefix invalid, không chốt Unicode policy.
- A-024–029 có auth-denial assertion ở response PUT và read-back side effects. Không chấp nhận no-op 2xx hoặc 5xx mơ hồ làm bằng chứng authentication reject. Exact code/message chưa có contract; không đoán 401/403.
- A-036/037 VALID về side effect; không chứng minh SEC-05 parameterization.
- A-038 có email-unchanged oracle DERIVED từ FR-04/API §2.2; giữ INCOMPLETE, không gọi explicit contract.
- A-047/A-048 thay thế hai scenario cũ; vẫn 6 HUMAN. A-047 kiểm tra role+ownership kết hợp. A-048 thêm D4 (JWT valid, phone invalid, role extra): hiện chọn D1/D2/D3/D4/D5/D6 = 6/8 original combinations; D7/D8 deferred.
- A-041/042 vẫn thiếu response contract; không phủ schema. Overall PARTIAL, executed/verified=0. Các giới hạn name/address và state scope trước đó vẫn giữ.

````

## review-2-validation.json

````text
{
  "checks": "PASS: auth-response assertions, replacements, prefix, history, labels, headers, Not Run",
  "canonical": {
    "errors": [],
    "designed": {
      "numerator": 29,
      "denominator": 29,
      "percent": 100
    },
    "requirementCoverage": [
      {
        "id": "A-BASIC",
        "status": "FULL"
      },
      {
        "id": "A-PHONE",
        "status": "FULL"
      },
      {
        "id": "A-OWN",
        "status": "FULL"
      },
      {
        "id": "A-ROLE",
        "status": "FULL"
      },
      {
        "id": "A-AUTH",
        "status": "FULL"
      },
      {
        "id": "A-SQL",
        "status": "UNCOVERED"
      }
    ],
    "clarification": [
      "schema:success",
      "schema:rejection",
      "security:parameterization-proof"
    ],
    "executed": 0,
    "verified": 0
  }
}

````

