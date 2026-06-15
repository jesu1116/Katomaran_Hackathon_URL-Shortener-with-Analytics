# Shortly - Premium URL Shortener with Analytics

A full-stack URL Shortener built with React (Frontend), Java Spring Boot (Backend), and MySQL (Database).

## Features
- **User Authentication**: Secure signup and login with JWT.
- **URL Shortening**: Generate unique short codes for long URLs.
- **Custom Alias**: Choose your own short names for links.
- **Dashboard**: Manage all your links, copy them, or delete them.
- **Detailed Analytics**:
    - Click trends over time.
    - Visit history with IP, Browser, and Device details.
    - Last visited timestamp.
- **Bonus**:
    - **QR Code**: Generate QR codes for every shortened link automatically.
    - **Responsive Design**: Works perfectly on mobile, tablet, and desktop.
    - **Premium UI**: Modern dark theme with glassmorphism and smooth animations.

## Architecture Diagram

```mermaid
graph TD
    User((User))
    Frontend[React Frontend]
    Backend[Spring Boot Backend]
    Database[(MySQL Database)]
    
    User <--> Frontend
    Frontend <-->|REST API / JWT| Backend
    Backend <-->|JPA / Hibernate| Database
    
    subgraph Backend Layers
        Controller[Controllers]
        Service[Services]
        Repository[Repositories]
        Security[Spring Security / JWT]
        
        Controller --> Service
        Service --> Repository
        Security -.-> Controller
    end
```

## Setup Instructions

### Backend (Java Spring Boot)
1. Ensure you have **Java 21+** and **Maven** installed.
2. Ensure **MySQL** is running and create a database named `shortly_db`. (The app will attempt to create it if it doesn't exist).
3. Navigate to `backend/` folder.
4. Run `mvn spring-boot:run`.
   - The server will start on `http://localhost:8080`.

### Frontend (React)
1. Navigate to `frontend/` folder.
2. Run `npm install` to install dependencies.
3. Run `npm run dev`.
   - The app will be available on `http://localhost:5173`.

## Assumptions
1. The user has MySQL installed and running on `localhost:3306` with `root` username and no password (configurable in `application.properties`).
2. Redirection is handled via `http://localhost:8080/{shortCode}`.
3. Short codes are 6 characters long by default.

## AI Planning & Architecture
This project was planned with a focus on modularity and clear separation of concerns:
- **Backend**: Follows the Controller-Service-Repository pattern. Security is handled via Spring Security with a Stateless JWT approach.
- **Frontend**: Component-based architecture with React hooks for state management and Axios for API communication. Styling is done via Vanilla CSS to demonstrate "Rich Aesthetics".

## Video Demonstration
[Watch Demo Video](https://your-loom-link-here.com)

---
This project is a part of a hackathon run by https://katomaran.com
