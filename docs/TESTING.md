# Testing and Validation

## 1. Overview

This document describes the testing and validation procedures for the Device Operations Tracking System.

Testing covers backend functionality, frontend validation, database connectivity, REST API integration, real-time communication, rule evaluation, incident management, and simulator behavior.

## 2. Backend Automated Testing

The backend uses Maven for building and running automated tests.

Navigate to the backend directory:

```powershell
cd backend
```

Run the test suite:

```powershell
.\mvnw clean test
```

Build the backend:

```powershell
.\mvnw clean package
```

These commands validate backend compilation, automated tests, and packaging.

## 3. Frontend Validation

The frontend uses ESLint and Vite.

Navigate to the frontend directory:

```powershell
cd frontend
```

Run lint checks:

```powershell
npm run lint
```

Create a production build:

```powershell
npm run build
```

Successful execution confirms that the frontend passes the configured lint checks and can be compiled for production.

## 4. Simulator Validation

Navigate to the simulator directory:

```powershell
cd simulator
```

Build the simulator:

```powershell
mvn clean package
```

The simulator should generate telemetry and submit events to the backend.

## 5. Database Connectivity

### Objective

Verify that the backend can connect to MySQL and persist application data.

### Validation Procedure

1. Start the MySQL server.
2. Create the application database.
3. Configure database credentials.
4. Start the Spring Boot backend.
5. Verify successful database connection in the backend logs.
6. Submit an event or register a device.
7. Verify that the corresponding data is persisted.

## 6. Device Management Testing

### Objective

Verify device registration, retrieval, and updates.

### Test Cases

| Test | Expected Result |
|---|---|
| Register a valid device | Device is registered. |
| Retrieve all devices | Registered devices are returned. |
| Retrieve an existing device | Correct device details are returned. |
| Update an existing device | Device information is updated. |
| Register an existing device again | Duplicate registration is handled appropriately. |

## 7. Event Ingestion Testing

### Objective

Verify that device telemetry is received and processed correctly.

### Test Cases

| Test | Expected Result |
|---|---|
| Submit a valid event | Event is accepted and processed. |
| Retrieve events | Stored events are returned. |
| Submit repeated telemetry | Applicable processing and duplicate handling are performed. |
| Submit an event for a known device | Device activity information is updated. |

## 8. Rule Evaluation Testing

### Objective

Verify that monitoring rules detect abnormal device conditions.

### Test Cases

| Rule Condition | Test Scenario | Expected Result |
|---|---|---|
| GREATER_THAN | Temperature exceeds the configured threshold. | Incident is generated. |
| LESS_THAN |