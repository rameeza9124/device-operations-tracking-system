package com.appscrip.device_operations_tracking_system.repository;

import com.appscrip.device_operations_tracking_system.entity.RuleEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RuleRepository extends JpaRepository<RuleEntity, Long> {

    List<RuleEntity> findByEventTypeAndEnabledTrue(String eventType);
    List<RuleEntity> findByConditionTypeAndEnabledTrue(String conditionType);
}
