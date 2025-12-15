import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { courseService } from '../../services/courseService';
import { cartService } from '../../services/cartService';
import { CourseDetail } from '../../types';

export default function CoursePage() {
    const { id } = useParams<{ id: string }>();
    const [course, setCourse] = useState<CourseDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [addingToCart, setAddingToCart] = useState(false);

    useEffect(() => {
        if (id) {
            loadCourse(parseInt(id));
        }
    }, [id]);

    const loadCourse = async (courseId: number) => {
        try {
            const data = await courseService.getCourseById(courseId);
            setCourse(data);
        } catch (error) {
            console.error('Failed to load course:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = async () => {
        if (!course) return;

        setAddingToCart(true);
        try {
            await cartService.addToCart(course.id);
            alert('Course added to cart!');
        } catch (error: any) {
            alert(error.response?.data?.detail || 'Failed to add to cart');
        } finally {
            setAddingToCart(false);
        }
    };

    if (loading) {
        return <div className="container" style={{ padding: 'var(--spacing-3xl) 0' }}>Loading...</div>;
    }

    if (!course) {
        return <div className="container" style={{ padding: 'var(--spacing-3xl) 0' }}>Course not found</div>;
    }

    return (
        <div>
            {/* Navigation */}
            <nav style={{ backgroundColor: 'var(--white)', borderBottom: '1px solid var(--grey-200)', padding: 'var(--spacing-md) 0' }}>
                <div className="container flex items-center justify-between">
                    <Link to="/" style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--primary-blue)' }}>
                        Zendy LMS
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link to="/courses">Courses</Link>
                        <Link to="/cart" className="btn btn-outline btn-sm">Cart</Link>
                    </div>
                </div>
            </nav>

            {/* Course Header */}
            <div style={{ backgroundColor: 'var(--grey-900)', color: 'var(--white)', padding: 'var(--spacing-3xl) 0' }}>
                <div className="container">
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h1 style={{ marginBottom: 'var(--spacing-lg)' }}>{course.title}</h1>
                            <p style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--spacing-md)' }}>
                                {course.short_description}
                            </p>
                            {course.instructor && (
                                <p style={{ opacity: 0.8 }}>By {course.instructor.full_name}</p>
                            )}
                            <div className="flex items-center gap-4 mt-4">
                                {course.average_rating && (
                                    <span>⭐ {course.average_rating.toFixed(1)}</span>
                                )}
                                <span>{course.total_enrollments} students</span>
                            </div>
                        </div>

                        {/* Course Card */}
                        <div className="card">
                            <div style={{
                                backgroundColor: 'var(--grey-300)',
                                height: 200,
                                borderRadius: 'var(--radius-md)',
                                marginBottom: 'var(--spacing-lg)',
                                backgroundImage: course.thumbnail_url ? `url(${course.thumbnail_url})` : undefined,
                                backgroundSize: 'cover'
                            }} />
                            <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 700, marginBottom: 'var(--spacing-lg)' }}>
                                ${course.discount_price || course.price}
                            </div>
                            <button
                                className="btn btn-primary"
                                style={{ width: '100%', marginBottom: 'var(--spacing-md)' }}
                                onClick={handleAddToCart}
                                disabled={addingToCart}
                            >
                                {addingToCart ? 'Adding...' : 'Add to Cart'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Course Content */}
            <div className="container" style={{ padding: 'var(--spacing-3xl) 0' }}>
                <div className="grid grid-cols-3 gap-8">
                    <div style={{ gridColumn: 'span 2' }}>
                        <h2 className="mb-4">About this course</h2>
                        <p style={{ lineHeight: 1.8 }}>{course.description}</p>

                        {course.lessons && course.lessons.length > 0 && (
                            <>
                                <h3 className="mt-8 mb-4">Course Content</h3>
                                <div>
                                    {course.lessons.map((lesson, index) => (
                                        <div key={lesson.id} className="card" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <strong>{index + 1}. {lesson.title}</strong>
                                                    {lesson.duration_minutes && (
                                                        <span className="text-grey" style={{ marginLeft: 'var(--spacing-md)' }}>
                                                            {lesson.duration_minutes} min
                                                        </span>
                                                    )}
                                                </div>
                                                {lesson.is_free_preview && (
                                                    <span className="text-primary">Preview</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    <div>
                        <div className="card">
                            <h4 className="mb-3">This course includes:</h4>
                            <ul style={{ listStyle: 'none' }}>
                                <li className="mb-2">✓ {course.lessons?.length || 0} lessons</li>
                                <li className="mb-2">✓ {course.duration_hours || 0} hours of content</li>
                                <li className="mb-2">✓ Full lifetime access</li>
                                <li className="mb-2">✓ Certificate of completion</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
