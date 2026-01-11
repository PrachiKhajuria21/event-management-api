# Event Management API - Backend

A robust backend API for managing events with category support, overlap detection, and real-time validation.

> **Note**: This is the backend API only. The frontend application is in a separate folder.

## 🚀 Steps to Run the Backend Server Locally

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn package manager

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Event-management-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up PostgreSQL database**
   - Create a new PostgreSQL database:
   ```sql
   CREATE DATABASE event_management;
   ```

4. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update with your PostgreSQL connection:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/event_management
   ```

5. **Run database migrations**
   ```bash
   npm run migrate
   ```

6. **Seed the database with categories**
   ```bash
   npm run seed:categories
   ```

7. **Run the development server**
   ```bash
   npm run dev
   ```
   The server will start on the configured port (default: 3000)

8. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## 📋 API Endpoints

### Events
- `POST /event/create` - Create a new event
- `POST /event/update?eventId=<id>` - Update an existing event
- `GET /event?eventId=<id>` - Get a single event by ID
- `GET /event/all?page=<number>&category_id=<id>` - Get all events with pagination and filtering
- `DELETE /event?eventId=<id>` - Delete an event
- `POST /event/check-overlap` - Check for overlapping events in real-time

## 🎯 Focus Areas & Problem Solving

### Key Focus Areas:

1. **Real-time Overlap Detection**
   - Implemented a dedicated endpoint (`/event/check-overlap`) to check for event overlaps before creation/update
   - Allows frontend to show warnings in real-time as users input event times

2. **Category Management as Arrays**
   - Events support multiple categories (many-to-many relationship)
   - Proper validation for category arrays using Joi

3. **Robust Validation Layer**
   - Comprehensive input validation using Joi schemas

4. **Clean Architecture**
   - Separation of concerns: Routes → Controllers → Repositories 
   - Consistent error handling across all endpoints
   - Reusable middleware for validation and database connections

### Problems Solved:

- **Event Overlap Prevention**: Users can now see warnings before submitting forms
- **Flexible Category Assignment**: Events can belong to multiple categories, increasing flexibility
- **Data Integrity**: Validation ensures only valid data enters the database
- **Query Optimization**: Proper indexing and filtering for efficient event retrieval

## ⚖️ Trade-offs & Decisions

### Trade-offs Made:

1. **Validation Approach**
   - **Choice**: Used Joi for validation instead of class-validator
   - **Why**: Joi is lightweight, has excellent TypeScript support, and provides clear error messages
   - **Trade-off**: Less integration with TypeScript decorators, but more flexible for complex validations

2. **Overlap Check Implementation**
   - **Choice**: Separate endpoint for overlap checking instead of inline validation
   - **Why**: Allows real-time checks from frontend without creating events
   - **Trade-off**: Additional API call, but better UX and prevents failed submissions

3. **Category Storage**
   - **Choice**: Store category IDs as array references instead of embedded documents
   - **Why**: Normalization prevents data duplication and ensures consistency
   - **Trade-off**: Requires population (joins), but maintains data integrity

4. **Pagination Strategy**
   - **Choice**: Simple offset-based pagination (skip/limit)
   - **Why**: Easy to implement and sufficient for most use cases
   - **Trade-off**: Slightly more frontend and backend logic

## 🔧 Weakest Parts & Improvements

### Current Weaknesses:

1. **Testing**
   - No unit or integration tests currently
   - **Improvement**: Add Jest/Mocha tests for controllers, repositories, and validation logic

2. **Authentication & Authorization**
   - No user authentication or role-based access control
   - **Improvement**: Implement JWT-based authentication and role permissions

3. **Logging**
   - Console.log statements instead of proper logging
   - **Improvement**: Integrate Winston or Pino for structured logging

## ⏱️ Time Spent

Approximately **3-4 hours** were spent on this project, distributed as follows:
- Initial setup and architecture: 1 hour
- Core CRUD operations: 1.5 hours
- Overlap detection feature: 1.5 hours


## 📚 Libraries & Tools Used

### Core Dependencies:

1. **Express.js** (v5.2.1)
   - Why: Industry-standard Node.js framework, mature ecosystem, excellent middleware support
   - Use case: HTTP server and routing

2. **pg (node-postgres)** (v8.11.3)
   - Why: Non-blocking PostgreSQL client for Node.js, excellent performance, connection pooling
   - Use case: Database driver and query execution

3. **Joi** (v18.0.2)
   - Why: Powerful schema validation, clear error messages, TypeScript support
   - Use case: Request body validation

4. **TypeScript** (v5.9.3)
   - Why: Type safety, better IDE support, catches errors at compile time
   - Use case: Development language

5. **dotenv** (v17.2.3)
   - Why: Standard for environment variable management
   - Use case: Configuration management

6. **cors** (v2.8.5)
   - Why: Enable cross-origin requests for frontend integration
   - Use case: CORS middleware

### Development Dependencies:

- **ts-node**: Run TypeScript directly without compilation during development
- **@types packages**: TypeScript type definitions for better development experience

## 📝 Code Attribution

- **Architecture Pattern**: Inspired by clean architecture principles and MVC pattern
- **Overlap Detection Logic**: Standard interval overlap algorithm (start1 < end2 && end1 > start2)
- **All code**: Written specifically for this project, no direct copying from external sources
- **Dependencies**: All libraries used are open-source with permissive licenses (MIT, Apache 2.0)

## 🔄 Scalability Considerations

### Backend Scalability Strategies:

1. **Database Optimization**
   - Indexed fields: `_id`, `start_time`, `end_time`, `category_id`
   - Pagination: Limit results to 10 per page to prevent memory issues

2. **Repository Pattern**
   - Database logic isolated in repository layer
   - Easy to swap PostgreSQL for another database if needed
   - Can implement caching layer (Redis) without changing controllers

3. **Async/Await Pattern**
   - Non-blocking I/O operations
   - Efficient handling of concurrent requests
   - Better resource utilization

4. **Modular Structure**
   - Clear separation: routes, controllers, repositories, schemas
   - Easy to split into microservices if needed
   - Individual components can be scaled independently


## 🎨 Backend API Design for Frontend Integration

### API Design Principles:

1. **Real-time Validation Support**
   - `/check-overlap` endpoint enables instant feedback to users
   - Frontend can validate event times before form submission
   - Reduces failed submissions and improves user experience

2. **Consistent Response Format**
   ```json
   {
     "success": true/false,
     "message": "Clear, user-friendly message",
     "data": {...},
     "error": "Detailed error if applicable"
   }
   ```

3. **Flexible Filtering & Pagination**
   - Support for single or multiple category filters
   - Pagination for better performance (10 items per page)
   - Results sorted by start_time for logical display

4. **RESTful Design**
   - Standard HTTP methods (GET, POST, DELETE)
   - Meaningful endpoint names
   - Proper HTTP status codes (200, 201, 400, 404, 500)


## 🏗️ Backend Project Structure

```
src/
├── config/          # Database configuration
├── constant/        # Application constants
├── controller/      # Request handlers (business logic)
├── interface/       # TypeScript interfaces
├── middleware/      # Express middleware (validation, DB connection)
├── repositories/    # Database operations (data access layer)
├── routes/          # API route definitions
├── schemas/         # Database table definitions (PostgreSQL)
├── seeders/         # Database seeders
├── validations/     # Joi validation schemas
├── app.ts           # Express app setup
└── server.ts        # Server entry point
```

## 🔌 Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/event_management
PORT=3000
NODE_ENV=development
```

## 📊 Database Schema

### Tables

**events**
- id (SERIAL PRIMARY KEY)
- name (VARCHAR)
- description (TEXT)
- start_time (TIMESTAMP)
- end_time (TIMESTAMP)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

**categories**
- id (SERIAL PRIMARY KEY)
- name (VARCHAR UNIQUE)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

**event_categories** (Junction table)
- id (SERIAL PRIMARY KEY)
- event_id (INTEGER, FK to events)
- category_id (INTEGER, FK to categories)
- created_at (TIMESTAMP)

## 📄 License

This project is open source and available under the MIT License.
