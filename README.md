# Libra - Library Management System

![Libra LMS Banner](https://via.placeholder.com/1200x400?text=Libra+LMS)

> A modern, full-stack Library Management System built with the MERN stack. Designed for efficiency, ease of use, and a premium user experience.

## 🚀 Overview

Libra is a comprehensive solution for managing library operations. It streamlines the process of tracking books, managing members, and handling circulation (issues/returns). Built with a focus on performance and scalability, it features a robust Node.js backend and a responsive, interactive React frontend.

## ✨ Key Features

-   **🔐 Secure Authentication**: JWT-based auth with access/refresh token rotation and role-based access control (Admin, Librarian).
-   **📚 Book Management**: Complete CRUD operations for books, including stock tracking and categorization.
-   **👥 Member Management**: Manage student and faculty records with history tracking.
-   **🔄 Circulation System**: Streamlined issue and return process with automatic stock adjustments.
-   **📊 Dashboard & Reports**: Real-time insights into library usage and inventory status.
-   **📱 Responsive Design**: Fully responsive UI built with Tailwind CSS and Framer Motion for smooth animations.

## 🛠️ Tech Stack

### Frontend
-   **React**: UI Library (Vite)
-   **Tailwind CSS**: Styling
-   **Framer Motion**: Animations
-   **Axios**: API Integration
-   **Lucide React**: Icons

### Backend
-   **Node.js & Express**: RESTful API
-   **MongoDB & Mongoose**: Database & ODM
-   **JWT**: Authentication
-   **Joi**: Validation

## 🏁 Getting Started

### Prerequisites
-   Node.js (v14+)
-   MongoDB (Local or Atlas)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/libra-lms.git
    cd libra-lms
    ```

2.  **Backend Setup**
    ```bash
    cd backend
    npm install
    cp .env.example .env  # Configure your environment variables
    npm run seed          # Optional: Seed database with initial data
    npm run dev
    ```

3.  **Frontend Setup**
    ```bash
    cd frontend
    npm install
    cp .env.example .env  # Configure API URL
    npm run dev
    ```

## 📝 API Documentation

The backend includes a comprehensive Swagger/OpenAPI documentation.
Access it at: `http://localhost:5001/api/docs` (when server is running).

## 📄 License

This project is licensed under the MIT License.

---
*Built for the Modern Web*
