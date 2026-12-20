package com.appscrip.simulator.model;

import java.time.LocalDateTime;
import java.util.Map;

public class DeviceEvent {
    private String eventId;
    private String deviceCode;
    private String eventType;
    private LocalDateTime eventTimestamp;
    private Map<String, Object> payload;

    public DeviceEvent() {
    }

    public DeviceEvent(String eventId, String deviceCode, String eventType, LocalDateTime eventTimestamp, Map<String, Object> payload) {
        this.eventId = eventId;
        this.deviceCode = deviceCode;
        this.eventType = eventType;
        this.eventTimestamp = eventTimestamp;
        this.payload = payload;
    }

    public String getEventId() {
        return eventId;
    }

    public void setEventId(String eventId) {
        this.eventId = eventId;
    }

    public String getDeviceCode() {
        return deviceCode;
    }

    public void setDeviceCode(String deviceCode) {
        this.deviceCode = deviceCode;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public LocalDateTime getEventTimestamp() {
        return eventTimestamp;
    }

    public void setEventTimestamp(LocalDateTime eventTimestamp) {
        this.eventTimestamp = eventTimestamp;
    }

    public Map<String, Object> getPayload() {
        return payload;
    }

    public void setPayload(Map<String, Object> payload) {
        this.payload = payload;
    }
}
