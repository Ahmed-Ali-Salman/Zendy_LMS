# Import all models here for Alembic to detect them
from app.models.user import User, UserRole
from app.models.course import Category, Course, Lesson, CourseReview, DifficultyLevel
from app.models.order import CartItem, Order, OrderItem, Payment, OrderStatus, PaymentStatus
from app.models.enrollment import Enrollment, LessonProgress
from app.models.message import Message, Notification
from app.db.database import Base

__all__ = [
    "Base",
    "User",
    "UserRole",
    "Category",
    "Course",
    "Lesson",
    "CourseReview",
    "DifficultyLevel",
    "CartItem",
    "Order",
    "OrderItem",
    "Payment",
    "OrderStatus",
    "PaymentStatus",
    "Enrollment",
    "LessonProgress",
    "Message",
    "Notification",
]
