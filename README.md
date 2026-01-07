# NestJS Microservices

This project is a collection of microservices built using NestJS. Each service is designed to be independent and can be run in isolation using Docker. The architecture allows for easy scaling and maintenance of individual services.

## Project Structure

```
nestjs-microservices
├── docker-compose.yml       # Defines services, networks, and volumes for Docker containers
├── .env                     # Environment variables for configuration
├── .gitignore               # Files and directories to ignore by Git
├── README.md                # Documentation for the project
├── services                 # Contains all microservices
│   ├── api-gateway          # API Gateway service
│   ├── auth-service         # Authentication service
│   └── users-service        # User management service
└── libs                     # Shared libraries
    └── common               # Common utilities and types
```

## Getting Started

### Prerequisites

- Docker
- Docker Compose

### Setup

1. Clone the repository:
   ```
   git clone <repository-url>
   cd nestjs-microservices
   ```

2. Create a `.env` file in the root directory and define your environment variables.

3. Build and run the services using Docker Compose:
   ```
   docker-compose up --build
   ```

### Services

- **API Gateway**: Acts as a single entry point for all client requests and routes them to the appropriate microservice.
- **Auth Service**: Handles user authentication and authorization.
- **Users Service**: Manages user data and profiles.

### Usage

Once the services are running, you can access them through the API Gateway. Refer to the individual service documentation for specific endpoints and usage instructions.

### Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

### License

This project is licensed under the MIT License. See the LICENSE file for details.