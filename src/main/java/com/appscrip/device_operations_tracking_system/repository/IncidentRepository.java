package com.appscrip.device_operations_tracking_system.repository;

import com.appscrip.device_operations_tracking_system.entity.IncidentEntity;
import com.appscrip.device_operations_tracking_system.entity.DeviceEntity;
import com.appscrip.device_operations_tracking_system.entity.RuleEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface IncidentRepository extends JpaRepository<IncidentEntity, Long> {

    Optional<IncidentEntity> findByDeviceAndRuleAndStatusNot(
            DeviceEntity device,
            RuleEntity rule,
            String status
    );

    List<IncidentEntity> findByStatus(String status);
}