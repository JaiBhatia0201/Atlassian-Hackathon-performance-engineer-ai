# 🏎️ Williams Racing Performance Engineer AI

**Lap Velocity & Performance Telemetry for Jira**

Built for the **Codegeist X Hackathon**, this Atlassian Forge application transforms static Jira issue management into a high-octane racing command center. By treating every task like an F1 car, teams can monitor work "telemetry," identify "Brake Zones," and reward high-velocity delivery with "DRS."

## 🏁 Features

* **Real-time Telemetry Dashboard**: A custom React UI that visualizes the "Lap History" (status changes) of any Jira issue.
* **Race Rating (0-100%)**: A dynamic scoring engine that calculates performance based on task speed and prevents "stagnation".
* **DRS (Drag Reduction System)**: Automated badges that reward "clean laps"—tasks completed in under an hour.
* **Automated Pit Wall Radio**: An event-driven trigger that posts proactive coaching comments directly to the Jira activity feed.

## 🛠️ Tech Stack

* **Platform**: [Atlassian Forge](https://developer.atlassian.com/platform/forge/)
* **Frontend**: React (Custom UI)
* **Backend**: Node.js (FaaS)
* **APIs**: Jira REST API
* **Events**: Forge Product Triggers (`avi:jira:updated:issue`)

## 🚀 Installation & Setup

This app was developed solo using the Forge CLI.

1.  **Clone the repository**:
    ```bash
    git clone [your-repo-url]
    cd performance-engineer
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    cd static/hello-world && npm install && npm run build
    ```

3.  **Deploy to your development site**:
    ```bash
    forge deploy
    forge install --upgrade
    ```

## 🛰️ How it Works

The app uses a **Resolver** to fetch the issue's changelog, which acts as the "telemetry data". It then calculates the duration between status transitions. 
* **Red Flags**: Triggered if a task sits in a status for over 24 hours.
* **Yellow Flags**: Triggered if a task regresses (e.g., In Progress → To Do).
* **DRS**: Enabled if a transition is completed with elite speed.

## 🏆 Hackathon Submission

* **Role**: Solo Developer
* **Category**: Williams Racing Track
* **Submission Date**: December 2025