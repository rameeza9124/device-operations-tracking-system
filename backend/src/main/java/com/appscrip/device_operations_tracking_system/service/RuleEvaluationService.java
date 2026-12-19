package com.appscrip.device_operations_tracking_system.service;

import com.appscrip.device_operations_tracking_system.entity.RuleEntity;
import com.appscrip.device_operations_tracking_system.repository.RuleRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class RuleEvaluationService {
    private final RuleRepository ruleRepository;

    public RuleEvaluationService(RuleRepository ruleRepository){
        this.ruleRepository = ruleRepository;
    }

    public List<RuleEntity> evaluateRules(
            String eventType, Map<String, Object> payload) {

        List<RuleEntity> rules =
                ruleRepository.findByEventTypeAndEnabledTrue(eventType);

        List<RuleEntity> triggeredRules = new ArrayList<>();

        for (RuleEntity rule : rules) {
            if (rule.getConditionType().equals("NO_REPORT")) {
                continue;
            }

            Object value = payload.get(rule.getFieldName());

            if (!(value instanceof Number)) {
                continue;
            }

            double actualValue = ((Number) value).doubleValue();

            if (rule.getConditionType().equals("GREATER_THAN")
                    && actualValue > rule.getThreshold()) {
                triggeredRules.add(rule);
            }

            if (rule.getConditionType().equals("LESS_THAN")
                    && actualValue < rule.getThreshold()) {
                triggeredRules.add(rule);
            }
        }

        return triggeredRules;
    }

}
