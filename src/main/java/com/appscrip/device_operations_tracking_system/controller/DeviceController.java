package com.appscrip.device_operations_tracking_system.controller;

import com.appscrip.device_operations_tracking_system.dto.CreateDeviceRequest;
import com.appscrip.device_operations_tracking_system.service.DeviceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.appscrip.device_operations_tracking_system.entity.DeviceEntity;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PathVariable;

import com.appscrip.device_operations_tracking_system.dto.UpdateDeviceRequest;
import org.springframework.web.bind.annotation.PutMapping;

import java.util.List;

@RestController
@RequestMapping("/Auth")
public class DeviceController {
    private final DeviceService deviceService;

    public DeviceController(DeviceService deviceService) {
        this.deviceService = deviceService;
    }


    @PostMapping("/register")
    public ResponseEntity<?> registerDevice(
            @Valid @RequestBody CreateDeviceRequest request) {

        DeviceEntity savedDevice = deviceService.registerDevice(request);

        return ResponseEntity.status(201).body(savedDevice);
    }

    @GetMapping
    public ResponseEntity<List<DeviceEntity>> getAllDevices() {
        return ResponseEntity.ok(deviceService.getAllDevices());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DeviceEntity> getDeviceById(@PathVariable Long id) {
        return ResponseEntity.ok(deviceService.getDeviceById(id));
    }
    @PutMapping("/{id}")
    public ResponseEntity<DeviceEntity> updateDevice(
            @PathVariable Long id,
            @Valid @RequestBody UpdateDeviceRequest request) {

        return ResponseEntity.ok(deviceService.updateDevice(id, request));
    }
}

