package com.appscrip.simulator.replay;

import com.appscrip.simulator.buffer.OfflineEventBuffer;
import com.appscrip.simulator.client.DeviceApiClient;
import com.appscrip.simulator.model.DeviceEvent;

import java.io.IOException;
import java.util.List;

public class EventReplayManager {

    private final OfflineEventBuffer buffer;
    private final DeviceApiClient apiClient;

    public EventReplayManager(
            OfflineEventBuffer buffer,
            DeviceApiClient apiClient
    ) {
        this.buffer = buffer;
        this.apiClient = apiClient;
    }

    public void replayEvents() {

        try {
            List<DeviceEvent> events = buffer.getAllEvents();

            if (events.isEmpty()) {
                System.out.println("No buffered events to replay.");
                return;
            }

            System.out.println("Replaying " + events.size()
                    + " buffered events...");

            for (DeviceEvent event : events) {

                boolean delivered = apiClient.sendEvent(event);

                if (delivered) {
                    buffer.removeEvent(event.getEventId());
                    System.out.println("Replayed event: "
                            + event.getEventId());
                } else {
                    System.out.println(
                            "Replay stopped. Backend unavailable or request rejected."
                    );
                    break;
                }
            }

        } catch (IOException e) {
            System.out.println("Replay failed: " + e.getMessage());
        }
    }
}