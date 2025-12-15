# Zendy LMS - Learning Management System

A full-stack Learning Management System with e-commerce functionality built with React/TypeScript frontend and FastAPI/PostgreSQL backend.

## Project Structure

```
Zendy_LMS/
├── backend/          # FastAPI backend
├── frontend/         # React TypeScript frontend
└── figma_design/     # Design reference files
```

## Features

### Student Portal
- Course browsing and search
- Shopping cart and checkout
- Course enrollment
- Lesson viewing with progress tracking
- User profiles
- Course reviews and ratings

### Admin Panel
- Dashboard with analytics
- Course management (CRUD operations)
- User management
- Revenue tracking
- Communication system

## Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v7
- **HTTP Client**: Axios
- **Styling**: Vanilla CSS with design system

### Backend
- **Framework**: FastAPI
- **Database**: PostgreSQL (via Supabase)
- **ORM**: SQLAlchemy
- **Authentication**: JWT tokens
- **Password Hashing**: Bcrypt
- **Migrations**: Alembic

## Getting Started

### Prerequisites
- Node.js 18+ (for frontend)
- Python 3.8+ (for backend)
- PostgreSQL database (or Supabase account)

### Backend Setup

1. Create virtual environment:
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Create `.env` file:
```bash
cp .env.example .env
# Edit .env with your database credentials and secrets
```

4. Run database migrations:
```bash
alembic upgrade head
```

5. Start the server:
```bash
uvicorn app.main:app --reload --port 8000
```

API Documentation will be available at:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Create `.env` file (optional):
```bash
VITE_API_URL=http://localhost:8000
```

3. Start development server:
```bash
npm run dev
```

Frontend will be available at: http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login and get JWT token
- `GET /api/v1/auth/me` - Get current user info

### Courses
- `GET /api/v1/courses/` - List all courses (with filters)
- `GET /api/v1/courses/{id}` - Get course details
- `POST /api/v1/courses/{id}/enroll` - Enroll in course
- `GET /api/v1/courses/{id}/reviews` - Get course reviews
- `POST /api/v1/courses/{id}/reviews` - Add review
- `GET /api/v1/courses/categories/` - Get all categories

### Shopping Cart
- `GET /api/v1/cart/` - Get user's cart
- `POST /api/v1/cart/add/{course_id}` - Add course to cart
- `DELETE /api/v1/cart/{item_id}` - Remove from cart
- `POST /api/v1/cart/checkout` - Checkout and create order

### Admin
- `GET /api/v1/admin/dashboard` - Get dashboard stats
- `GET /api/v1/admin/courses` - Get all courses (including unpublished)
- `POST /api/v1/admin/courses` - Create new course
- `PUT /api/v1/admin/courses/{id}` - Update course
- `DELETE /api/v1/admin/courses/{id}` - Delete course
- `POST /api/v1/admin/courses/{id}/lessons` - Create lesson
- `GET /api/v1/admin/users` - Get all users
- `GET /api/v1/admin/revenue` - Get revenue statistics

## Database Schema

### Core Tables
- `users` - User accounts (students, instructors, admins)
- `categories` - Course categories
- `courses` - Course information
- `lessons` - Individual lessons within courses
- `course_reviews` - Student reviews and ratings

### E-commerce
- `cart_items` - Shopping cart entries
- `orders` - Order records
- `order_items` - Items within orders
- `payments` - Payment transactions

### Learning & Progress
- `enrollments` - Student course enrollments
- `lesson_progress` - Lesson completion tracking

### Communication
- `messages` - Student-instructor messaging
- `notifications` - System notifications

## Design System

The frontend uses a comprehensive design system based on the Figma design:

- **Primary Color**: #1E90FF (Blue)
- **Typography**: Inter (body), Outfit (headings)
- **Components**: Reusable button, card, input, and layout components
- **Responsive**: Mobile-first design with breakpoints at 480px, 768px, 1024px

## Current Status

### ✅ Completed
- Backend API with all core endpoints
- Database models and migrations setup
- JWT authentication system
- Frontend project structure
- API service layer
- Design system (CSS)
- Authentication context

### 🚧 In Progress / TODO
- Complete frontend pages implementation based on Figma:
  - HomePage with banners
  - Course listing and filtering
  - Course details page
  - Shopping cart UI
  - Checkout flow
  - User profile
  - Admin dashboard
  - Course management UI
- Add payment gateway integration (Stripe/PayPal)
- Implement video player for lessons
- Add file upload for course materials
- Create comprehensive tests
- Deploy to production

## Next Steps

1. **Frontend Pages**: Complete the React components for all pages shown in Figma design
2. **Admin Panel**: Build the admin UI for course and user management
3. **Payment Integration**: Add Stripe or PayPal for payment processing
4. **Video Hosting**: Integrate with Vimeo/YouTube or AWS S3 for video storage
5. **Testing**: Add unit and integration tests
6. **Deployment**: Deploy backend to a cloud provider and frontend to Vercel/Netlify

## Contributing

This is a custom LMS project. For any questions or issues, please contact the development team.

## License

Proprietary - All rights reserved
