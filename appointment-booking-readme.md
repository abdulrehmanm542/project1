# Appointment Booking App

A simple full-stack appointment booking application with a **React frontend**, **Node.js backend**, and **Supabase** for authentication and database.

The app allows customers to register, log in, view services, choose available time slots, and book appointments. Admin users can manage services, manage available slots, and view/update bookings.

---

## Tech Stack

### Frontend

```txt
React
Vite
Tailwind CSS
React Router DOM
Axios
Supabase JS Client
```

### Backend

```txt
Node.js
Express.js
Supabase JS SDK
CORS
dotenv
Helmet
Morgan
```

### Database/Auth

```txt
Supabase Auth
Supabase PostgreSQL
```

---

## Project Structure

```txt
appointment-booking-app/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── supabase.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── service.controller.js
│   │   │   ├── slot.controller.js
│   │   │   └── booking.controller.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   ├── admin.middleware.js
│   │   │   └── error.middleware.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── service.routes.js
│   │   │   ├── slot.routes.js
│   │   │   └── booking.routes.js
│   │   │
│   │   ├── utils/
│   │   │   ├── response.js
│   │   │   └── validators.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js
│   │   │   ├── auth.api.js
│   │   │   ├── service.api.js
│   │   │   ├── slot.api.js
│   │   │   └── booking.api.js
│   │   │
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   └── Loader.jsx
│   │   │   │
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── DashboardLayout.jsx
│   │   │   │
│   │   │   ├── services/
│   │   │   │   └── ServiceCard.jsx
│   │   │   │
│   │   │   ├── slots/
│   │   │   │   └── SlotCard.jsx
│   │   │   │
│   │   │   └── bookings/
│   │   │       └── BookingCard.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   │
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   │   ├── Home.jsx
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   │
│   │   │   ├── customer/
│   │   │   │   ├── Services.jsx
│   │   │   │   ├── BookAppointment.jsx
│   │   │   │   └── MyBookings.jsx
│   │   │   │
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── ManageServices.jsx
│   │   │       ├── ManageSlots.jsx
│   │   │       └── ManageBookings.jsx
│   │   │
│   │   ├── routes/
│   │   │   ├── AppRoutes.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   │
│   │   ├── lib/
│   │   │   └── supabase.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
└── README.md
```

---

## Backend

The backend is responsible for API logic, authentication verification, role-based access, booking validation, and database operations using Supabase.

### Backend Responsibilities

```txt
Verify logged-in users
Protect private routes
Protect admin-only routes
Create user profiles
Manage services
Manage appointment slots
Manage bookings
Prevent double booking
Update slot availability
Return clean API responses
```

### Backend Setup

Go to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install express cors dotenv helmet morgan @supabase/supabase-js
npm install -D nodemon
```

### Backend package.json Scripts

```json
{
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js"
  }
}
```

### Backend Environment Variables

Create this file:

```txt
backend/.env
```

```env
PORT=5000
NODE_ENV=development

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

FRONTEND_URL=http://localhost:5173
```

Create example file:

```txt
backend/.env.example
```

```env
PORT=5000
NODE_ENV=development

SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

FRONTEND_URL=http://localhost:5173
```

Important:

```txt
SUPABASE_SERVICE_ROLE_KEY must only be used in the backend.
Never expose SUPABASE_SERVICE_ROLE_KEY in the frontend.
```

---

## Backend Folder Details

### config/supabase.js

Creates and exports the Supabase backend client.

Purpose:

```txt
Connect backend with Supabase
Use service role key for secure server-side database actions
Allow controllers to query Supabase tables
```

### middleware/auth.middleware.js

Protects private routes.

Purpose:

```txt
Read token from Authorization header
Verify token with Supabase Auth
Fetch user profile from profiles table
Attach user and profile to request
Block unauthenticated users
```

Expected request header:

```txt
Authorization: Bearer <supabase_access_token>
```

### middleware/admin.middleware.js

Protects admin routes.

Purpose:

```txt
Check logged-in user role
Allow only users with role admin
Reject customer users from admin APIs
```

### middleware/error.middleware.js

Handles errors in one place.

Response format:

```json
{
  "success": false,
  "message": "Something went wrong"
}
```

### utils/response.js

Reusable response helpers.

Example success response:

```json
{
  "success": true,
  "message": "Request successful",
  "data": {}
}
```

Example error response:

```json
{
  "success": false,
  "message": "Error message"
}
```

### utils/validators.js

Reusable validation helpers.

Used for:

```txt
Service validation
Slot validation
Booking validation
Required fields
Date/time checks
```

---

## Backend API Routes

Base URL:

```txt
http://localhost:5000/api
```

### Auth Routes

```txt
POST /api/auth/profile
GET  /api/auth/me
```

#### POST /api/auth/profile

Creates a profile after user signup.

Request body:

```json
{
  "id": "user_uuid",
  "full_name": "John Doe",
  "phone": "03001234567"
}
```

Response:

```json
{
  "success": true,
  "message": "Profile created successfully"
}
```

#### GET /api/auth/me

Returns the current logged-in user profile.

Headers:

```txt
Authorization: Bearer <token>
```

Response:

```json
{
  "success": true,
  "data": {
    "id": "user_uuid",
    "full_name": "John Doe",
    "role": "customer",
    "phone": "03001234567"
  }
}
```

### Service Routes

```txt
GET    /api/services
GET    /api/services/:id
POST   /api/services
PUT    /api/services/:id
DELETE /api/services/:id
```

Customer/public access:

```txt
GET /api/services
GET /api/services/:id
```

Admin-only access:

```txt
POST /api/services
PUT /api/services/:id
DELETE /api/services/:id
```

Example service object:

```json
{
  "id": "service_uuid",
  "title": "Consultation Call",
  "description": "30-minute consultation session",
  "duration_minutes": 30,
  "price": 20,
  "is_active": true
}
```

Create service request:

```json
{
  "title": "Consultation Call",
  "description": "30-minute consultation session",
  "duration_minutes": 30,
  "price": 20
}
```

### Slot Routes

```txt
GET    /api/slots
GET    /api/slots/service/:serviceId
POST   /api/slots
PUT    /api/slots/:id
DELETE /api/slots/:id
```

Customer/public access:

```txt
GET /api/slots
GET /api/slots/service/:serviceId
```

Admin-only access:

```txt
POST /api/slots
PUT /api/slots/:id
DELETE /api/slots/:id
```

Create slot request:

```json
{
  "service_id": "service_uuid",
  "start_time": "2026-07-01T10:00:00Z",
  "end_time": "2026-07-01T10:30:00Z"
}
```

Example slot object:

```json
{
  "id": "slot_uuid",
  "service_id": "service_uuid",
  "start_time": "2026-07-01T10:00:00Z",
  "end_time": "2026-07-01T10:30:00Z",
  "is_available": true
}
```

### Booking Routes

```txt
GET    /api/bookings/my
GET    /api/bookings
POST   /api/bookings
PUT    /api/bookings/:id/status
DELETE /api/bookings/:id
```

Customer access:

```txt
GET    /api/bookings/my
POST   /api/bookings
DELETE /api/bookings/:id
```

Admin-only access:

```txt
GET /api/bookings
PUT /api/bookings/:id/status
```

Create booking request:

```json
{
  "service_id": "service_uuid",
  "slot_id": "slot_uuid",
  "notes": "Please call me before appointment."
}
```

Create booking response:

```json
{
  "success": true,
  "message": "Appointment booked successfully"
}
```

Update booking status request:

```json
{
  "status": "confirmed"
}
```

Allowed booking statuses:

```txt
pending
confirmed
cancelled
completed
```

---

## Backend Business Rules

The backend must enforce these rules:

```txt
User must be logged in to book an appointment.
Customer can only view their own bookings.
Customer can only cancel their own bookings.
Admin can view all bookings.
Admin can create, update, and delete services.
Admin can create, update, and delete slots.
Admin can update booking status.
Inactive services should not appear to customers.
Unavailable slots should not appear to customers.
A slot cannot be booked twice.
When a booking is created, the selected slot becomes unavailable.
When a booking is cancelled, the slot can become available again.
```

---

## Supabase Database Tables

The app uses four main tables:

```txt
profiles
services
time_slots
bookings
```

### profiles Table

Stores extra user information.

Supabase Auth stores email/password. This table stores app-specific user data.

```sql
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'customer',
  phone text,
  created_at timestamp with time zone default now()
);
```

Allowed roles:

```txt
customer
admin
```

### services Table

Stores services that customers can book.

```sql
create table services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  duration_minutes int not null,
  price numeric(10, 2) default 0,
  is_active boolean default true,
  created_at timestamp with time zone default now()
);
```

### time_slots Table

Stores available appointment slots.

```sql
create table time_slots (
  id uuid primary key default gen_random_uuid(),
  service_id uuid references services(id) on delete cascade,
  start_time timestamp with time zone not null,
  end_time timestamp with time zone not null,
  is_available boolean default true,
  created_at timestamp with time zone default now()
);
```

### bookings Table

Stores customer bookings.

```sql
create table bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  service_id uuid references services(id) on delete cascade,
  slot_id uuid references time_slots(id) on delete cascade,
  status text not null default 'pending',
  notes text,
  created_at timestamp with time zone default now()
);
```

---

## Full Supabase SQL

Run this in Supabase SQL Editor:

```sql
create extension if not exists "pgcrypto";

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'customer',
  phone text,
  created_at timestamp with time zone default now()
);

create table services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  duration_minutes int not null,
  price numeric(10, 2) default 0,
  is_active boolean default true,
  created_at timestamp with time zone default now()
);

create table time_slots (
  id uuid primary key default gen_random_uuid(),
  service_id uuid references services(id) on delete cascade,
  start_time timestamp with time zone not null,
  end_time timestamp with time zone not null,
  is_available boolean default true,
  created_at timestamp with time zone default now()
);

create table bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  service_id uuid references services(id) on delete cascade,
  slot_id uuid references time_slots(id) on delete cascade,
  status text not null default 'pending',
  notes text,
  created_at timestamp with time zone default now()
);
```

---

## Frontend

The frontend is responsible for user interface, routing, authentication screens, customer booking pages, and admin dashboard pages.

### Frontend Responsibilities

```txt
Register user
Log in user
Store current auth session
Send access token to backend
Display services
Display available slots
Allow customers to book appointments
Show customer bookings
Show admin dashboard
Allow admin to manage services
Allow admin to manage slots
Allow admin to manage bookings
```

### Frontend Setup

Go to frontend folder:

```bash
cd frontend
```

Create React app with Vite:

```bash
npm create vite@latest . -- --template react
```

Install dependencies:

```bash
npm install axios react-router-dom @supabase/supabase-js
npm install -D tailwindcss postcss autoprefixer
```

Initialize Tailwind:

```bash
npx tailwindcss init -p
```

### Frontend package.json Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### Frontend Environment Variables

Create this file:

```txt
frontend/.env
```

```env
VITE_API_URL=http://localhost:5000/api

VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Create example file:

```txt
frontend/.env.example
```

```env
VITE_API_URL=http://localhost:5000/api

VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Important:

```txt
Only use VITE_SUPABASE_ANON_KEY in frontend.
Never use SUPABASE_SERVICE_ROLE_KEY in frontend.
```

---

## Frontend Folder Details

### api/

Contains all frontend API request files.

```txt
api/
├── axios.js
├── auth.api.js
├── service.api.js
├── slot.api.js
└── booking.api.js
```

#### axios.js

Creates the Axios instance.

Purpose:

```txt
Set backend base URL
Attach Authorization token to API requests
Handle API errors globally
```

#### auth.api.js

Handles auth-related backend requests.

Functions:

```txt
createProfile()
getCurrentUser()
```

#### service.api.js

Handles service API requests.

Functions:

```txt
getServices()
getServiceById()
createService()
updateService()
deleteService()
```

#### slot.api.js

Handles slot API requests.

Functions:

```txt
getSlots()
getSlotsByService()
createSlot()
updateSlot()
deleteSlot()
```

#### booking.api.js

Handles booking API requests.

Functions:

```txt
getMyBookings()
getAllBookings()
createBooking()
updateBookingStatus()
cancelBooking()
```

---

## components/

Reusable UI components.

```txt
components/
├── common/
├── layout/
├── services/
├── slots/
└── bookings/
```

### components/common/

Reusable general components.

```txt
Button.jsx
Input.jsx
Modal.jsx
Loader.jsx
```

#### Button.jsx

Reusable button component.

Used for:

```txt
Submit buttons
Cancel buttons
Delete buttons
Navigation actions
```

#### Input.jsx

Reusable input field component.

Used for:

```txt
Login form
Register form
Service form
Slot form
Booking notes
```

#### Modal.jsx

Reusable modal component.

Used for:

```txt
Create service
Edit service
Create slot
Edit slot
Confirm delete
```

#### Loader.jsx

Reusable loading component.

Used when:

```txt
Fetching data
Submitting forms
Checking auth session
```

### components/layout/

Layout components.

```txt
Navbar.jsx
Sidebar.jsx
DashboardLayout.jsx
```

#### Navbar.jsx

Used for public and customer pages.

Contains:

```txt
Logo
Home link
Services link
My Bookings link
Login/Register buttons
Logout button
```

#### Sidebar.jsx

Used for admin pages.

Contains:

```txt
Dashboard
Services
Slots
Bookings
Logout
```

#### DashboardLayout.jsx

Wraps admin pages.

Contains:

```txt
Sidebar
Main dashboard content area
```

### components/services/

Service-specific components.

```txt
ServiceCard.jsx
```

#### ServiceCard.jsx

Displays one service.

Shows:

```txt
Service title
Description
Duration
Price
Book button
```

### components/slots/

Slot-specific components.

```txt
SlotCard.jsx
```

#### SlotCard.jsx

Displays one available slot.

Shows:

```txt
Date
Start time
End time
Availability status
Select button
```

### components/bookings/

Booking-specific components.

```txt
BookingCard.jsx
```

#### BookingCard.jsx

Displays one booking.

Shows:

```txt
Service name
Date
Time
Status badge
Notes
Cancel button
```

---

## context/

Global React context.

```txt
context/
└── AuthContext.jsx
```

### AuthContext.jsx

Stores authentication state.

Responsibilities:

```txt
Store current user
Store current session
Load user profile
Check if user is admin
Provide login/logout state
Expose auth data to the app
```

Auth context should provide:

```txt
user
profile
session
isAuthenticated
isAdmin
loading
logout()
```

---

## hooks/

Custom React hooks.

```txt
hooks/
└── useAuth.js
```

### useAuth.js

Simple hook to access AuthContext.

Usage:

```js
const { user, profile, isAdmin, logout } = useAuth();
```

---

## pages/

Main application pages.

```txt
pages/
├── public/
├── customer/
└── admin/
```

### pages/public/

Public pages.

```txt
Home.jsx
Login.jsx
Register.jsx
```

#### Home.jsx

Landing page.

Shows:

```txt
App name
Short intro
Book appointment call-to-action
Service preview
Login/Register buttons
```

#### Login.jsx

Login page.

Fields:

```txt
Email
Password
```

Actions:

```txt
Login with Supabase Auth
Redirect customer to services page
Redirect admin to admin dashboard
Show error if login fails
```

#### Register.jsx

Register page.

Fields:

```txt
Full name
Email
Phone
Password
Confirm password
```

Actions:

```txt
Create user with Supabase Auth
Create user profile through backend
Redirect user after successful registration
Show validation errors
```

### pages/customer/

Customer pages.

```txt
Services.jsx
BookAppointment.jsx
MyBookings.jsx
```

#### Services.jsx

Shows all active services.

Features:

```txt
Fetch services from backend
Display services as cards
Open booking page for selected service
Show empty state if no services exist
```

#### BookAppointment.jsx

Allows customer to book a slot for a selected service.

Route:

```txt
/book/:serviceId
```

Features:

```txt
Show selected service details
Fetch available slots for that service
Allow user to select one slot
Allow optional notes
Submit booking request to backend
Redirect to My Bookings after success
```

#### MyBookings.jsx

Shows logged-in customer bookings.

Features:

```txt
Fetch customer's own bookings
Show booking service
Show booking date/time
Show booking status
Allow customer to cancel booking
Show empty state if no bookings exist
```

### pages/admin/

Admin pages.

```txt
AdminDashboard.jsx
ManageServices.jsx
ManageSlots.jsx
ManageBookings.jsx
```

#### AdminDashboard.jsx

Admin overview page.

Shows:

```txt
Total services
Total slots
Total bookings
Pending bookings
Confirmed bookings
Cancelled bookings
Completed bookings
```

#### ManageServices.jsx

Admin service management page.

Features:

```txt
View all services
Create new service
Edit service
Delete service
Activate/deactivate service
```

Service form fields:

```txt
Title
Description
Duration minutes
Price
Active status
```

#### ManageSlots.jsx

Admin slot management page.

Features:

```txt
View all slots
Create new slot
Edit slot
Delete slot
Mark slot available/unavailable
Filter slots by service
```

Slot form fields:

```txt
Service
Start time
End time
Availability
```

#### ManageBookings.jsx

Admin booking management page.

Features:

```txt
View all bookings
Filter bookings by status
View customer details
View service details
Confirm booking
Cancel booking
Mark booking completed
```

---

## routes/

Frontend routing files.

```txt
routes/
├── AppRoutes.jsx
├── ProtectedRoute.jsx
└── AdminRoute.jsx
```

### AppRoutes.jsx

Main app routes.

Recommended routes:

```txt
/                     Home
/login                Login
/register             Register
/services             Services
/book/:serviceId      BookAppointment
/my-bookings          MyBookings
/admin                AdminDashboard
/admin/services       ManageServices
/admin/slots          ManageSlots
/admin/bookings       ManageBookings
```

### ProtectedRoute.jsx

Protects logged-in routes.

Used for:

```txt
/services
/book/:serviceId
/my-bookings
```

Logic:

```txt
If user is logged in, allow page.
If user is not logged in, redirect to /login.
```

### AdminRoute.jsx

Protects admin-only routes.

Used for:

```txt
/admin
/admin/services
/admin/slots
/admin/bookings
```

Logic:

```txt
If user is logged in and role is admin, allow page.
If user is logged in but not admin, redirect to /services.
If user is not logged in, redirect to /login.
```

---

## lib/

Frontend library/config files.

```txt
lib/
└── supabase.js
```

### lib/supabase.js

Creates Supabase frontend client.

Purpose:

```txt
Use Supabase Auth in frontend
Sign up users
Log in users
Log out users
Get current session
Listen to auth changes
```

Frontend Supabase client must use:

```txt
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

---

## Frontend UI Requirements

The frontend should be simple, clean, and responsive.

### Layout

```txt
Public/customer pages use Navbar.
Admin pages use Sidebar.
Main content should be centered and readable.
Forms should be simple and clear.
Cards should be used for services, slots, and bookings.
Tables can be used for admin pages.
```

### UI States

Every page should handle:

```txt
Loading state
Error state
Empty state
Success message
Form validation errors
```

### Status Badges

Booking statuses should use badges:

```txt
pending
confirmed
cancelled
completed
```

---

## Authentication Flow

### Register

```txt
User opens /register.
User fills full name, email, phone, and password.
Frontend creates user using Supabase Auth.
Frontend sends profile data to backend.
Backend creates profile in profiles table.
User is redirected to login or customer area.
```

### Login

```txt
User opens /login.
User enters email and password.
Frontend logs in user using Supabase Auth.
Supabase returns session and access token.
Frontend stores session in AuthContext.
Frontend sends token with backend API requests.
Backend verifies token before returning private data.
```

### Logout

```txt
User clicks logout.
Frontend calls Supabase signOut.
AuthContext clears user and session.
User is redirected to login or home page.
```

---

## Booking Flow

```txt
Customer logs in.
Customer opens Services page.
Customer selects a service.
Customer opens booking page.
Frontend fetches available slots for that service.
Customer selects a slot.
Customer submits booking.
Backend verifies slot availability.
Backend creates booking.
Backend marks slot unavailable.
Customer sees booking in My Bookings page.
```

---

## Admin Flow

```txt
Admin logs in.
Admin opens admin dashboard.
Admin creates services.
Admin creates time slots for services.
Customers book available slots.
Admin views all bookings.
Admin updates booking statuses.
```

---

## API Response Format

Use the same response format across backend APIs.

### Success Response

```json
{
  "success": true,
  "message": "Action completed successfully",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error message here"
}
```

---

## Validation Rules

### Register Validation

```txt
Full name is required.
Email is required.
Password is required.
Password must be at least 6 characters.
Phone is optional.
```

### Service Validation

```txt
Title is required.
Duration is required.
Duration must be greater than 0.
Price cannot be negative.
```

### Slot Validation

```txt
Service ID is required.
Start time is required.
End time is required.
End time must be after start time.
Slot cannot be in the past.
```

### Booking Validation

```txt
User must be logged in.
Service ID is required.
Slot ID is required.
Slot must be available.
Slot must belong to the selected service.
User cannot book the same slot twice.
```

---

## Local Run

### Start Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

### Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

## Admin User Setup

Register a normal user from the app.

Then update the user role in Supabase SQL Editor:

```sql
update profiles
set role = 'admin'
where id = 'USER_UUID_HERE';
```

After this, that user can access admin pages.

---

## Security Rules

```txt
Never expose SUPABASE_SERVICE_ROLE_KEY in frontend.
Never commit .env files.
Always verify user token in backend.
Always protect admin routes.
Always validate booking rules in backend.
Do not trust frontend-only validation.
Use Supabase anon key only in frontend.
Use Supabase service role key only in backend.
```

---

## MVP Completion Checklist

```txt
Frontend has login page.
Frontend has register page.
Frontend has services page.
Frontend has booking page.
Frontend has my bookings page.
Frontend has admin dashboard page.
Frontend has manage services page.
Frontend has manage slots page.
Frontend has manage bookings page.

Backend has auth routes.
Backend has service routes.
Backend has slot routes.
Backend has booking routes.
Backend verifies user tokens.
Backend protects admin routes.
Backend prevents double booking.
Backend updates slot availability after booking.

Supabase Auth works.
Profiles table works.
Services table works.
Time slots table works.
Bookings table works.

Customer can register.
Customer can log in.
Customer can view services.
Customer can book a slot.
Customer can view own bookings.
Customer can cancel own booking.

Admin can log in.
Admin can create services.
Admin can create slots.
Admin can view all bookings.
Admin can update booking status.
```
