package com.appscrip.device_operations_tracking_system.service;

import com.appscrip.device_operations_tracking_system.repository.IncidentRepository;
import com.appscrip.device_operations_tracking_system.repository.RuleRepository;
import org.springframework.stereotype.Service;
import com.appscrip.device_operations_tracking_system.entity.DeviceEntity;
import com.appscrip.device_operations_tracking_system.entity.DeviceEventEntity;
import com.appscrip.device_operations_tracking_system.entity.IncidentEntity;
import com.appscrip.device_operations_tracking_system.entity.RuleEntity;
import com.appscrip.device_operations_tracking_system.dto.IncidentResponseDTO;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class IncidentService {

    private final IncidentRepository incidentRepository;
    private final RuleRepository ruleRepository;
    private final WebSocketNotificationService webSocketNotificationService;

    public IncidentService(IncidentRepository incidentRepository, RuleRepository ruleRepository, WebSocketNotificationService webSocketNotificationService) {
        this.incidentRepository = incidentRepository;
        this.ruleRepository = ruleRepository;
        this.webSocketNotificationService = webSocketNotificationService;
    }

    public IncidentEntity createOrUpdateIncident(
            DeviceEntity device,
            RuleEntity rule,
            DeviceEventEntity event) {

        Optional<IncidentEntity> existingIncident =
                incidentRepository.findByDeviceAndRuleAndStatusNot(
                        device, rule, "RESOLVED");

        LocalDateTime now = LocalDateTime.now();

        if (existingIncident.isPresent()) {
            IncidentEntity incident = existingIncident.get();

            incident.setLatestEvent(event);
            incident.setOccurrenceCount(incident.getOccurrenceCount() + 1);
            incident.setUpdatedAt(now);

            IncidentEntity savedIncident = incidentRepository.save(incident);

            webSocketNotificationService.sendIncidentUpdate(
                    toResponseDTO(savedIncident)
            );

            return savedIncident;
        }

        IncidentEntity incident = new IncidentEntity();

        incident.setDevice(device);
        incident.setRule(rule);
        incident.setFirstEvent(event);
        incident.setLatestEvent(event);
        incident.setStatus("OPEN");
        incident.setSeverity(rule.getSeverity());
        incident.setOccurrenceCount(1);
        incident.setCreatedAt(now);
        incident.setUpdatedAt(now);

        IncidentEntity savedIncident = incidentRepository.save(incident);

        webSocketNotificationService.sendIncidentUpdate(
                toResponseDTO(savedIncident)
        );

        return savedIncident;
    }

    public List<IncidentResponseDTO> getAllIncidents() {
        return incidentRepository.findAll()
                .stream()
                .map(this::toResponseDTO)
                .toList();
    }

    public IncidentResponseDTO getIncidentById(Long id) {
        IncidentEntity incident = incidentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Incident not found"));

        return toResponseDTO(incident);
    }

    public IncidentResponseDTO acknowledgeIncident(Long id) {
        IncidentEntity incident = incidentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Incident not found"));

        if (incident.getStatus().equals("RESOLVED")) {
            throw new IllegalStateException("Resolved incident cannot be acknowledged");
        }

        incident.setStatus("ACKNOWLEDGED");
        incident.setUpdatedAt(LocalDateTime.now());

        IncidentEntity savedIncident = incidentRepository.save(incident);
        IncidentResponseDTO dto = toResponseDTO(savedIncident);

        webSocketNotificationService.sendIncidentUpdate(dto);

        return dto;
    }

    public IncidentResponseDTO resolveIncident(Long id) {
        IncidentEntity incident = incidentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Incident not found"));

        if (incident.getStatus().equals("RESOLVED")) {
            throw new IllegalStateException("Incident is already resolved");
        }

        LocalDateTime now = LocalDateTime.now();

        incident.setStatus("RESOLVED");
        incident.setResolvedAt(now);
        incident.setUpdatedAt(now);

        IncidentEntity savedIncident = incidentRepository.save(incident);
        IncidentResponseDTO dto = toResponseDTO(savedIncident);

        webSocketNotificationService.sendIncidentUpdate(dto);

        return dto;
    }

    public List<IncidentResponseDTO> getIncidentsByStatus(String status) {
        if (!status.equals("OPEN")
                && !status.equals("ACKNOWLEDGED")
                && !status.equals("RESOLVED")) {
            throw new IllegalArgumentException("Invalid incident status");
        }
        return incidentRepository.findByStatus(status)
                .stream()
                .map(this::toResponseDTO)
                .toList();
    }

    private IncidentResponseDTO toResponseDTO(IncidentEntity incident) {
        IncidentResponseDTO dto = new IncidentResponseDTO();

        dto.setIncidentId(incident.getId());
        dto.setDeviceId(incident.getDevice().getId());
        dto.setDeviceCode(incident.getDevice().getDeviceCode());
        dto.setRuleId(incident.getRule().getId());
        dto.setRuleName(incident.getRule().getRuleName());

        dto.setFirstEventId(
                incident.getFirstEvent() != null
                        ? incident.getFirstEvent().getId()
                        : null
        );

        dto.setLatestEventId(
                incident.getLatestEvent() != null
                        ? incident.getLatestEvent().getId()
                        : null
        );

        dto.setStatus(incident.getStatus());
        dto.setSeverity(incident.getSeverity());
        dto.setOccurrenceCount(incident.getOccurrenceCount());
        dto.setCreatedAt(incident.getCreatedAt());
        dto.setUpdatedAt(incident.getUpdatedAt());
        dto.setResolvedAt(incident.getResolvedAt());

        return dto;
    }

    public void createInactivityIncident(DeviceEntity device, RuleEntity rule) {

        Optional<IncidentEntity> existingIncident =
                incidentRepository.findByDeviceAndRuleAndStatusNot(
                        device, rule, "RESOLVED"
                );

        if (existingIncident.isPresent()) {
            return;
        }

        IncidentEntity incident = new IncidentEntity();

        incident.setDevice(device);
        incident.setRule(rule);
        incident.setFirstEvent(null);
        incident.setLatestEvent(null);
        incident.setStatus("OPEN");
        incident.setSeverity(rule.getSeverity());
        incident.setOccurrenceCount(1);
        incident.setCreatedAt(LocalDateTime.now());
        incident.setUpdatedAt(LocalDateTime.now());

        IncidentEntity savedIncident = incidentRepository.save(incident);

        webSocketNotificationService.sendIncidentUpdate(
                toResponseDTO(savedIncident)
        );
    }

    public void resolveInactivityIncidents(DeviceEntity device) {

        List<RuleEntity> inactivityRules =
                ruleRepository.findByConditionTypeAndEnabledTrue("NO_REPORT");

        for (RuleEntity rule : inactivityRules) {

            Optional<IncidentEntity> existingIncident =
                    incidentRepository.findByDeviceAndRuleAndStatusNot(
                            device, rule, "RESOLVED"
                    );

            if (existingIncident.isPresent()) {

                IncidentEntity incident = existingIncident.get();

                incident.setStatus("RESOLVED");
                incident.setResolvedAt(LocalDateTime.now());
                incident.setUpdatedAt(LocalDateTime.now());

                IncidentEntity savedIncident = incidentRepository.save(incident);

                webSocketNotificationService.sendIncidentUpdate(
                        toResponseDTO(savedIncident)
                );
            }
        }
    }

}