package com.appscrip.device_operations_tracking_system.controller;

import com.appscrip.device_operations_tracking_system.dto.IncidentResponseDTO;
import com.appscrip.device_operations_tracking_system.service.IncidentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/incidents")
public class IncidentController {

    private final IncidentService incidentService;

    public IncidentController(IncidentService incidentService) {
        this.incidentService = incidentService;
    }

    @GetMapping
    public List<IncidentResponseDTO> getAllIncidents() {
        return incidentService.getAllIncidents();
    }

    @GetMapping("/{id}")
    public IncidentResponseDTO getIncidentById(@PathVariable Long id) {
        return incidentService.getIncidentById(id);
    }

    @PutMapping("/{id}/acknowledge")
    public IncidentResponseDTO acknowledgeIncident(@PathVariable Long id) {
        return incidentService.acknowledgeIncident(id);
    }

    @PutMapping("/{id}/resolve")
    public IncidentResponseDTO resolveIncident(@PathVariable Long id) {
        return incidentService.resolveIncident(id);
    }

    @GetMapping("/status/{status}")
    public List<IncidentResponseDTO> getIncidentsByStatus(@PathVariable String status) {
        return incidentService.getIncidentsByStatus(status);
    }
}