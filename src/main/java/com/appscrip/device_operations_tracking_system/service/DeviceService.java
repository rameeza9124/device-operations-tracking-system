
package com.appscrip.device_operations_tracking_system.service;

import com.appscrip.device_operations_tracking_system.entity.DeviceEntity;
import com.appscrip.device_operations_tracking_system.repository.DeviceRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;
import com.appscrip.device_operations_tracking_system.exception.DeviceAlreadyExistsException;

@Service
public class DeviceService {

    private final DeviceRepository deviceRepository;

    public DeviceService(DeviceRepository deviceRepository) {
        this.deviceRepository = deviceRepository;
    }

    public DeviceEntity registerDevice(DeviceEntity deviceEntity) {

        Optional<DeviceEntity> existingDevice =
                deviceRepository.findByDeviceCode(deviceEntity.getDeviceCode());

        if (existingDevice.isPresent()) {
            throw new DeviceAlreadyExistsException("Device already exists");
        }

        return deviceRepository.save(deviceEntity);
    }
}
