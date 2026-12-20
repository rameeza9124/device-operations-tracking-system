package com.appscrip.device_operations_tracking_system.repository;

import com.appscrip.device_operations_tracking_system.entity.DeviceEventEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DeviceEventRepository extends JpaRepository<DeviceEventEntity, Long> {

    List<DeviceEventEntity> findAllByOrderByReceivedAtDesc();
    boolean existsByEventId(String eventId);
}