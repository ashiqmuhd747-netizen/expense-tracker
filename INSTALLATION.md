# Installation Guide

This project is designed to require minimal installation.

## Prerequisites
- **Java 8** (or higher) Installed.
- **Maven** (optional, if you want to run from CLI). [See Maven Setup Guide](MAVEN_SETUP.md)

## Running the Application

### Option 1: Using an IDE (Recommended)
1.  Open the `ExpenseTracker/backend` folder in **IntelliJ IDEA**, **Eclipse**, or **VS Code**.
2.  Let the IDE import the Maven project (`pom.xml`).
3.  Locate `src/main/java/com/expensetracker/ExpenseTrackerApplication.java`.
4.  Right-click and select **Run**.
5.  Open your browser to [http://localhost:8080](http://localhost:8080).

### Option 2: Using Maven Command Line
1.  Navigate to the backend folder:
    ```powershell
    cd ExpenseTracker/backend
    ```
2.  Run the application:
    ```powershell
    mvn spring-boot:run
    ```
3.  Open [http://localhost:8080](http://localhost:8080).

## Troubleshooting
- **Port 8080 in use**: Open `src/main/resources/application.properties` and change `server.port` to something else like 9090.
- **Database lock**: If the app fails to start, ensure no other instance is running and locking the H2 file in `./data`.
