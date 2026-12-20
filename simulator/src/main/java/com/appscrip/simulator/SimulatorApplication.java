package com.appscrip.simulator;

import com.appscrip.simulator.buffer.OfflineEventBuffer;
import com.appscrip.simulator.client.DeviceApiClient;
import com.appscrip.simulator.generator.EventGenerator;
import com.appscrip.simulator.model.DeviceEvent;
import com.appscrip.simulator.replay.EventReplayManager;

public class SimulatorApplication {

    private static final String DEVICE_CODE = "DEV-001";
    private static final int EVENT_INTERVAL_SECONDS = 5;

    public static void main(String[] args) {

        EventGenerator generator = new EventGenerator();
        DeviceApiClient apiClient = new DeviceApiClient();
        OfflineEventBuffer buffer = new OfflineEventBuffer();

        EventReplayManager replayManager =
                new EventReplayManager(buffer, apiClient);

        System.out.println("Device Simulator Started");
        System.out.println("Simulating device: " + DEVICE_CODE);

        while (true) {

            try {
                // First, attempt to deliver previously buffered events.
                replayManager.replayEvents();

                // Generate a new device event.
                DeviceEvent event = generator.generateEvent(DEVICE_CODE);

                System.out.println("\nGenerated event: "
                        + event.getEventId());

                // Send the event to the backend.
                boolean delivered = apiClient.sendEvent(event);

                // Save locally if delivery fails.
                if (!delivered) {
                    buffer.addEvent(event);
                }

                Thread.sleep(EVENT_INTERVAL_SECONDS * 1000L);

            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                System.out.println("Simulator stopped.");
                break;

            } catch (Exception e) {
                System.out.println("Simulator error: " + e.getMessage());
            }
        }
    }
}