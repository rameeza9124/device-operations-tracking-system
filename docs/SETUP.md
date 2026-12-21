# Setup Guide

## 1. Overview

This guide explains how to configure and run the Device Operations Tracking System locally.

The project contains three independently running components:

1. Spring Boot backend
2. React frontend
3. Java device simulator

MySQL must be running before starting the backend.

## 2. Prerequisites

Install the following software:

| Software | Requirement |
|---|---|
| Java JDK | 21 |
| Maven | 3.9 or later |
| Node.js | Compatible with Vite 8 |
| npm | Installed with Node.js |
| MySQL | 8 or later |
| Git | Latest stable version |

Verify the installations:

```powershell
java -version
mvn -version
node -v
npm -v
mysql --version
git --version
```

The project uses Maven Wrapper for the backend, so a separate Maven installation is not required to run the backend.

## 3. Clone the Repository

```powershell
git clone YOUR_GITHUB_REPOSITORY_URL
cd device-operations-tracking-system
```

Replace the repository URL with the actual GitHub repository URL.

## 4. Database Setup

### Step 1: Start MySQL

Ensure the MySQL server is running.

### Step 2: Create the Database

Open MySQL Workbench or a MySQL terminal and execute:

```sql
CREATE DATABASE device_operations_tracking_system;
```

### Step 3: Configure Database Credentials

Open:

`backend/src/main/resources/application.properties`

Configure the database connection:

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

**Security:** Never commit actual database credentials to GitHub. The local `application.properties` file is excluded through `.gitignore`.

For production, use environment variables and a managed database configuration.

## 5. Backend Setup

Open a terminal at the project root.

Navigate to the backend:

```powershell
cd backend
```

Run the application:

```powershell
.\mvnw spring-boot:run
```

The backend starts at:

`http://localhost:8080`

Verify that the application starts successfully and connects to MySQL.

### Backend Build and Tests

Run:

```powershell
.\mvnw clean test
```

Package the application:

```powershell
.\mvnw clean package
```

## 6. Frontend Setup

Open a separate terminal at the project root.

Navigate to the frontend:

```powershell
cd frontend
```

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

The frontend is available at:

`http://localhost:5173`

### Frontend Validation

Run ESLint:

```powershell
npm run lint
```

Create a production build:

```powershell
npm run build
```

## 7. Device Simulator Setup

Open another terminal at the project root.

Navigate to the simulator:

```powershell
cd simulator
```

Build the simulator:

```powershell
mvn clean package
```

Start the simulator:

```powershell
mvn org.codehaus.mojo:exec-maven-plugin:3.5.0:java "-Dexec.mainClass=com.appscrip.simulator.SimulatorApplication"
```

The simulator generates telemetry for device `DEV-001` at five-second intervals.

It sends events to:

`http://localhost:8080/api/events`

The simulator also supports local buffering and replay when the backend becomes unavailable.

## 8. Application Startup Order

For local development, start the components in this order:

1. Start the MySQL server.
2. Start the Spring Boot backend.
3. Start the React frontend.
4. Start the device simulator.

Keep each component running in its own terminal.

## 9. Troubleshooting

### Backend Port Already in Use

If port `8080` is occupied, identify the process:

```powershell
netstat -ano | findstr :8080
```

Check the process:

```powershell
tasklist /FI "PID eq PROCESS_ID"
```

Replace `PROCESS_ID` with the PID returned by the previous command.

Do not terminate a process until you confirm that it belongs to this application.

### Frontend Port Already in Use

Check port `5173`:

```powershell
netstat -ano | findstr :5173
```

If Vite is already running, reuse the existing development server instead of starting another instance.

### MySQL Connection Failure

Check the following:

- MySQL server is running.
- Database exists.
- Database name is correct.
- Username and password are correct.
- MySQL is listening on port `3306`.

### Maven Build Failure

Try:

```powershell
.\mvnw clean
.\mvnw test
```

Check Java and Maven versions if the issue persists.

### Frontend Dependency Issues

From the frontend directory:

```powershell
npm install
npm run lint
npm run build
```

### Simulator Cannot Send Events

Verify that:

- The backend is running.
- The backend is reachable at `http://localhost:8080`.
- The simulator is configured with the correct API endpoint.

## 10. Important Configuration Notes

The current project uses local development URLs.

Before production deployment, configure:

- Backend API URL.
- Frontend API base URL.
- WebSocket broker URL.
- Production CORS allowed origins.
- Database credentials through environment variables.

Do not expose development credentials or sensitive configuration in the repository.