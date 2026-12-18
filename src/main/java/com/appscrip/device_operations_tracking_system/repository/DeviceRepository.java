package com.appscrip.device_operations_tracking_system.repository;

import com.appscrip.device_operations_tracking_system.entity.DeviceEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface DeviceRepository extends JpaRepository<DeviceEntity, Long> {
    Optional<DeviceEntity> findByDeviceCode(String deviceCode);
}