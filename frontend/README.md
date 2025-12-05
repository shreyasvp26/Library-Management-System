# Libra Frontend

The React-based user interface for the Libra Library Management System.

## 🚀 Features

-   **Modern UI**: Built with Tailwind CSS for a clean, professional look.
-   **Interactive Animations**: Powered by Framer Motion for a smooth user experience.
-   **Responsive Layout**: Optimized for desktop and tablet devices.
-   **State Management**: React Context API for authentication and global state.
-   **Toast Notifications**: Custom toast system for user feedback.

## 🛠️ Tech Stack

-   **React 18**
-   **Vite**
-   **Tailwind CSS**
-   **Framer Motion**
-   **Axios**
-   **React Router DOM**
-   **Lucide React**

## 📦 Installation

1.  **Install dependencies**
    ```bash
    npm install
    ```

2.  **Configure Environment**
    Copy `.env.example` to `.env`:
    ```bash
    cp .env.example .env
    ```
    Ensure `VITE_API_URL` points to your backend (default: `http://localhost:5001`).

3.  **Start Development Server**
    ```bash
    npm run dev
    ```

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

The output will be in the `dist` directory.
