package com.appscrip.device_operations_tracking_system.controller;

import com.appscrip.device_operations_tracking_system.service.RuleService;
import org.springframework.web.bind.annotation.*;
import com.appscrip.device_operations_tracking_system.dto.CreateRuleRequest;
import com.appscrip.device_operations_tracking_system.entity.RuleEntity;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import com.appscrip.device_operations_tracking_system.dto.UpdateRuleRequest;



import java.util.List;

@RestController
@RequestMapping("/api/rules")
public class RuleController {
    private final RuleService ruleService;

    public RuleController(RuleService ruleService) {
        this.ruleService = ruleService;
    }

    @PostMapping
    public ResponseEntity<RuleEntity> createRule(
            @Valid @RequestBody CreateRuleRequest request) {

        RuleEntity savedRule = ruleService.createRule(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedRule);
    }

    @GetMapping
    public List<RuleEntity> getAllRules() {
        return ruleService.getAllRules();
    }

    @GetMapping("/{id}")
    public RuleEntity getRuleById(@PathVariable Long id) {
        return ruleService.getRuleById(id);
    }
    @PutMapping("/{id}")
    public RuleEntity updateRule(
            @PathVariable Long id,
            @Valid @RequestBody UpdateRuleRequest request) {
        return ruleService.updateRule(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRule(@PathVariable Long id) {
        ruleService.deleteRule(id);
        return ResponseEntity.noContent().build();
    }
}
