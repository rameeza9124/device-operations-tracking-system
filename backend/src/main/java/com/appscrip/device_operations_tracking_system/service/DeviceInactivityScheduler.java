
package com.appscrip.device_operations_tracking_system.service;

import com.appscrip.device_operations_tracking_system.entity.DeviceEntity;
import com.appscrip.device_operations_tracking_system.entity.RuleEntity;
import com.appscrip.device_operations_tracking_system.repository.DeviceRepository;
import com.appscrip.device_operations_tracking_system.repository.RuleRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class DeviceInactivityScheduler {

    private final DeviceRepository deviceRepository;
    private final RuleRepository ruleRepository;
    private final IncidentService incidentService;
    private final WebSocketNotificationService webSocketNotificationService;

    public DeviceInactivityScheduler(
            DeviceRepository deviceRepository,
            RuleRepository ruleRepository,
            IncidentService incidentService,
            WebSocketNotificationService webSocketNotificationService
    ) {
        this.deviceRepository = deviceRepository;
        this.ruleRepository = ruleRepository;
        this.incidentService = incidentService;
        this.webSocketNotificationService = webSocketNotificationService;
    }

    @Scheduled(fixedDelay = 30000)
    @Transactional
    public void checkDeviceInactivity() {

        List<RuleEntity> inactivityRules =
                ruleRepository.findByConditionTypeAndEnabledTrue("NO_REPORT");

        List<DeviceEntity> devices = deviceRepository.findAll();

        LocalDateTime now = LocalDateTime.now();

        for (DeviceEntity device : devices) {

            LocalDateTime lastActivity = device.getLastContactAt() != null
                    ? device.getLastContactAt()
                    : device.getCreatedAt();

            for (RuleEntity rule : inactivityRules) {

                LocalDateTime inactivityLimit =
                        lastActivity.plusSeconds(rule.getDurationSeconds());

                if (now.isAfter(inactivityLimit)) {

                    if (!"OFFLINE".equals(device.getStatus())) {
                        device.setStatus("OFFLINE");

                        webSocketNotificationService.sendDeviceUpdate(device);
                    }

                    incidentService.createInactivityIncident(device, rule);
                }
            }
        }

        deviceRepository.saveAll(devices);
    }
}
