# Pizzaria Project

This is the frontend for the Pizzaria project, a web application for managing a pizzeria.

## Backend

This project depends on a backend application to function correctly. You can find the backend repository [here](https://github.com/Leonildo-Gomes/pizzaria-backend.git).

## Features

*   **User Authentication:** Users can sign up and log in to the application.
*   **Dashboard:** A central place for managing the pizzeria's operations.
    *   **Order Management:** View and manage customer orders.
    *   **Category Management:** Create, view, update, and delete product categories.
    *   **Product Management:** Create, view, update, and delete products.

## Technologies Used

*   **Framework:** [Next.js](https://nextjs.org/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Sass](https://sass-lang.com/)
*   **API Communication:** [Axios](https://axios-http.com/)
*   **UI Components:** [Lucide React](https://lucide.dev/guide/packages/lucide-react) for icons.
*   **Notifications:** [Sonner](https://sonner.emilkowal.ski/) for toast notifications.
*   **Cookie Management:** [cookies-next](https://www.npmjs.com/package/cookies-next)

## Screen shots

### Login
![Login](./screen_shot/login.png)

### Dashboard
![Dashboard](./screen_shot/dashboard.png)

### Dashboard Mobile
![Dashboard Mobile](./screen_shot/dashboard_mobile.png)

### Product
![Product](./screen_shot/product.png)


## Getting Started

### Prerequisites

*   Node.js (v20 or later)
*   npm or yarn

## Set up environment variables 
* Create a `.env` file in the root of the project and add the Firebase variables as shown in `.env.example`.
    
    ```bash
    NEXT_PUBLIC_API_URL= your_url
    ```
### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/pizzaria-frontend.git
    ```
2.  Navigate to the project directory:
    ```bash
    cd pizzaria-frontend
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```
4.  Create a `.env` file by copying the `.env.example` file:
    ```bash
    cp .env.example .env
    ```
    Then, update the `.env` file with your backend API URL.

### Environment Variables

To run this project, you will need to add the following environment variables to your `.env` file:

`NEXT_PUBLIC_API_URL`

### Running the Application

1.  Start the development server:
    ```bash
    npm run dev
    ```
2.  Open your browser and navigate to `http://localhost:3000`.

## Folder Structure

```
/
├── public/ # Static assets
├── src/ # Source code
│   ├── app/ # Next.js App Router
│   │   ├── dashboard/ # Dashboard pages
│   │   ├── signup/ # Signup page
│   │   └── page.tsx # Home/Login page
│   ├── components/ # Reusable components
│   ├── lib/ # Library files (helpers, types)
│   ├── providers/ # React Context providers
│   └── services/ # API service configuration
├── .gitignore
├── next.config.ts
├── package.json
├── README.md
└── tsconfig.json
```