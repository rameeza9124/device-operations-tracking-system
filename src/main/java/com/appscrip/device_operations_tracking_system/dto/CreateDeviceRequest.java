package com.appscrip.device_operations_tracking_system.dto;

import jakarta.validation.constraints.NotBlank;

public class CreateDeviceRequest {
    @NotBlank
    private String deviceCode;
    @NotBlank
    private String deviceName;
    @NotBlank
    private String location;

    public CreateDeviceRequest(){
    }

    public String getDeviceCode() {
        return deviceCode;
    }

    public void setDeviceCode(String deviceCode) {
        this.deviceCode = deviceCode;
    }

    public String getDeviceName() {
        return deviceName;
    }

    public void setDeviceName(String deviceName) {
        this.deviceName = deviceName;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}
