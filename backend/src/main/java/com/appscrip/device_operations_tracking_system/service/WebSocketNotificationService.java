
package com.appscrip.device_operations_tracking_system.service;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class WebSocketNotificationService {

    private final SimpMessagingTemplate messagingTemplate;

    public WebSocketNotificationService(
            SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    public void sendEvent(Object event) {
        messagingTemplate.convertAndSend("/topic/events", event);
    }

    public void sendDeviceUpdate(Object device) {
        messagingTemplate.convertAndSend("/topic/devices", device);
    }

    public void sendIncidentUpdate(Object incident) {
        messagingTemplate.convertAndSend("/topic/incidents", incident);
    }
}
