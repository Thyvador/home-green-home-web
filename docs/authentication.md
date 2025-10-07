# Authentication in Home Green Home Web

This document outlines the authentication mechanism implemented in the Home Green Home web application.

## Overview

The web application utilizes a token-based authentication system to secure user access to protected resources. This system involves user registration, login, session management using JSON Web Tokens (JWTs), and route protection.

## Key Components

### 1. Backend API Integration

-   **OpenAPI Specification:** The backend API's authentication endpoints (registration, login, token refresh) are defined in the `api.oas.yaml`.
-   **API Client:** A type-safe API client (e.g., generated using `openapi-typescript-codegen`) is used to interact with these backend endpoints. This client handles the communication, including sending credentials and receiving tokens.

### 2. Authentication State Management

-   **Context API/State Management Library:** The application's authentication state (e.g., `isAuthenticated`, `user` object, `token`) is managed globally using React's Context API or a dedicated state management library (e.g., Zustand, Redux Toolkit).
-   **Authentication Provider:** A central provider component wraps the application, making the authentication state and related functions (login, logout) available to all child components.

### 3. User Registration

-   **Page:** The registration functionality is handled by the `/register` page (`src/app/register/page.tsx`).
-   **Form:** Users provide their email and password through a dedicated registration form.
-   **Process:** Upon submission, the API client sends the user's credentials to the backend's registration endpoint. Successful registration typically redirects the user to the login page.

### 4. User Login

-   **Page:** The login functionality is handled by the `/login` page (`src/app/login/page.tsx`).
-   **Form:** Users provide their registered email and password through a login form.
-   **Process:**
    1.  The API client sends the credentials to the backend's login endpoint.
    2.  Upon successful authentication, the backend returns a JWT.
    3.  The JWT is securely stored (preferably in an HTTP-only cookie).
    4.  The global authentication state is updated.
    5.  The user is redirected to the dashboard (`/dashboard`).

### 5. Session Management

-   **Token Storage:** JWTs are stored securely, ideally in HTTP-only cookies to mitigate Cross-Site Scripting (XSS) attacks. This prevents client-side JavaScript from directly accessing the token.
-   **Token Refresh (Optional but Recommended):** For enhanced security and user experience, a token refresh mechanism can be implemented. This involves using a refresh token (also stored securely) to obtain new access tokens before the current one expires, minimizing the need for frequent re-logins.
-   **Logout:** The logout process involves:
    1.  Clearing the authentication token from storage (e.g., invalidating the HTTP-only cookie).
    2.  Resetting the global authentication state.
    3.  Redirecting the user to the login page.

### 6. Protected Routes

-   **Next.js Middleware:** Route protection is enforced using Next.js middleware (`src/middleware.ts`).
-   **Mechanism:**
    1.  The middleware intercepts requests to protected routes.
    2.  It checks for the presence and validity of the authentication token.
    3.  If the token is missing or invalid, the user is redirected to the login page.
    4.  Conversely, if an authenticated user attempts to access public authentication pages (e.g., `/login`, `/register`), they are redirected to the dashboard.

## Implementation Details (Future Considerations)

-   **Error Handling:** Robust error handling should be implemented for all authentication-related API calls and form submissions, providing clear feedback to the user.
-   **Loading States:** Implement loading indicators during API calls to improve user experience.
-   **Password Reset:** Consider adding a password reset flow for forgotten passwords.
-   **Two-Factor Authentication (2FA):** For higher security requirements, 2FA can be integrated.
