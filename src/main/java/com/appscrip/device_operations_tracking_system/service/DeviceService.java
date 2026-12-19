
package com.appscrip.device_operations_tracking_system.service;

import com.appscrip.device_operations_tracking_system.dto.CreateDeviceRequest;
import com.appscrip.device_operations_tracking_system.dto.UpdateDeviceRequest;
import com.appscrip.device_operations_tracking_system.service.RuleEvaluationService;
import com.appscrip.device_operations_tracking_system.entity.DeviceEntity;
import com.appscrip.device_operations_tracking_system.repository.DeviceRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import com.appscrip.device_operations_tracking_system.exception.DeviceAlreadyExistsException;

@Service
public class DeviceService {

    private final DeviceRepository deviceRepository;
    private final RuleEvaluationService ruleEvaluationService;

    public DeviceService(DeviceRepository deviceRepository , RuleEvaluationService ruleEvaluationService) {
        this.deviceRepository = deviceRepository;
        this.ruleEvaluationService = ruleEvaluationService;
    }

//    public DeviceEntity registerDevice(DeviceEntity deviceEntity) {
//
//        Optional<DeviceEntity> existingDevice =
//                deviceRepository.findByDeviceCode(deviceEntity.getDeviceCode());
//
//        if (existingDevice.isPresent()) {
//            throw new DeviceAlreadyExistsException("Device already exists");
//        }
//
//        return deviceRepository.save(deviceEntity);
//    }

    public DeviceEntity registerDevice(CreateDeviceRequest request) {

        if (deviceRepository.findByDeviceCode(request.getDeviceCode()).isPresent()) {
            throw new DeviceAlreadyExistsException("Device already exists");
        }

        DeviceEntity device = new DeviceEntity();

        device.setDeviceCode(request.getDeviceCode());
        device.setDeviceName(request.getDeviceName());
        device.setLocation(request.getLocation());

        return deviceRepository.save(device);
    }

    public List<DeviceEntity> getAllDevices() {
        return deviceRepository.findAll();
    }

    public DeviceEntity getDeviceById(Long id) {
        return deviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found"));
    }

    public DeviceEntity updateDevice(Long id, UpdateDeviceRequest request) {

        DeviceEntity device = deviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found"));

        device.setDeviceName(request.getDeviceName());
        device.setLocation(request.getLocation());

        return deviceRepository.save(device);
    }
}
