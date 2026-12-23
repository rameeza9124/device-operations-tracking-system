package com.appscrip.simulator.client;

import com.appscrip.simulator.model.DeviceEvent;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class DeviceApiClient {

    private static final String API_URL =
            "https://device-operations-tracking-system.onrender.com/api/events";
    private final HttpClient httpClient;
    private final ObjectMapper objectMapper;

    public DeviceApiClient() {
        this.httpClient = HttpClient.newHttpClient();
        this.objectMapper = new ObjectMapper()
                .findAndRegisterModules();
    }

    public boolean sendEvent(DeviceEvent event) {

        try {
            String json = objectMapper.writeValueAsString(event);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(API_URL))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(json))
                    .build();

            HttpResponse<String> response = httpClient.send(
                    request,
                    HttpResponse.BodyHandlers.ofString()
            );

            System.out.println("HTTP Status: " + response.statusCode());
            System.out.println("Response: " + response.body());

            return response.statusCode() >= 200
                    && response.statusCode() < 300;

        } catch (Exception e) {
            System.out.println("Failed to send event: " + e.getMessage());
            return false;
        }
    }
}