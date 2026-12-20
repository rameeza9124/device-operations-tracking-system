package com.appscrip.simulator.buffer;

import com.appscrip.simulator.model.DeviceEvent;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

public class OfflineEventBuffer {

    private final Path bufferFile = Path.of(
            "data",
            "offline-events.json"
    );

    private final ObjectMapper objectMapper;

    public OfflineEventBuffer() {
        this.objectMapper = new ObjectMapper();
        this.objectMapper.registerModule(new JavaTimeModule());
    }

    public synchronized void addEvent(DeviceEvent event) throws IOException {

        List<DeviceEvent> events = getAllEvents();

        events.add(event);

        Files.createDirectories(bufferFile.getParent());

        objectMapper.writerWithDefaultPrettyPrinter()
                .writeValue(bufferFile.toFile(), events);

        System.out.println("Event saved to offline buffer: "
                + event.getEventId());
    }

    public synchronized List<DeviceEvent> getAllEvents()
            throws IOException {

        if (!Files.exists(bufferFile)) {
            return new ArrayList<>();
        }

        return objectMapper.readValue(
                bufferFile.toFile(),
                new TypeReference<List<DeviceEvent>>() {}
        );
    }

    public synchronized void removeEvent(String eventId)
            throws IOException {

        List<DeviceEvent> events = getAllEvents();

        events.removeIf(event ->
                event.getEventId().equals(eventId)
        );

        objectMapper.writerWithDefaultPrettyPrinter()
                .writeValue(bufferFile.toFile(), events);
    }
}