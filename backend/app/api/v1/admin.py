from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from app.db.database import get_db
from app.schemas.course import CourseCreate, CourseUpdate, CourseResponse, LessonCreate, LessonResponse
from app.schemas.user import UserResponse
from app.models.course import Course, Lesson
from app.models.order import Order
from app.models.enrollment import Enrollment
from app.models.user import User
from app.core.deps import get_current_admin_user

router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/dashboard")
def get_admin_dashboard(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Get admin dashboard statistics."""
    total_students = db.query(User).filter(User.role == "student").count()
    total_instructors = db.query(User).filter(User.role == "instructor").count()
    total_courses = db.query(Course).count()
    published_courses = db.query(Course).filter(Course.is_published == True).count()
    total_enrollments = db.query(Enrollment).count()
    
    # Revenue calculation
    total_revenue = db.query(func.sum(Order.total_amount)).filter(
        Order.status == "completed"
    ).scalar() or 0.0
    
    pending_orders = db.query(Order).filter(Order.status == "pending").count()
    completed_orders = db.query(Order).filter(Order.status == "completed").count()
    
    return {
        "users": {
            "total_students": total_students,
            "total_instructors": total_instructors
        },
        "courses": {
            "total": total_courses,
            "published": published_courses
        },
        "enrollments": total_enrollments,
        "revenue": {
            "total": total_revenue,
            "pending_orders": pending_orders,
            "completed_orders": completed_orders
        }
    }


@router.get("/courses", response_model=List[CourseResponse])
def get_all_courses_admin(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Get all courses (including unpublished) for admin."""
    courses = db.query(Course).all()
    return courses


@router.post("/courses", response_model=CourseResponse)
def create_course(
    course_data: CourseCreate,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Create a new course."""
    # For now, set the admin as the instructor
    # In production, you'd allow specifying an instructor
    new_course = Course(
        **course_data.model_dump(),
        instructor_id=current_admin.id,
        is_published=False
    )
    
    db.add(new_course)
    db.commit()
    db.refresh(new_course)
    
    return new_course


@router.put("/courses/{course_id}", response_model=CourseResponse)
def update_course(
    course_id: int,
    course_data: CourseUpdate,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Update a course."""
    course = db.query(Course).filter(Course.id == course_id).first()
    
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Update fields
    update_data = course_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(course, field, value)
    
    db.commit()
    db.refresh(course)
    
    return course


@router.delete("/courses/{course_id}")
def delete_course(
    course_id: int,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Delete a course."""
    course = db.query(Course).filter(Course.id == course_id).first()
    
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    db.delete(course)
    db.commit()
    
    return {"message": "Course deleted successfully"}


@router.post("/courses/{course_id}/lessons", response_model=LessonResponse)
def create_lesson(
    course_id: int,
    lesson_data: LessonCreate,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Create a new lesson for a course."""
    # Verify course exists
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    new_lesson = Lesson(**lesson_data.model_dump(), course_id=course_id)
    
    db.add(new_lesson)
    db.commit()
    db.refresh(new_lesson)
    
    return new_lesson


@router.get("/users", response_model=List[UserResponse])
def get_all_users(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Get all users."""
    users = db.query(User).all()
    return users


@router.get("/revenue")
def get_revenue_stats(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Get detailed revenue statistics."""
    # Total revenue
    total_revenue = db.query(func.sum(Order.total_amount)).filter(
        Order.status == "completed"
    ).scalar() or 0.0
    
    # Revenue by status
    pending_revenue = db.query(func.sum(Order.total_amount)).filter(
        Order.status == "pending"
    ).scalar() or 0.0
    
    # Recent orders
    recent_orders = db.query(Order).order_by(Order.created_at.desc()).limit(10).all()
    
    return {
        "total_revenue": total_revenue,
        "pending_revenue": pending_revenue,
        "recent_orders": [
            {
                "id": order.id,
                "order_number": order.order_number,
                "amount": order.total_amount,
                "status": order.status,
                "created_at": order.created_at
            }
            for order in recent_orders
        ]
    }
