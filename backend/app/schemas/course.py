from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class CategoryBase(BaseModel):
    name: str
    slug: str
    description: Optional[str] = None
    icon_url: Optional[str] = None


class CategoryCreate(CategoryBase):
    pass


class CategoryResponse(CategoryBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class LessonBase(BaseModel):
    title: str
    description: Optional[str] = None
    video_url: Optional[str] = None
    duration_minutes: Optional[int] = None
    order_index: int = 0
    is_free_preview: bool = False
    content: Optional[str] = None


class LessonCreate(LessonBase):
    course_id: int


class LessonResponse(LessonBase):
    id: int
    course_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class CourseBase(BaseModel):
    title: str
    slug: str
    description: Optional[str] = None
    short_description: Optional[str] = None
    thumbnail_url: Optional[str] = None
    preview_video_url: Optional[str] = None
    price: float = 0.0
    discount_price: Optional[float] = None
    difficulty_level: str = "beginner"
    duration_hours: Optional[float] = None
    category_id: Optional[int] = None


class CourseCreate(CourseBase):
    pass


class CourseUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    short_description: Optional[str] = None
    thumbnail_url: Optional[str] = None
    price: Optional[float] = None
    discount_price: Optional[float] = None
    difficulty_level: Optional[str] = None
    is_published: Optional[bool] = None


class CourseResponse(CourseBase):
    id: int
    instructor_id: int
    is_published: bool
    created_at: datetime
    
    class Config:
        from_attributes = True


class CourseDetailResponse(CourseResponse):
    lessons: List[LessonResponse] = []
    instructor: Optional[dict] = None  # Basic instructor info
    category: Optional[CategoryResponse] = None
    average_rating: Optional[float] = None
    total_reviews: int = 0
    total_enrollments: int = 0


class CourseReviewBase(BaseModel):
    rating: int  # 1-5
    comment: Optional[str] = None


class CourseReviewCreate(CourseReviewBase):
    course_id: int


class CourseReviewResponse(CourseReviewBase):
    id: int
    course_id: int
    user_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True
