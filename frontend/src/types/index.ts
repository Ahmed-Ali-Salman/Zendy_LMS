export interface User {
    id: number;
    email: string;
    full_name?: string;
    role: 'student' | 'instructor' | 'admin';
    is_active: boolean;
    avatar_url?: string;
    bio?: string;
    created_at: string;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    description?: string;
    icon_url?: string;
    created_at: string;
}

export interface Lesson {
    id: number;
    title: string;
    description?: string;
    video_url?: string;
    duration_minutes?: number;
    order_index: number;
    is_free_preview: boolean;
    content?: string;
    course_id: number;
    created_at: string;
}

export interface Course {
    id: number;
    title: string;
    slug: string;
    description?: string;
    short_description?: string;
    thumbnail_url?: string;
    preview_video_url?: string;
    price: number;
    discount_price?: number;
    difficulty_level: 'beginner' | 'intermediate' | 'advanced';
    duration_hours?: number;
    instructor_id: number;
    category_id?: number;
    is_published: boolean;
    created_at: string;
}

export interface CourseDetail extends Course {
    lessons: Lesson[];
    instructor?: {
        id: number;
        full_name?: string;
        avatar_url?: string;
        bio?: string;
    };
    category?: Category;
    average_rating?: number;
    total_reviews: number;
    total_enrollments: number;
}

export interface CartItem {
    id: number;
    course_id: number;
    course_title: string;
    course_price: number;
    course_thumbnail?: string;
    created_at: string;
}

export interface Cart {
    items: CartItem[];
    total: number;
}

export interface Order {
    id: number;
    order_number: string;
    total_amount: number;
    status: 'pending' | 'completed' | 'cancelled' | 'refunded';
    created_at: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    email: string;
    password: string;
    full_name?: string;
}

export interface AuthToken {
    access_token: string;
    token_type: string;
}
