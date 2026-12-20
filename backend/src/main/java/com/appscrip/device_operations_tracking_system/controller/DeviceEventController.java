package com.appscrip.device_operations_tracking_system.controller;

import com.appscrip.device_operations_tracking_system.dto.DeviceEventRequest;
import com.appscrip.device_operations_tracking_system.service.DeviceEventService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tools.jackson.core.JacksonException;
import com.appscrip.device_operations_tracking_system.dto.DeviceEventResponseDTO;
import java.util.List;

@RestController
@RequestMapping("/api/events")
public class DeviceEventController {

    private final DeviceEventService deviceEventService;

    public DeviceEventController(DeviceEventService deviceEventService) {
        this.deviceEventService = deviceEventService;
    }

    @PostMapping
    public ResponseEntity<String> receiveEvent(
            @Valid @RequestBody DeviceEventRequest request) throws JacksonException {

        deviceEventService.receiveEvent(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body("Event received successfully");
    }

    @GetMapping
    public ResponseEntity<List<DeviceEventResponseDTO>> getAllEvents() {
        return ResponseEntity.ok(deviceEventService.getAllEvents());
    }
}