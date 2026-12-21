# System Architecture

## 1. Overview

The Device Operations Tracking System is a real-time monitoring and incident management application. It collects telemetry from connected devices, evaluates monitoring rules, detects abnormal conditions, and generates incidents.

The system consists of three main components:

- **Backend:** Java and Spring Boot REST API, business logic, rule evaluation, incident management, and WebSocket notifications.
- **Frontend:** React dashboard for device, event, rule, and incident management.
- **Device Simulator:** Standalone Java application that generates telemetry and handles offline event buffering and replay.

MySQL is used for persistent data storage.

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot |
| Database | MySQL 8 |
| Persistence | Spring Data JPA, Hibernate |
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| API Communication | REST, Axios |
| Real-time Communication | WebSocket, STOMP |
| Simulator | Java 21, Maven |
| JSON Processing | Jackson |

## 3. High-Level Architecture

```text
       DEVICE SIMULATOR
              |
              | HTTP POST
              v
       SPRING BOOT BACKEND
              |
       +------+------+
       |             |
       v             v
  DEVICE SERVICE  EVENT SERVICE
                      |
                      v
                RULE EVALUATION
                      |
                      v
                INCIDENT SERVICE
                      |
                      v
                    MYSQL
                      |
                      v
              WEBSOCKET BROKER
                      |
                      v
                REACT DASHBOARD
```

## 4. Backend Architecture

The backend follows a layered architecture.

### Controllers

Controllers expose REST endpoints and handle incoming HTTP requests.

- DeviceController
- DeviceEventController
- IncidentController
- RuleController

### Services

Services contain application business logic.

- **DeviceService:** Registers, retrieves, and updates devices.
- **DeviceEventService:** Processes incoming device events.
- **RuleService:** Manages monitoring rules.
- **RuleEvaluationService:** Evaluates telemetry against configured rules.
- **IncidentService:** Creates, updates, acknowledges, and resolves incidents.
- **DeviceInactivityScheduler:** Periodically checks device inactivity.
- **WebSocketNotificationService:** Publishes real-time notifications.

### Repositories

Spring Data JPA repositories handle database operations for devices, events, rules, and incidents.

### Entities

The main persistent entities are:

- DeviceEntity
- DeviceEventEntity
- RuleEntity
- IncidentEntity

### DTOs

Data Transfer Objects separate API request and response structures from database entities.

### Exception Handling

Custom exceptions and a global exception handler provide consistent API error responses.

## 5. Rule Evaluation

The system supports three monitoring conditions:

| Condition | Description |
|---|---|
| GREATER_THAN | Triggers when a metric exceeds a configured threshold. |
| LESS_THAN | Triggers when a metric falls below a configured threshold. |
| NO_REPORT | Triggers when a device does not report within the configured interval. |

Rules also support severity and configurable evaluation parameters.

## 6. Incident Management

When a rule is violated, the backend creates an incident.

The system prevents duplicate active incidents for the same device and rule. Repeated violations update the existing incident's occurrence information rather than creating another active incident.

Incidents support acknowledgement and resolution.

Device inactivity incidents can be automatically resolved when the device starts reporting again.

## 7. Device Inactivity Monitoring

A scheduled backend process checks device activity using the last contact timestamp.

When a device exceeds its configured reporting interval:

1. The device is marked offline.
2. The inactivity rule is evaluated.
3. An incident is created or updated.
4. Device and incident changes are published through WebSocket.

When the device reports again, its status is updated and the corresponding inactivity incident can be resolved.

## 8. Real-Time Communication

The backend exposes a WebSocket endpoint:

`/ws`

The frontend uses STOMP subscriptions to receive updates.

| Topic | Purpose |
|---|---|
| `/topic/events` | New telemetry events |
| `/topic/devices` | Device status updates |
| `/topic/incidents` | Incident notifications and updates |

This allows the dashboard to reflect backend changes without requiring manual page refreshes.

## 9. Simulator Architecture

The simulator is a standalone Java application.

Its main components are:

- **EventGenerator:** Generates device telemetry.
- **DeviceApiClient:** Sends events to the backend REST API.
- **OfflineEventBuffer:** Stores events locally when the backend is unavailable.
- **EventReplayManager:** Replays buffered events after connectivity is restored.

The simulator currently generates events for `DEV-001` at five-second intervals.

## 10. End-to-End Data Flow

1. The simulator generates a telemetry event.
2. The event is sent to the backend through the REST API.
3. The backend validates and processes the event.
4. Device information and event data are updated.
5. The rule evaluation service checks applicable monitoring rules.
6. An incident is created or updated if a rule is violated.
7. Changes are persisted in MySQL.
8. WebSocket notifications are published.
9. The React dashboard receives and displays the updates.

If the backend is unavailable, the simulator buffers events locally and attempts replay after connectivity returns.

## 11. Frontend Architecture

The frontend is organized into reusable components, pages, layouts, contexts, and services.

- **Components:** Reusable interface elements.
- **Pages:** Dashboard, Devices, Events, Incidents, and Rules.
- **Layouts:** Shared dashboard layout.
- **Context:** Shared backend connection and WebSocket update state.
- **Services:** Axios API calls and WebSocket communication.

The frontend communicates with the backend using REST APIs for data operations and WebSocket/STOMP for real-time updates.

## 12. Database

MySQL stores the persistent application data.

The primary data models are:

- Devices
- Device Events
- Monitoring Rules
- Incidents

Spring Data JPA and Hibernate handle object-relational mapping and database operations.

## 13. Deployment Considerations

The current configuration is intended for local development.

Production deployment requires:

- Configurable backend, frontend, and WebSocket URLs.
- Production CORS configuration.
- Secure database credentials and environment variables.
- Appropriate authentication and authorization.
- Production database configuration.
- Deployment of the backend, frontend, and simulator in their respective environments.