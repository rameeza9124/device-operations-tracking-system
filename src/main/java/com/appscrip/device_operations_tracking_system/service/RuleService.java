package com.appscrip.device_operations_tracking_system.service;

import com.appscrip.device_operations_tracking_system.dto.CreateRuleRequest;
import com.appscrip.device_operations_tracking_system.dto.UpdateRuleRequest;

import com.appscrip.device_operations_tracking_system.entity.RuleEntity;
import com.appscrip.device_operations_tracking_system.repository.RuleRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RuleService {
    private final RuleRepository ruleRepository;

    public RuleService(RuleRepository ruleRepository) {
        this.ruleRepository = ruleRepository;
    }

    public RuleEntity createRule(CreateRuleRequest request) {

        String condition = request.getConditionType();

        if (!condition.equals("GREATER_THAN")
                && !condition.equals("LESS_THAN")
                && !condition.equals("NO_REPORT")) {
            throw new IllegalArgumentException("Invalid condition type");
        }

        if (condition.equals("GREATER_THAN") || condition.equals("LESS_THAN")) {
            if (request.getThreshold() == null) {
                throw new IllegalArgumentException("Threshold is required");
            }
        }

        if (condition.equals("NO_REPORT")) {
            if (request.getDurationSeconds() == null
                    || request.getDurationSeconds() <= 0) {
                throw new IllegalArgumentException("Valid duration is required");
            }
        }

        RuleEntity rule = new RuleEntity();

        rule.setRuleName(request.getRuleName());
        rule.setEventType(request.getEventType());
        rule.setConditionType(request.getConditionType());
        rule.setThreshold(request.getThreshold());
        rule.setDurationSeconds(request.getDurationSeconds());
        rule.setSeverity(request.getSeverity());
        rule.setEnabled(request.getEnabled());
        rule.setFieldName(request.getFieldName());

        return ruleRepository.save(rule);
    }

    public List<RuleEntity> getAllRules() {
        return ruleRepository.findAll();
    }

    public RuleEntity getRuleById(Long id) {
        return ruleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rule not found"));
    }

    public RuleEntity updateRule(Long id, UpdateRuleRequest request) {
        RuleEntity rule = ruleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rule not found"));

        String condition = request.getConditionType();

        if (!condition.equals("GREATER_THAN")
                && !condition.equals("LESS_THAN")
                && !condition.equals("NO_REPORT")) {
            throw new IllegalArgumentException("Invalid condition type");
        }

        if (condition.equals("GREATER_THAN") || condition.equals("LESS_THAN")) {
            if (request.getThreshold() == null) {
                throw new IllegalArgumentException("Threshold is required");
            }
        }

        if (condition.equals("NO_REPORT")) {
            if (request.getDurationSeconds() == null
                    || request.getDurationSeconds() <= 0) {
                throw new IllegalArgumentException("Valid duration is required");
            }
        }

        rule.setRuleName(request.getRuleName());
        rule.setEventType(request.getEventType());
        rule.setConditionType(request.getConditionType());
        rule.setThreshold(request.getThreshold());
        rule.setDurationSeconds(request.getDurationSeconds());
        rule.setSeverity(request.getSeverity());
        rule.setEnabled(request.getEnabled());
        rule.setFieldName(request.getFieldName());

        return ruleRepository.save(rule);
    }

    public void deleteRule(Long id) {
        RuleEntity rule = ruleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rule not found"));

        ruleRepository.delete(rule);
    }
}
