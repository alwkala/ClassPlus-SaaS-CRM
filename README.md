
# ClassPlus - Training Academy CRM

## 1. Introduction

**ClassPlus** is a professional, modern, and intuitive SaaS CRM (Customer Relationship Management) application designed specifically for managing training academies, educational centers, and coaching institutes. This frontend prototype showcases the core functionalities of the system, built with a focus on clean design, user experience, and robust features.

The application is designed from the ground up with full **Arabic Right-to-Left (RTL)** support, ensuring a seamless and natural user experience for Arabic-speaking users.

## 2. Key Features

- **Responsive Dashboard:** A central hub providing an at-a-glance overview of key metrics like total students, active courses, revenue, and staff count. It also features lists of recent students and latest payments.
- **Comprehensive Student Management:**
  - Full CRUD (Create, Read, Update, Delete) functionality for student profiles.
  - Advanced filtering by enrollment status and course.
  - Bulk import and export of student data via CSV files.
- **Intuitive Course Management:**
  - Full CRUD operations for courses.
  - Detailed course information including instructor, schedule, occupancy, and status (Upcoming, Ongoing, Completed).
  - Filtering by instructor, course status, and type (Online/Offline).
  - CSV data import and export.
- **Efficient Staff Administration:**
  - Manage profiles for instructors, administrators, and support staff.
  - Full CRUD capabilities.
  - Filter staff members by their role.
  - CSV data import and export.
- **Integrated Billing & Payments:**
  - Track invoices and payments for all students.
  - Full CRUD functionality for billing records.
  - Quick filtering by payment status (Paid, Pending, Overdue) and payment method.
  - CSV data import and export.
- **Modern UI/UX:**
  - Clean, responsive, and mobile-first design.
  - Collapsible sidebar for maximizing screen real estate.
  - Interactive tables, modals for data entry, and status badges for clarity.
  - Full RTL layout for Arabic language support.

## 3. Tech Stack

This project is a frontend application built with modern web technologies:

- **React 19:** A JavaScript library for building user interfaces.
- **TypeScript:** A statically typed superset of JavaScript that adds type safety.
- **Tailwind CSS:** A utility-first CSS framework for rapid UI development. The configuration is extended with a custom color palette and the 'Cairo' font family for Arabic typography.
- **Vite (assumed environment):** A next-generation frontend tooling that provides a faster and leaner development experience.
- **Mock Data:** The application currently operates using static, mock data to simulate a backend, allowing for full UI and feature demonstration.

## 4. Project Structure

The project follows a standard React component-based architecture for scalability and maintainability.

```
/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Billing.tsx
│   │   ├── Card.tsx
│   │   ├── Courses.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Staff.tsx
│   │   ├── Students.tsx
│   │   └── Table.tsx
│   ├── App.tsx             # Main layout and view router
│   ├── constants.tsx       # Mock data and SVG icons
│   ├── index.css           # Global styles (if any)
│   ├── index.tsx           # React app entry point
│   └── types.ts            # TypeScript type definitions
├── .gitignore
├── index.html              # Main HTML file
├── metadata.json
├── package.json
└── README.md
```

### Component Breakdown

- **`App.tsx`**: The root component that manages the main application layout, including the `Sidebar`, `Header`, and the main content area. It controls which view (`Dashboard`, `Students`, etc.) is currently active.
- **`Sidebar.tsx`**: The main navigation component. It is collapsible on desktop and slides in on mobile.
- **`Header.tsx`**: The top bar containing the search input, notifications, and user profile dropdown.
- **`Dashboard.tsx`**: Displays summary cards and tables for a quick overview.
- **`Students.tsx` / `Courses.tsx` / `Staff.tsx` / `Billing.tsx`**: These are the main "view" components. Each one manages the state and logic for its respective module, including filtering, data manipulation, and rendering the main table and action buttons. They also handle the logic for opening the data entry modals.
- **`Table.tsx`**: A generic, reusable table component that accepts columns and data as props, used across all management views.
- **`Card.tsx`**: A reusable component for displaying key statistics on the dashboard.
- **`*FormModal.tsx`**: Each management view has its own modal component (e.g., `StudentFormModal`) for creating and editing records.

## 5. Data Management

- **Types:** All data structures (`Student`, `Course`, `Staff`, `Payment`) are strictly typed using TypeScript interfaces defined in `types.ts`.
- **Mock Data:** The application is powered by mock data located in `constants.tsx`. This allows the UI to be fully interactive without a backend connection.
- **State Management:** Component-level state is managed using React hooks (`useState`, `useMemo`, `useEffect`).

## 6. How to Run (Hypothetical)

In a standard local development environment, you would run the application as follows:

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Start the development server:**
    ```bash
    npm run dev
    ```
3.  Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).

## 7. Future Enhancements

While this prototype is feature-complete from a frontend perspective, future development would involve:

- **Backend Integration:** Replace the mock data with API calls to a real backend service (e.g., Node.js/Express, Ruby on Rails, Django) connected to a database (e.g., PostgreSQL, MongoDB).
- **Authentication:** Implement a full authentication system with user roles and permissions (e.g., Admin, Instructor, Student).
- **Advanced Analytics:** Create a dedicated reporting page with charts and graphs to visualize academy performance over time.
- **Calendar View:** Integrate a calendar for a more visual representation of course schedules.
- **Student Portal:** Develop a separate interface for students to view their courses, progress, and payment history.
- **Real-time Notifications:** Add a notification system for important events like new enrollments or overdue payments.

---

*This documentation provides a comprehensive overview of the ClassPlus CRM application. Developed by eplusweb.com.*
