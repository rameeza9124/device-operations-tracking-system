# API Documentation

## 1. Overview

The Device Operations Tracking System backend exposes REST APIs for device management, telemetry ingestion, monitoring rule management, and incident management.

**Base URL:**

`http://localhost:8080`

**Communication formats:**
- REST APIs use HTTP.
- Request and response data use JSON.
- Real-time notifications use WebSocket with STOMP.

## 2. Device Management APIs

Base endpoint: `/Auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/Auth/register` | Register a new device. |
| GET | `/Auth` | Retrieve all devices. |
| GET | `/Auth/{id}` | Retrieve a device by ID. |
| PUT | `/Auth/{id}` | Update device information. |

### Operations

- Register devices.
- Retrieve registered devices.
- Retrieve individual device details.
- Update device information and status-related details.

## 3. Device Event APIs

Base endpoint: `/api/events`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/events` | Submit a device telemetry event. |
| GET | `/api/events` | Retrieve device events. |

### Event Processing

When a device submits an event:

1. The backend receives the telemetry data.
2. The event is validated and processed.
3. Device activity information is updated.
4. Applicable monitoring rules are evaluated.
5. An incident is generated or updated if a rule is violated.
6. Relevant updates are published through WebSocket.

## 4. Incident Management APIs

Base endpoint: `/api/incidents`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/incidents` | Retrieve all incidents. |
| GET | `/api/incidents/{id}` | Retrieve an incident by ID. |
| PUT | `/api/incidents/{id}/acknowledge` | Acknowledge an incident. |
| PUT | `/api/incidents/{id}/resolve` | Resolve an incident. |
| GET | `/api/incidents/status/{status}` | Retrieve incidents by status. |

### Incident Operations

- View generated incidents.
- Retrieve individual incident details.
- Acknowledge incidents.
- Resolve incidents.
- Filter incidents by status.
- Track repeated occurrences of the same active violation.

The backend prevents duplicate active incidents for the same device and rule.

## 5. Monitoring Rule APIs

Base endpoint: `/api/rules`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/rules` | Create a monitoring rule. |
| GET | `/api/rules` | Retrieve all monitoring rules. |
| GET | `/api/rules/{id}` | Retrieve a rule by ID. |
| PUT | `/api/rules/{id}` | Update a monitoring rule. |
| DELETE | `/api/rules/{id}` | Delete a monitoring rule. |

### Supported Rule Conditions

| Condition | Description |
|---|---|
| GREATER_THAN | Evaluates whether a metric exceeds a configured threshold. |
| LESS_THAN | Evaluates whether a metric falls below a configured threshold. |
| NO_REPORT | Evaluates whether a device has stopped reporting within the configured interval. |

Rules support configurable severity and evaluation parameters.

## 6. WebSocket Communication

The backend provides real-time communication through a WebSocket endpoint.

**WebSocket endpoint:**

`ws://localhost:8080/ws`

The frontend connects using the STOMP protocol.

### STOMP Topics

| Topic | Description |
|---|---|
| `/topic/events` | Publishes incoming device event updates. |
| `/topic/devices` | Publishes device information and status updates. |
| `/topic/incidents` | Publishes incident creation and update notifications. |

### Real-Time Workflow

1. A device event is received by the backend.
2. The backend processes the event.
3. Device, event, or incident information is updated.
4. The WebSocket notification service publishes updates.
5. Connected frontend clients receive the notifications.
6. The dashboard updates without requiring a manual refresh.

## 7. Example API Requests

The following examples illustrate how to invoke the endpoints. Exact request fields depend on the corresponding DTO classes in the backend.

### Retrieve Devices

```http
GET http://localhost:8080/Auth
```

### Retrieve Events

```http
GET http://localhost:8080/api/events
```

### Retrieve Incidents

```http
GET http://localhost:8080/api/incidents
```

### Retrieve Monitoring Rules

```http
GET