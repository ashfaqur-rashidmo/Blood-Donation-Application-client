# 🩸 BloodLink — Blood Donation Platform

**BloodLink** is a web-based blood donation platform designed to connect blood donors with people who need blood. It provides a centralized platform for managing blood donation requests, finding eligible donors, and coordinating donation activities.

The platform includes role-based dashboards for Donors, Volunteers, and Administrators, with authentication and authorization to ensure secure access to different features.

## 🌐 Live Website

- **Live URL:** https://blood-donation-appliction-client.vercel.app
- **Backend API:** https://blood-donation-application-server-iota.vercel.app
- **Server Repository:** https://github.com/ashfaqur-rashidmo/Blood-Donation-Application-server

## ✨ Key Features

### 🔐 Authentication & User Management
- User registration and login using email and password.
- Better Auth integration with MongoDB.
- JWT-based authentication for secure backend API communication.
- Default user role: Donor.
- User account status management (Active / Blocked).
- Profile management with avatar, blood group, district, and upazila.

### 🩸 Blood Donation Management
- Create blood donation requests.
- Browse available pending donation requests.
- View detailed donation request information.
- Respond to donation requests by confirming a donation.
- Manage personal donation requests.
- Update and delete donation requests.
- Track donation statuses:
  - Pending
  - In Progress
  - Done
  - Canceled

### 👥 Donor Search
- Search donors by blood group.
- Filter donors by district and upazila.
- View matching donor information.

### 📊 Role-Based Dashboard

**Donor**
- View personal donation statistics and recent requests.
- Create and manage personal donation requests.
- Update profile information.
- Track donation progress.

**Volunteer**
- View all blood donation requests.
- Filter donation requests.
- Update donation request statuses.

**Administrator**
- View platform statistics.
- Manage registered users.
- Block and unblock user accounts.
- Promote users to Volunteer or Administrator.
- Manage all blood donation requests.

### 💰 Funding Management
- View funding records.
- Contribute funds to support the organization.
- [Add payment gateway details if implemented.]

### 🤖 AI-Powered Blood Donation Chatbot
- Provides general information about blood donation.
- Answers questions about donor eligibility, preparation, the donation process, and aftercare.
- Encourages users to consult healthcare professionals for personal medical advice.

> Remove any feature above that is not implemented in the deployed application. Add your actual chatbot and payment provider details where applicable.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend Framework | Next.js (App Router) |
| Language | TypeScript |
| UI Library | [HeroUI / shadcn/ui — use the one implemented] |
| Styling | Tailwind CSS |
| Authentication | Better Auth |
| Database | MongoDB |
| API Communication | Fetch API / Axios |
| Form Management | [Add your actual package] |
| Notifications | [Add your actual package] |
| Image Upload | ImgBB |
| Deployment | Vercel |

## 📦 NPM Packages

The project uses the following packages. Check `package.json` for the complete and current dependency list.

- `next` — React framework.
- `react` and `react-dom` — UI development.
- `typescript` — Static type checking.
- `better-auth` — Authentication and session management.
- `tailwindcss` — Utility-first CSS framework.
- `lucide-react` — Icons.
- [Add other packages actually used in your project.]

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ashfaqur-rashidmo/Blood-Donation-Application-client
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

Add other environment variables required by your actual implementation.

**Important:** Never commit `.env.local` or expose private credentials in frontend source code. Remember that variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```text
client/
├── public/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── (dashboard)/
│   │   ├── donation-requests/
│   │   ├── search/
│   │   ├── funding/
│   │   └── page.tsx
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── types/
│   └── ...
├── .env.local
├── next.config.ts
├── package.json
└── README.md
```

*Adjust the directory structure above to match your actual project.*

## 🔒 Security

- Authentication is managed through Better Auth.
- Private application routes require authentication.
- Role-based access controls restrict dashboard functionality.
- JWT tokens are used to authenticate requests to protected backend APIs.
- Sensitive configuration values are managed through environment variables.
- Blocked accounts are restricted from performing protected actions.

## 👤 User Roles

| Role | Permissions |
|---|---|
| Donor | Search donors, create donation requests, respond to requests, and manage personal requests and profile. |
| Volunteer | View and update donation request statuses. |
| Admin | Manage users, donation requests, roles, and platform information. |

## 🚀 Deployment

The frontend is deployed using **Vercel**.

Before deployment:

1. Configure all required production environment variables.
2. Set the production Better Auth URL.
3. Configure the deployed backend API URL.
4. Verify that the backend CORS configuration allows the frontend domain.
5. Test authentication, private routes, and page reload behavior.
6. Verify all application routes work correctly in production.

## 👨‍💻 Author

**Mohammad Ashfaqur Rashid**

- GitHub: [ashfaqur-rashidmo](https://github.com/ashfaqur-rashidmo)
- LinkedIn: [Mohammad Ashfaqur Rashid](https://www.linkedin.com/in/mohammad-ashfaqur-rashid)

---

*BloodLink — Connecting Lives Through Blood Donation.*