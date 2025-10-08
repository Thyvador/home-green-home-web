This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Home Green Home Web - MVP TODO List

This is a high-level TODO list for the Minimum Viable Product (MVP) of the Home Green Home web application, based on the functional and technical specifications.

## Epic: Project Setup & Foundation
- [x] Configure API client to connect to the backend API based on the OpenAPI specification.
- [x] Set up routing for the main application pages (e.g., `/login`, `/register`, `/dashboard`, `/challenges`, `/profile`).
- [x] Implement basic internationalization (i18n) structure.

## Epic: User Authentication
- [x] **Registration Page:** Create a form for users to sign up with email and password.
- [x] **Login Page:** Create a form for users to log in.
- [x] **Session Management:** Implement token-based session management to handle user authentication state.
- [x] **Protected Routes:** Ensure that pages like the dashboard and profile are only accessible to logged-in users.

## Epic: Public Pages
- [x] **Landing Page:** Create a public-facing home page to present the product and its mission.

## Epic: User customisation
- [x] **Select Environment:** Select between city or country side environment
- [x] **Select global objectives:** Chose in a set of global objectives

## Epic: Dashboard
- [ ] **Dashboard Page:** Create the main landing page for logged-in users.
- [ ] **Display Daily Challenges:** Show a section with challenges for the user to engage with.
- [ ] **Display User Progress:** Show the user's current score and number of badges earned.

## Epic: Challenges
- [ ] **Challenges Page:** Create a page that lists all available challenges for the user.
- [ ] **Challenge Detail Page:** Create a page to show the details of a specific challenge.
- [ ] **Complete a Challenge:** Implement the functionality for a user to mark a challenge as "completed".

## Epic: Profile & Badges
- [ ] **Profile Page:** Create a basic user profile page displaying their name and environment.
- [ ] **Badges Section:** On the profile page, display the badges the user has earned.

## Epic: Styling & UI
- [ ] **Theme Integration:** Integrate the common Material-UI theme from `home-green-home-theme.json` to ensure brand consistency.
- [ ] **Layout:** Create a main layout component with a navigation header and footer.
- [ ] **Responsive Design:** Ensure the MVP pages are usable on both desktop and mobile browsers.