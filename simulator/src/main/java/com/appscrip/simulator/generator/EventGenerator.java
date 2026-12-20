package com.appscrip.simulator.generator;

import com.appscrip.simulator.model.DeviceEvent;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

public class EventGenerator {

    public DeviceEvent generateEvent(String deviceCode) {

        String eventId = UUID.randomUUID().toString();

        String eventType = "TEMPERATURE";

        LocalDateTime eventTimestamp = LocalDateTime.now();

        double temperature = ThreadLocalRandom.current()
                .nextDouble(20.0, 50.0);

        Map<String, Object> payload = Map.of(
                "temperature", Math.round(temperature * 10.0) / 10.0
        );

        return new DeviceEvent(
                eventId,
                deviceCode,
                eventType,
                eventTimestamp,
                payload
        );
    }
}