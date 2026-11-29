
# DevFlow – Team Workflow & Collaboration Platform

DevFlow is a microservices-based team workflow platform designed to simplify employee coordination and task management within development teams. It provides secure authentication, role-based access control, and dedicated services for managing employees and tasks.

## 🚀 Project Overview

DevFlow provides a centralized platform where administrators can manage employees and assign tasks, while employees can view team information and manage their assigned work according to their permissions.

The application follows a microservices architecture, with independent backend services communicating through a centralized API Gateway.

## ✨ Key Features

- **User Authentication:** Secure login using JWT-based authentication.
- **Role-Based Access Control:** Separate permissions for Admin and Employee roles.
- **Employee Management:** View and manage employee information.
- **Task Management:** Create, view, update, and delete tasks according to user permissions.
- **Service Discovery:** Eureka Server for registering and discovering microservices.
- **Centralized Configuration:** Spring Cloud Config Server for managing service configurations.
- **API Gateway:** Single entry point for routing frontend requests to backend services.
- **Interactive Frontend:** React-based dashboard for accessing application features.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Backend | Java, Spring Boot |
| Architecture | Microservices |
| Frontend | React.js, Vite |
| Database | MySQL |
| Security | Spring Security, JWT |
| Service Discovery | Netflix Eureka |
| Configuration | Spring Cloud Config |
| API Routing | Spring Cloud Gateway |
| API Communication | REST APIs |
| Development Tools | Git, GitHub, VS Code / Eclipse |

## 🏗️ System Architecture

```text
                  React Frontend
                    (Port 5173)
                         |
                         v
                   API Gateway
                    (Port 8081)
                         |
          +--------------+--------------+
          |              |              |
          v              v              v
     Auth Service   Employee Service  Task Service
      (8082)           (8083)          (8084)
          |              |              |
          +--------------+--------------+
                         |
                         v
                     MySQL DB

       Eureka Server (8761)
       Config Server (8888)
```

**Supporting Components:**
- Eureka Server: Handles service registration and discovery.
- Config Server: Provides centralized configuration.
- API Gateway: Routes incoming requests to the appropriate microservice.
- JWT: Supports authentication and authorization.

## 📂 Project Structure

```text
DevFlow/
│
├── eureka-server/
│
├── config-server/
│
├── auth-service/
│
├── employee-service/
│
├── task-service/
│
├── api-gateway/
│
├── frontend/
│
├── README.md
└── .gitignore
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure the following tools are installed:

- Java JDK
- Maven
- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/DevFlow.git
cd DevFlow
```

### 2. Configure MySQL

- Start your MySQL server.
- Create the required databases.
- Update database connection details in the respective service configurations.
- Configure your database username and password.

### 3. Start Backend Services

Start the services in the following order:

1. Eureka Server – Port 8761
2. Config Server – Port 8888
3. Auth Service – Port 8082
4. Employee Service – Port 8083
5. Task Service – Port 8084
6. API Gateway – Port 8081

Run each Spring Boot application using your IDE or:

```bash
mvn spring-boot:run
```

Run the command from the respective service directory.

### 4. Start Frontend

Navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## 🔐 Authentication & Authorization

DevFlow uses JWT-based authentication to secure application endpoints.

1. User enters login credentials.
2. Auth Service validates the credentials.
3. A JWT token is generated after successful authentication.
4. The frontend stores the token and sends it with subsequent API requests.
5. API Gateway validates the token and applies role-based access restrictions.
6. Authorized requests are forwarded to the appropriate microservice.

## 🔄 Application Workflow

1. User opens the DevFlow application.
2. User logs in with registered credentials.
3. The system identifies the user's role.
4. Admin accesses employee and task management features.
5. Employee accesses permitted employee and task features.
6. Backend services process requests and interact with the database.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Developing REST APIs using Spring Boot.
- Understanding and implementing microservices architecture.
- Implementing JWT authentication and role-based authorization.
- Working with Spring Cloud Gateway and Eureka Server.
- Managing application configuration using Spring Cloud Config.
- Integrating React frontend with Spring Boot backend.
- Connecting Java applications with MySQL databases.

## 🔮 Future Enhancements

- Docker-based service deployment.
- Automated testing and CI/CD integration.
- Real-time task notifications.
- Task progress analytics and reporting.
- Improved dashboard and user experience.

## 👨‍💻 Author

**YOUR NAME**

Computer Science & Engineering (Data Science)

GitHub: [Ompd5739](https://github.com/Ompd5739)

LinkedIn: [Om_Deshmukh](https://www.linkedin.com/in/omdeshmukh1/)

---

⭐ If you find this project useful, consider giving it a star!
