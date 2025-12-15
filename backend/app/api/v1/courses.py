from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from app.db.database import get_db
from app.schemas.course import (
    CourseResponse, CourseDetailResponse, CourseReviewCreate, CourseReviewResponse,
    CategoryResponse
)
from app.models.course import Course, Category, Lesson, CourseReview
from app.models.enrollment import Enrollment
from app.models.user import User
from app.core.deps import get_current_active_user

router = APIRouter(prefix="/courses", tags=["Courses"])


@router.get("/", response_model=List[CourseResponse])
def get_courses(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    category_id: Optional[int] = None,
    search: Optional[str] = None,
    difficulty: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Get list of courses with pagination and filters."""
    query = db.query(Course).filter(Course.is_published == True)
    
    if category_id:
        query = query.filter(Course.category_id == category_id)
    
    if search:
        query = query.filter(Course.title.ilike(f"%{search}%"))
    
    if difficulty:
        query = query.filter(Course.difficulty_level == difficulty)
    
    courses = query.offset(skip).limit(limit).all()
    return courses


@router.get("/{course_id}", response_model=CourseDetailResponse)
def get_course(course_id: int, db: Session = Depends(get_db)):
    """Get detailed course information."""
    course = db.query(Course).filter(Course.id == course_id).first()
    
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Calculate average rating
    avg_rating = db.query(func.avg(CourseReview.rating)).filter(
        CourseReview.course_id == course_id
    ).scalar()
    
    # Count reviews and enrollments
    total_reviews = db.query(CourseReview).filter(CourseReview.course_id == course_id).count()
    total_enrollments = db.query(Enrollment).filter(Enrollment.course_id == course_id).count()
    
    # Get instructor info
    instructor_info = None
    if course.instructor:
        instructor_info = {
            "id": course.instructor.id,
            "full_name": course.instructor.full_name,
            "avatar_url": course.instructor.avatar_url,
            "bio": course.instructor.bio
        }
    
    response_data = CourseDetailResponse(
        **course.__dict__,
        lessons=course.lessons,
        instructor=instructor_info,
        category=course.category,
        average_rating=float(avg_rating) if avg_rating else None,
        total_reviews=total_reviews,
        total_enrollments=total_enrollments
    )
    
    return response_data


@router.post("/{course_id}/enroll")
def enroll_in_course(
    course_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Enroll current user in a course."""
    # Check if course exists
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Check if already enrolled
    existing_enrollment = db.query(Enrollment).filter(
        Enrollment.user_id == current_user.id,
        Enrollment.course_id == course_id
    ).first()
    
    if existing_enrollment:
        raise HTTPException(status_code=400, detail="Already enrolled in this course")
    
    # Create enrollment
    enrollment = Enrollment(
        user_id=current_user.id,
        course_id=course_id
    )
    
    db.add(enrollment)
    db.commit()
    
    return {"message": "Successfully enrolled in course", "enrollment_id": enrollment.id}


@router.get("/{course_id}/reviews", response_model=List[CourseReviewResponse])
def get_course_reviews(course_id: int, db: Session = Depends(get_db)):
    """Get reviews for a course."""
    reviews = db.query(CourseReview).filter(CourseReview.course_id == course_id).all()
    return reviews


@router.post("/{course_id}/reviews", response_model=CourseReviewResponse)
def create_course_review(
    course_id: int,
    review_data: CourseReviewCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create a review for a course."""
    # Check if user is enrolled
    enrollment = db.query(Enrollment).filter(
        Enrollment.user_id == current_user.id,
        Enrollment.course_id == course_id
    ).first()
    
    if not enrollment:
        raise HTTPException(status_code=400, detail="Must be enrolled to review")
    
    # Check if already reviewed
    existing_review = db.query(CourseReview).filter(
        CourseReview.user_id == current_user.id,
        CourseReview.course_id == course_id
    ).first()
    
    if existing_review:
        raise HTTPException(status_code=400, detail="Already reviewed this course")
    
    # Create review
    review = CourseReview(
        course_id=course_id,
        user_id=current_user.id,
        rating=review_data.rating,
        comment=review_data.comment
    )
    
    db.add(review)
    db.commit()
    db.refresh(review)
    
    return review


@router.get("/categories/", response_model=List[CategoryResponse], tags=["Categories"])
def get_categories(db: Session = Depends(get_db)):
    """Get all course categories."""
    categories = db.query(Category).all()
    return categories
