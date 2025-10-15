# Technical Plan for Hadir Application

This document provides the detailed technical specifications as requested.

## 1. Database Schema (PostgreSQL)

The schema is designed to be relational and scalable.

| Table                 | Column              | Type          | Constraints                               | Description                                      |
| --------------------- | ------------------- | ------------- | ----------------------------------------- | ------------------------------------------------ |
| **Roles**             | `id`                | INTEGER       | PRIMARY KEY                               | Unique identifier for the role.                  |
|                       | `name`              | VARCHAR       | UNIQUE, NOT NULL                          | Name of the role (e.g., 'admin', 'instructor').  |
| **Organizations**     | `id`                | UUID          | PRIMARY KEY, DEFAULT uuid_generate_v4()   | Unique identifier for the organization.          |
|                       | `name`              | VARCHAR       | NOT NULL                                  | Name of the company or school.                   |
|                       | `subscription_plan` | VARCHAR       | DEFAULT 'free'                            | Subscription level.                              |
|                       | `owner_id`          | UUID          | FOREIGN KEY (Users.id)                    | The user who owns/created the organization.      |
| **Users**             | `id`                | UUID          | PRIMARY KEY, DEFAULT uuid_generate_v4()   | Unique identifier for the user.                  |
|                       | `full_name`         | VARCHAR       | NOT NULL                                  | User's full name.                                |
|                       | `email`             | VARCHAR       | UNIQUE, NOT NULL                          | User's email for login.                          |
|                       | `password_hash`     | VARCHAR       | NOT NULL                                  | Hashed password.                                 |
|                       | `role_id`           | INTEGER       | FOREIGN KEY (Roles.id), NOT NULL          | User's role within the system.                   |
|                       | `organization_id`   | UUID          | FOREIGN KEY (Organizations.id), NOT NULL  | The organization the user belongs to.            |
| **Groups**            | `id`                | UUID          | PRIMARY KEY                               | A class, team, or event group.                   |
|                       | `name`              | VARCHAR       | NOT NULL                                  | Name of the group.                               |
|                       | `instructor_id`     | UUID          | FOREIGN KEY (Users.id)                    | The instructor/manager of the group.             |
| **AttendanceSessions**| `id`                | UUID          | PRIMARY KEY                               | A single session for taking attendance.          |
|                       | `group_id`          | UUID          | FOREIGN KEY (Groups.id)                   | The group this session belongs to.               |
|                       | `method`            | VARCHAR       | NOT NULL                                  | 'qr_code', 'pin_code', etc.                      |
|                       | `status`            | VARCHAR       | 'active', 'expired'                       | Current status of the session.                   |
|                       | `session_data`      | JSONB         |                                           | Stores QR token, PIN, or location data.          |
|                       | `end_time`          | TIMESTAMP     | NOT NULL                                  | When the session automatically expires.          |
| **AttendanceRecords** | `id`                | UUID          | PRIMARY KEY                               | A record of a single user's attendance.          |
|                       | `session_id`        | UUID          | FOREIGN KEY (AttendanceSessions.id)       | The session this record is for.                  |
|                       | `user_id`           | UUID          | FOREIGN KEY (Users.id)                    | The user who checked in.                         |
|                       | `status`            | VARCHAR       | 'present', 'late', 'absent'               | The user's attendance status.                    |

---

## 2. API Endpoints

A comprehensive list of RESTful endpoints for the application.

### Auth
- `POST /api/auth/register` - Register a new organization and owner account.
- `POST /api/auth/login` - Log in a user and return a JWT.
- `GET /api/auth/me` - Get the profile of the currently logged-in user.

### Groups (for Instructors)
- `POST /api/groups` - Create a new group (class, team).
- `GET /api/groups` - Get all groups for the current instructor.
- `GET /api/groups/:id` - Get details for a single group.
- `PUT /api/groups/:id` - Update a group.
- `DELETE /api/groups/:id` - Delete a group.
- `POST /api/groups/:id/members` - Invite a member to the group.

### Groups (for Students)
- `POST /api/groups/join` - Join a group using an invitation code.

### Attendance
- `POST /api/groups/:groupId/sessions` - **(Implemented)** Start a new attendance session.
- `GET /api/sessions/:sessionId` - Get the current status and data (QR/PIN) for an active session.
- `POST /api/sessions/:sessionId/check-in` - Record attendance for the current user.

### Reports
- `GET /api/groups/:groupId/reports/attendance` - Get a detailed attendance report for a group.
- `GET /api/groups/:groupId/reports/attendance/export` - Export the report to CSV or PDF.

---

## 3. Implementation Roadmap

A phased approach to building the Hadir application.

**Phase 1: MVP Backend & Core Functionality (4-5 Weeks)**
1.  **Setup:** Project scaffolding, CI/CD pipeline, and database setup.
2.  **Auth:** Implement user registration, login, and profile management with JWT.
3.  **Group Management:** CRUD operations for groups and member invitations.
4.  **Core Attendance:** Implement QR Code and PIN-based attendance tracking.
5.  **Basic Reporting:** A simple API endpoint to view attendance records for a group.

**Phase 2: Mobile App (React Native) & Feature Expansion (6 Weeks)**
1.  **Setup:** Initialize React Native project and set up navigation.
2.  **Auth:** Implement login and registration screens.
3.  **Student Flow:** Screens for students to view their groups and join new ones.
4.  **Attendance Flow:** Implement the QR code scanner and PIN entry screens for check-in.
5.  **Instructor Flow:** Screens for instructors to start and monitor attendance sessions.

**Phase 3: Web Dashboard (React) & Advanced Features (5 Weeks)**
1.  **Setup:** Initialize React/Next.js project for the admin/instructor dashboard.
2.  **Advanced Reports:** Build a data table with filtering, sorting, and visualization for attendance reports.
3.  **Exporting:** Implement the functionality to export reports to CSV and PDF.
4.  **User Management:** UI for admins to manage all users and organizations.
5.  **Geofencing:** Add the geofencing attendance method to the backend and mobile app.

**Phase 4: Polish & Production (3-4 Weeks)**
1.  **Notifications:** Integrate push notifications for session reminders and confirmations.
2.  **Absence Requests:** Implement the full workflow for students to request absences.
3.  **UI/UX Polish:** Implement dark mode, themes, and ensure a responsive design.
4.  **Testing:** Thorough end-to-end testing and bug fixing.
5.  **Deployment:** Deploy the backend, mobile apps (to stores), and web dashboard to production.
