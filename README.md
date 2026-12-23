# Device Operations Tracking System

A real-time device monitoring and incident management system built using Java, Spring Boot, React, and MySQL.

The application monitors connected devices, collects telemetry events, evaluates configurable monitoring rules, generates incidents, and updates the dashboard in real time.

## Live Demo

The application is deployed using Render and TiDB Cloud.

- **Frontend Dashboard:** https://device-operations-frontend.onrender.com
- **Backend API:** https://device-operations-tracking-system.onrender.com/Auth
- **Database:** TiDB Cloud (managed MySQL-compatible database)

**Deployment Note:** The backend currently uses Render's free tier. After periods of inactivity, the service may enter a sleep state and experience cold-start delays when receiving new requests.

## Features

### Device Management
- Register new devices.
- View registered devices and their current status.
- Update device information.
- Track device activity and last contact time.

### Event Monitoring
- Receive device telemetry through REST APIs.
- Store incoming device events.
- View live event activity.
- Monitor device temperature and status updates.

### Rule Engine
- Create, update, enable, disable, and delete monitoring rules.
- Support threshold-based conditions:
    - GREATER_THAN
    - LESS_THAN
    - NO_REPORT
- Configure rule severity and evaluation parameters.

### Incident Management
- Automatically generate incidents when configured rules are violated.
- Prevent duplicate active incidents for the same device and rule.
- Track incident occurrence counts.
- Acknowledge and resolve incidents.
- Automatically handle device inactivity incidents.

### Real-Time Dashboard
- Monitor devices, events, and incidents.
- Receive live updates through WebSocket and STOMP.
- Display backend connection status.

### Device Simulator
- Generate simulated device telemetry.
- Send events to the backend.
- Buffer events locally when the backend is unavailable.
- Replay buffered events after connectivity is restored.

## Technology Stack

| Component | Technologies |
|---|---|
| Backend | Java 21, Spring Boot 4.2.1 |
| Database | MySQL 8 |
| ORM | Spring Data JPA, Hibernate |
| Frontend | React 19, Vite 8 |
| Styling | Tailwind CSS 4 |
| API Communication | REST, Axios |
| Real-Time Communication | WebSocket, STOMP |
| Simulator | Java 21, Maven |
| JSON Processing | Jackson |
| Build Tools | Maven, npm |

## System Architecture

```text
             DEVICE SIMULATOR
                    |
                    | HTTP POST
                    v
             SPRING BOOT API
                    |
          +---------+---------+
          |                   |
          v                   v
     EVENT SERVICE       DEVICE SERVICE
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

The simulator sends telemetry events to the backend. The backend processes events, evaluates configured rules, updates device information, and manages incidents. WebSocket notifications deliver relevant updates to the frontend.

## Project Structure


device-operations-tracking-system/
|
|-- backend/
|   |-- src/
|   |-- pom.xml
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- context/
|   |   |-- layouts/
|   |   |-- pages/
|   |   |-- services/
|   |-- package.json
|
|-- simulator/
|   |-- src/
|   |-- pom.xml
|
|-- docs/
|   |-- ARCHITECTURE.md
|   |-- SETUP.md
|   |-- API_DOCUMENTATION.md
|   |-- TESTING.md
|
|-- .gitignore
|-- README.md


## Prerequisites

Install the following before running the project:

- Java Development Kit 21
- Maven 3.9+
- Node.js and npm
- MySQL 8+
- Git

## Database Setup

Create the project database in MySQL:

```sql
CREATE DATABASE device_operations_tracking_system;
```

Configure the backend database connection in:

`backend/src/main/resources/application.properties`

Example:

```properties
spring.application.name=device-operations-tracking-system

spring.datasource.url=jdbc:mysql://localhost:3306/device_operations_tracking_system
spring.datasource.username=root
spring.datasource.password=YOUR_DB_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Replace `YOUR_DB_PASSWORD` with your local MySQL password.

Do not commit database credentials or local configuration files to GitHub.

## Running the Application

Start all three components separately.

### 1. Start the Backend

```powershell
cd backend
.\mvnw spring-boot:run
```

Backend URL:

`http://localhost:8080`

### 2. Start the Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

### 3. Start the Device Simulator

Open another terminal:

```powershell
cd simulator
mvn clean package
mvn org.codehaus.mojo:exec-maven-plugin:3.5.0:java "-Dexec.mainClass=com.appscrip.simulator.SimulatorApplication"
```

The simulator generates events for device `DEV-001` at five-second intervals.

The simulator sends events to:

`http://localhost:8080/api/events`

If the backend is unavailable, events are buffered locally and replayed when connectivity returns.

## API Overview

| Module | Endpoint | Operations |
|---|---|---|
| Devices | `/Auth` | Register, list, retrieve, update |
| Events | `/api/events` | Submit and retrieve events |
| Incidents | `/api/incidents` | List, retrieve, acknowledge, resolve, filter by status |
| Rules | `/api/rules` | Create, list, retrieve, update, delete |

All endpoints use the backend base URL:

`http://localhost:8080`

See [API Documentation](docs/API_DOCUMENTATION.md) for endpoint details.

## WebSocket Communication

WebSocket endpoint:

`ws://localhost:8080/ws`

STOMP subscriptions:

| Destination | Purpose |
|---|---|
| `/topic/events` | Live event updates |
| `/topic/devices` | Device status updates |
| `/topic/incidents` | Incident updates |

## Testing

The project has been validated through:

- Backend Maven tests and packaging.
- Frontend production build.
- Simulator Maven packaging.
- MySQL database connectivity.
- REST API integration.
- Real-time WebSocket updates.
- Device event generation and ingestion.
- Rule evaluation and incident generation.
- Incident deduplication and occurrence updates.
- Offline event buffering and replay.

See [Testing Documentation](docs/TESTING.md) for the validation procedure.

## Documentation

- [System Architecture](docs/ARCHITECTURE.md)
- [Setup Guide](docs/SETUP.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Testing Guide](docs/TESTING.md)
- [Production Deployment Plan](docs/PRODUCTION_DEPLOYMENT.md)


## Deployment Status

The application is deployed with a React frontend hosted on Render, a Spring Boot backend hosted on Render, and a managed TiDB Cloud database.

The deployed environment supports REST API communication, WebSocket-based real-time updates, telemetry ingestion, rule evaluation, and incident management.

For known deployment limitations and proposed production improvements, see [Production Deployment Plan](docs/PRODUCTION_DEPLOYMENT.md).

## License

This project is developed as a device operations tracking and real-time incident management system.