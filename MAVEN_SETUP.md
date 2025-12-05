# Maven Installation Guide (Windows)

If you prefer to run the project from the command line (`mvn spring-boot:run`) instead of an IDE, follow these steps to install Apache Maven.

## Step 1: Download Maven
1.  Visit the [Apache Maven Download Page](https://maven.apache.org/download.cgi).
2.  Download the **Binary zip archive** (e.g., `apache-maven-3.9.6-bin.zip`).

## Step 2: Extract
1.  Extract the zip file to a permanent location, for example:
    `C:\Program Files\Apache\maven`
    *(You should see a `bin` folder inside).*

## Step 3: Configure Environment Variables
1.  Press **Windows Key** and search for **"Edit the system environment variables"**, then hit Enter.
2.  Click the **Environment Variables...** button.
3.  Under **System variables** (bottom section), find the `Path` variable and select **Edit**.
4.  Click **New** and paste the path to the `bin` folder:
    `C:\Program Files\Apache\maven\bin`
    *(Adjust the path if you extracted it somewhere else).*
5.  Click **OK** on all windows.

## Step 4: Verify Installation
1.  Open a **new** Command Prompt or PowerShell window.
2.  Run:
    ```powershell
    mvn -v
    ```
3.  You should see output version info (e.g., `Apache Maven 3.9.6...`).

---
Once installed, you can go back to the `ExpenseTracker/backend` folder and run:
```powershell
mvn spring-boot:run
```
