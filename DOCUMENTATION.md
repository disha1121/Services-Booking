# MERN Local Services Booking Application - Documentation

## 1. Software Requirement Specification (SRS)

### 1.1 Purpose
The purpose of this project is to develop a web-based application that allows users to find and book local services (e.g., cleaning, plumbing, electrical) and enables service providers to list their services and manage bookings.

### 1.2 Scope
The system facilitates the interaction between two main actors: **Users** (Customers) and **Service Providers**. It includes authentication, service listing, advanced filtering, booking management, and a dashboard for tracking service status.

### 1.3 Functional Requirements
- **Authentication**: Secure registration and login for Users and Providers using JWT.
- **Service Management**: Providers can add, update, and delete services.
- **Service Discovery**: Users can browse services, filter by category and price range, and view details.
- **Booking System**: Users can book services with date, time, and location.
- **Booking Workflow**: Status tracking (Pending -> Confirmed -> Completed).
- **Dashboard**: personalized view for managing bookings and services.

## 2. System Architecture

### 2.1 Technology Stack (MERN)
- **Frontend**: React.js (Vite), Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JSON Web Tokens (JWT)

### 2.2 Architecture Diagram (Conceptual)
[Client (React)] <--> [API Gateway (Express)] <--> [Controller Logic] <--> [Database (MongoDB)]

## 3. Database Schema

### 3.1 Users Collection
- `name`: String
- `email`: String (Unique)
- `password`: String (Hashed)
- `role`: Enum ['user', 'provider', 'admin']

### 3.2 Providers Collection
- `user`: ObjectId (Ref: User)
- `bio`: String
- `experience`: Number
- `servicesOffered`: Array[String]
- `rating`: Number

### 3.3 Services Collection
- `provider`: ObjectId (Ref: Provider)
- `name`: String
- `description`: String
- `price`: Number
- `category`: String
- `duration`: Number

### 3.4 Bookings Collection
- `user`: ObjectId (Ref: User)
- `provider`: ObjectId (Ref: Provider)
- `service`: ObjectId (Ref: Service)
- `date`: Date
- `status`: Enum ['pending', 'confirmed', 'completed', 'cancelled']
- `price`: Number

## 4. Module Description

### 4.1 Authentication Module
Handles user registration and login. Generates JWT tokens upon successful authentication, which are stored in the client's local storage for session management.

### 4.2 Service Management Module
Allows providers to create new service listings with details like price, duration, and category. Supports CRUD operations.

### 4.3 Booking System Module
Manages the lifecycle of a service request.
- **Create**: User initiates a booking.
- **Update**: Provider confirms or completes the booking.
- **View**: Both parties can view booking details and status.

### 4.4 Dashboard Module
A central hub for users to see their booking history and for providers to manage incoming requests. Includes status badges and action buttons.

## 5. Deployment Setup

### 5.1 Frontend (Vercel/Netlify)
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variables: `VITE_API_URL` (e.g., `https://your-backend-api.onrender.com/api`)

### 5.2 Backend (Render/Railway)
- Build Command: `npm install`
- Start Command: `npm start`
- Environment Variables:
    - `MONGO_URI`: Connection string to MongoDB Atlas.
    - `JWT_SECRET`: Secret key for signing tokens.
    - `PORT`: Port number (default 5000).

---
*Generated for Final Year Project Demonstration*
