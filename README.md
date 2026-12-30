# 🏡 Stayora — Discover Stays. Explore Places. Travel Better.

Stayora is a full-stack accommodation booking and local tourism platform built using the MERN stack. It allows users to discover accommodations, manage property listings, request bookings, make online payments, explore tourist destinations, and get AI-powered travel assistance.

The platform combines accommodation discovery and travel planning into one application.

---

## ✨ Features

### 🏠 Accommodation Management
- Browse accommodation listings.
- Search listings by title, location, and country.
- Filter by categories and price range.
- Sort listings by price and date.
- View detailed accommodation information.
- Create, edit, and delete listings.
- Upload listing images using Cloudinary.

### 🔐 Authentication & Authorization
- User registration and login.
- Session-based authentication.
- Protected routes.
- Owner-based listing management.
- Role-based access restrictions.

### 📅 Booking Management
- Submit accommodation booking requests.
- Specify check-in and check-out dates.
- View personal booking history.
- Manage received booking requests as a property owner.
- Approve or reject booking requests.
- Cancel eligible bookings.
- Prevent conflicting booking requests.

### 💳 Online Payments
- Razorpay payment gateway integration.
- Test-mode payment checkout.
- Server-side payment signature verification.
- Payment status tracking.
- Booking confirmation after successful payment.
- Failed payment handling.

### 🌍 Tourist Places & Local Discovery
- Explore tourist destinations.
- Browse destinations by category.
- View detailed information about tourist places.
- Access destination information such as location, description, entry fees, visiting hours, and best visiting season.
- Admin functionality for managing tourist places.

### 🤖 AI Travel Assistant
- AI-powered travel recommendations using Google Gemini.
- Get destination suggestions.
- Discover accommodation options.
- Generate travel itineraries.
- Plan trips according to budget and interests.
- Ask follow-up questions using conversation history.
- Get recommendations using available Stayora database information.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Passport.js, Express Session |
| Session Storage | connect-mongo |
| Image Storage | Cloudinary, Multer |
| Payment Gateway | Razorpay |
| AI Integration | Google Gemini API |
| API Communication | REST APIs |
| Development Tools | Git, GitHub, VS Code |

---

## 🏗️ Project Architecture

Stayora follows a separate frontend and backend architecture within a single repository.

```text
Stayora/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── controllers/
│   ├── booking.js
│   ├── user.js
│   ├── aiController.js
│   ├── touristPlace.js
│   └── ...
│
├── models/
│   ├── user.js
│   ├── listing.js
│   ├── booking.js
│   ├── payment.js
│   ├── touristPlace.js
│   └── ...
│
├── routes/
│   ├── user.js
│   ├── listing.js
│   ├── booking.js
│   ├── ai.js
│   ├── touristPlace.js
│   └── ...
│
├── services/
│   └── geminiService.js
│
├── middleware.js
├── index.js
├── seedTouristPlaces.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run Stayora locally.

### Prerequisites

Install the following:

- Node.js
- npm
- Git
- MongoDB Atlas account
- Cloudinary account
- Razorpay test account
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Raghava-bot/Stayora.git
cd Stayora
```

### 2. Install Backend Dependencies

From the root directory:

```bash
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file in the root directory.

Add the following variables:

```env
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

ATLASDB_URL=your_mongodb_connection_string

SECRET=your_session_secret

PORT=3000
FRONTEND_URL=http://localhost:5173

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model
```

Replace the example values with your actual credentials.

### 4. Start the Backend

```bash
npm start
```

The backend runs on:

```text
http://localhost:3000
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd Frontend
npm install
```

### 6. Configure Frontend Environment Variables

Create a `.env` file inside the `Frontend` directory.

```env
VITE_API_BASE_URL=http://localhost:3000
```

### 7. Start the Frontend

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use Stayora.

---

## 🔌 Important API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/listings/api/all` | Retrieve accommodation listings |
| GET | `/listings/api/:id` | Retrieve listing details |
| POST | `/signup` | Register a user |
| POST | `/login` | Authenticate a user |
| POST | `/logout` | Log out |
| GET | `/api/current-user` | Retrieve current user |
| POST | `/ai/chat` | AI travel assistant |
| `/` | `/tourist-places` | Tourist place management routes |
| `/` | `/bookings` | Booking management routes |
| `/` | `/payments` | Payment management routes |
| GET | `/health` | Backend health check |

Refer to the corresponding files inside `routes/` for individual route definitions.

---

## 🔒 Security Considerations

- Environment variables are used for sensitive credentials.
- Authentication middleware protects restricted routes.
- Authorization checks control access to protected operations.
- Payment signatures are verified on the backend.
- Booking requests are validated before processing.
- Sensitive environment files and dependencies should not be committed to GitHub.

**Never upload your `.env` files or expose API keys, database credentials, or payment secrets.**

---

## 💳 Payment Testing

Stayora integrates Razorpay in test mode.

Use Razorpay's official test credentials and test payment methods when validating the checkout workflow.

No real payment should be made during test-mode development.

---

## 🚀 Future Improvements

Potential areas for further development:

- Real-time chat between guests and property owners.
- In-app notifications.
- Enhanced travel recommendations.
- Additional booking and availability improvements.
- Expanded destination discovery features.

---

## 👨‍💻 Author

**Raghava**

GitHub: [Raghava-bot](https://github.com/Raghava-bot)

Project Repository: [Stayora](https://github.com/Raghava-bot/Stayora)

---

⭐ If you find this project interesting, consider giving the repository a star!
