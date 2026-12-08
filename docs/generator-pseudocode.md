# Pseudocode — AI-driven API test generator

Đầu vào: nguồn yêu cầu/API contract, scope operations, context/fixtures, output path, cấu hình headers, coverage targets và review budget. Đầu ra là test design có truy vết; thực thi API là tác vụ riêng. Contract hiện hành: [1.1](../.agents/skills/api-test-generator/references/contract.md).

```text
GENERATE(input, prior_run = null):
    context = normalize(input)
    sources = register_actual_sources_with_versions_locators(context)
    requirements, api_model, gaps = analyze_sources(sources, context.scope)
    # Missing data blocks only dependent work; never invent an expected value.
    routes = assess_all_five_techniques(requirements, api_model)
    # Each route: SELECTED / NOT_APPLICABLE / DEFERRED / UNAVAILABLE + reason.
    analyses = {}
    for route in dependency_order(routes):
        if route.SELECTED:
            analyses[route] = APPLY_SKILL(route.skill,
                mode = analysis_only,
                shared_sources = sources, requirements = requirements,
                model = api_model, context = context, feedback = [])
    analyses = resolve_handoffs_with_budget(analyses, context)
    obligations, local_to_global_ids = merge_models(analyses)
    # Keep different predicates even for the same request.
    # Equivalent obligations require proof and preserved aliases/source mapping.
    denominators = establish_coverage_scope_before_generation(obligations)
    targets = normalize_targets_by_metric(context.configuration, denominators)
    # No supplied percentage means no invented percentage; retain required obligations.
    cases = generate_once_from_candidates_and_uncovered_obligations(analyses)
    attach_origin_and_empty_human_review(cases)
    preserve_prior_origin_reviews_and_append_revision_history(cases, prior_run)
    save_immutable_initial_snapshot(cases)

    for review_round in 0 .. configured_max_revisions(default = 2):
        coverage = compute_designed_coverage_from_qualifying_assertions(cases)
        target_results = compare_targets(coverage, targets, denominators)
        # Per metric: MET / NOT_MET / UNASSESSABLE / NOT_APPLICABLE + evidence.
        findings = AI_REVIEW(sources, analyses, obligations, cases)
        findings += findings_for_unmet_targets_and_required_obligations(
            target_results, obligations, coverage)
        findings += check_references_readiness_and_export_consistency(cases)
        if no_actionable_findings: break
        if no_supported_progress: break  # Preserve unmet targets/findings at export.
        if review_round == configured_max_revisions: break
        for finding in findings:
            if finding.concerns_model_or_oracle:
                owner = route_owning_the_model(finding)
                analyses[owner] = APPLY_SKILL(owner, analysis_only, feedback=finding)
                reprocess_affected_handoffs_with_budget()
            else:
                revise_affected_case_data_steps_assertions(finding)
        obligations = remerge_preserving_ids_aliases_and_uncovered_items(analyses)
        # Generate missing tests from known obligations, or repair weak assertions/setup.
        cases = add_missing_and_revise_affected_cases_preserving_human_records(cases)
        denominators = reconcile_scope_changes_with_source_and_history(obligations)
        # Never remove/defer obligations or lower targets just to pass review.
        append_change_history()

    coverage = compute_designed_coverage_from_qualifying_assertions(cases)
    # READY + feasible setup + oracle-backed assertion checking the predicate.
    # Observation-only probes do not cover requirements.
    # Setup edges count only when asserted. Conditional schema branches need fixtures.
    # Reduced-rule mapping is not execution of each original combination.
    target_results = compare_targets(coverage, targets, denominators)
    report_targets_actuals_shortfalls_and_unassessable_items(target_results)
    report_requirements_as_FULL_PARTIAL_UNCOVERED()
    report_each_coverage_kind_and_unknown_infeasible_deferred_items()
    status = BLOCKED if no_supported_scope else
             PARTIAL if material_gap_or_finding_or_unmet_or_unassessable_target else COMPLETE_WITH_AI_REVIEW
    export_manifest_analysis_matrix_cases_review_gaps_audit_and_snapshot(status)
    # actual=null; execution_status=Not Run; evidence=[]; bug_links=[]
    return artifact_paths, limitations, status
```

`APPLY_SKILL` nghĩa là AI đọc và thực hiện hướng dẫn skill trong ngữ cảnh đang làm việc; không phải tên một executable hay lời gọi LLM API đã được triển khai. Tool kiểm tra dữ liệu ở repo chỉ kiểm tra một số bất biến của export, không thay thế AI phân tích ngữ nghĩa.

Không có human checkpoint trong `GENERATE`. Sau export, con người review và phản hồi cho lần cập nhật tiếp theo; verdict thật chỉ ghi khi có nguồn review. Khi thay mục tiêu test thì tạo ID mới, giữ lineage. Chỉ gộp duplicate nếu không mất setup, assertions và hồ sơ review riêng.

Khi xuất Postman, cấu hình base URL, credentials bằng biến và required headers cho cả setup, main requests, verification và cleanup. Không lấy response thực tế làm expected. Chưa có fixture/oracle thì giữ case blocked/clarification và nghĩa vụ chưa phủ.

## Điều kiện kiểm tra coverage targets

Mỗi vòng AI review tính lại **designed coverage** trước khi quyết định dừng. Mục tiêu được khai báo riêng theo metric: requirements FULL, classes, boundary points, decision rules gốc/rút gọn, states/transitions, security checks hoặc schema constraints; không gộp chúng thành một phần trăm chung. Số lượng case là mục tiêu riêng, không thay cho coverage.

- **MET:** đạt ngưỡng cấu hình bằng các test READY có setup khả thi và assertion/oracle thực sự kiểm chứng nghĩa vụ. Test chỉ gắn ID hoặc probe quan sát không tăng tử số.
- **NOT_MET:** đánh giá được nhưng còn thiếu; tạo finding với metric, target, actual, obligation IDs còn thiếu và skill sở hữu. Lượt sửa bổ sung case hoặc sửa setup/assertion tương ứng.
- **UNASSESSABLE:** còn thiếu model, oracle hoặc fixture khiến không thể chứng minh đạt mục tiêu; giữ gap/finding và phần chưa phủ, không tính như MET.
- **NOT_APPLICABLE:** metric thực sự không áp dụng, có lý do; mẫu số rỗng hiển thị N/A, không tự đổi thành 100%. Thiếu dữ liệu xác định mẫu số là UNASSESSABLE, không phải N/A.

Ví dụ: mục tiêu 100% của 4 boundary points, mới có assertion hợp lệ cho 3 điểm → NOT_MET, finding chỉ ra điểm thứ tư. Thêm test có oracle/fixture phù hợp rồi review lại; nếu thiếu oracle hoặc hết hai vòng sửa thì xuất PARTIAL kèm shortfall, không sửa mục tiêu xuống 75%.

Đạt các tỷ lệ mục tiêu chưa đủ để kết luận hoàn tất nếu vẫn còn nghĩa vụ bắt buộc chưa được kiểm tra hoặc gap/finding ảnh hưởng scope. Không có target cấu hình thì vẫn review nghĩa vụ bắt buộc và công bố coverage thực tế. Không tự đặt mục tiêu 100% cho mọi metric.
