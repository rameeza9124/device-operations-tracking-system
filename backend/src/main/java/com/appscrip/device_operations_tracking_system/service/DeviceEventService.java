package com.appscrip.device_operations_tracking_system.service;
import com.appscrip.device_operations_tracking_system.dto.DeviceEventRequest;
import com.appscrip.device_operations_tracking_system.entity.DeviceEntity;
import com.appscrip.device_operations_tracking_system.entity.DeviceEventEntity;
import com.appscrip.device_operations_tracking_system.entity.RuleEntity;
import com.appscrip.device_operations_tracking_system.repository.DeviceEventRepository;
import com.appscrip.device_operations_tracking_system.repository.DeviceRepository;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.core.JacksonException;
import org.springframework.dao.DataIntegrityViolationException;

import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

import com.appscrip.device_operations_tracking_system.exception.DuplicateEventException;
import com.appscrip.device_operations_tracking_system.exception.DeviceNotFoundException;
import com.appscrip.device_operations_tracking_system.dto.DeviceEventResponseDTO;

@Service
public class DeviceEventService {
    private final DeviceEventRepository deviceEventRepository;
    private final DeviceRepository deviceRepository;
    private final ObjectMapper objectMapper;
    private final RuleEvaluationService ruleEvaluationService;
    private final IncidentService incidentService;
    private final WebSocketNotificationService webSocketNotificationService;

    public DeviceEventService(

            DeviceEventRepository deviceEventRepository,
            DeviceRepository deviceRepository, ObjectMapper objectMapper,
            RuleEvaluationService ruleEvaluationService, IncidentService incidentService,
            WebSocketNotificationService webSocketNotificationService) {
        this.deviceEventRepository = deviceEventRepository;
        this.deviceRepository = deviceRepository;
        this.objectMapper = objectMapper;
        this.ruleEvaluationService = ruleEvaluationService;
        this.incidentService = incidentService;
        this.webSocketNotificationService = webSocketNotificationService;
    }
    @Transactional
    public void receiveEvent(DeviceEventRequest request) throws JacksonException {

        if (deviceEventRepository.existsByEventId(request.getEventId())) {
            throw new DuplicateEventException("Duplicate event received");
        }

        DeviceEntity device = deviceRepository.findByDeviceCode(request.getDeviceCode())
                .orElseThrow(() -> new DeviceNotFoundException("Device not found"));

        DeviceEventEntity event = new DeviceEventEntity();

        LocalDateTime receivedTime = LocalDateTime.now();

        event.setEventId(request.getEventId());
        event.setDevice(device);
        event.setEventType(request.getEventType());
        event.setPayload(objectMapper.writeValueAsString(request.getPayload()));
        event.setEventTimestamp(request.getEventTimestamp());
        event.setReceivedAt(receivedTime);

        try {
            deviceEventRepository.saveAndFlush(event);
        } catch (DataIntegrityViolationException ex) {
            throw new DuplicateEventException("Duplicate event received");
        }

        device.setLastContactAt(receivedTime);
        device.setStatus("ONLINE");
        incidentService.resolveInactivityIncidents(device);

        deviceRepository.save(device);
        webSocketNotificationService.sendDeviceUpdate(device);

        List<RuleEntity> triggeredRules =
                ruleEvaluationService.evaluateRules(
                        request.getEventType(),
                        request.getPayload()
                );
        for (RuleEntity rule : triggeredRules) {
            incidentService.createOrUpdateIncident(
                    device,
                    rule,
                    event
            );
        }

        DeviceEventResponseDTO eventDTO = new DeviceEventResponseDTO();

        eventDTO.setId(event.getId());
        eventDTO.setEventId(event.getEventId());
        eventDTO.setDeviceCode(device.getDeviceCode());
        eventDTO.setEventType(event.getEventType());
        eventDTO.setPayload(event.getPayload());
        eventDTO.setEventTimestamp(event.getEventTimestamp());
        eventDTO.setReceivedAt(event.getReceivedAt());

        webSocketNotificationService.sendEvent(eventDTO);

    }

    public List<DeviceEventResponseDTO> getAllEvents() {

        return deviceEventRepository.findAllByOrderByReceivedAtDesc()
                .stream()
                .map(event -> {
                    DeviceEventResponseDTO dto = new DeviceEventResponseDTO();

                    dto.setId(event.getId());
                    dto.setEventId(event.getEventId());
                    dto.setDeviceCode(event.getDevice().getDeviceCode());
                    dto.setEventType(event.getEventType());
                    dto.setPayload(event.getPayload());
                    dto.setEventTimestamp(event.getEventTimestamp());
                    dto.setReceivedAt(event.getReceivedAt());

                    return dto;
                })
                .toList();
    }

}
