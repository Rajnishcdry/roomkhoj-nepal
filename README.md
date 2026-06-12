# RoomKhoj Nepal

RoomKhoj Nepal is a MERN stack room and flat rental platform focused on Kathmandu/Nepal. It allows tenants to search verified listings, landlords to manage room listings, and admins to review listings and manage platform users.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Authentication: JWT, bcryptjs
- Roles: Tenant, Landlord, Admin

## Main Features

### Tenant
- Register and login as tenant
- Browse approved rooms and flats
- Search/filter by keyword, area, room type, rent, facility, preferred tenant, and sorting
- View room details
- Save/unsave rooms
- Send inquiry to landlord
- Request room visit
- View saved rooms, inquiries, and visit request status
- Update profile and change password

### Landlord
- Register and login as landlord
- Add room/flat listing
- Edit own listing
- Delete own listing
- View listing status: pending, approved, rejected, rented
- View tenant inquiries
- Mark inquiries as contacted/closed
- View visit requests
- Approve/reject/complete visit requests
- Update profile and change password

### Admin
- Login as admin
- View room statistics
- View all room listings
- Approve/reject/mark rented listings
- View user statistics
- View all users
- Verify/unverify users
- Block/unblock suspicious users

## Backend Setup

```bash
cd backend
npm install
npm run create-admin
npm run seed-rooms
npm run dev
```

Create a `.env` file inside `backend`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/roomkhoj_nepal
JWT_SECRET=roomkhoj_super_secret_key_change_later
NODE_ENV=development
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

Backend runs on:

```text
http://localhost:5000
```

## Demo Accounts

Admin:

```text
Email: admin@roomkhoj.com
Password: admin123
```

Demo landlord from seed script:

```text
Email: demo.landlord@roomkhoj.com
Password: 123456
```

You can register a tenant from the frontend or Postman.

## Important API Routes

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`
- GET `/api/auth/saved-rooms`
- POST `/api/auth/saved-rooms/:roomId`
- DELETE `/api/auth/saved-rooms/:roomId`

### Rooms
- GET `/api/rooms`
- GET `/api/rooms/:id`
- POST `/api/rooms`
- GET `/api/rooms/my-rooms`
- PUT `/api/rooms/my-rooms/:id`
- DELETE `/api/rooms/my-rooms/:id`
- GET `/api/rooms/admin/all`
- GET `/api/rooms/admin/stats`
- PATCH `/api/rooms/admin/:id/status`

### Inquiries
- POST `/api/inquiries`
- GET `/api/inquiries/my-inquiries`
- GET `/api/inquiries/landlord`
- PATCH `/api/inquiries/:id/status`

### Visit Requests
- POST `/api/visit-requests`
- GET `/api/visit-requests/my-requests`
- GET `/api/visit-requests/landlord`
- PATCH `/api/visit-requests/:id/status`

### Users/Profile
- PUT `/api/users/profile`
- PUT `/api/users/change-password`
- GET `/api/users/admin/all`
- GET `/api/users/admin/stats`
- PATCH `/api/users/admin/:id/verify`
- PATCH `/api/users/admin/:id/block`

## Notes

- Room images currently use comma-separated image URLs. This avoids extra Cloudinary configuration and keeps the project easy to run locally.
- When a landlord edits an approved listing, its status becomes pending again so the admin can review the updated listing.
- Admin users cannot be blocked.
