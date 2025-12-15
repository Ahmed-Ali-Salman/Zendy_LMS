import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { courseService } from '../../services/courseService';
import { Course, Category } from '../../types';

export default function CoursesPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCourses();
        loadCategories();
    }, [selectedCategory, search]);

    const loadCourses = async () => {
        try {
            const data = await courseService.getCourses({
                category_id: selectedCategory || undefined,
                search: search || undefined,
            });
            setCourses(data);
        } catch (error) {
            console.error('Failed to load courses:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadCategories = async () => {
        try {
            const data = await courseService.getCategories();
            setCategories(data);
        } catch (error) {
            console.error('Failed to load categories:', error);
        }
    };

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

            <div className="container" style={{ paddingTop: 'var(--spacing-2xl)', paddingBottom: 'var(--spacing-2xl)' }}>
                {/* Search and Filters */}
                <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                    <input
                        type="text"
                        className="input"
                        placeholder="Search courses..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{ marginBottom: 'var(--spacing-lg)' }}
                    />

                    <div className="flex gap-2">
                        <button
                            className={selectedCategory === null ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                            onClick={() => setSelectedCategory(null)}
                        >
                            All
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                className={selectedCategory === cat.id ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                                onClick={() => setSelectedCategory(cat.id)}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Courses Grid */}
                {loading ? (
                    <div>Loading courses...</div>
                ) : courses.length === 0 ? (
                    <div className="text-center p-6">No courses found</div>
                ) : (
                    <div className="grid grid-cols-4">
                        {courses.map((course) => (
                            <div key={course.id} className="card">
                                <div style={{
                                    backgroundColor: 'var(--grey-200)',
                                    height: 160,
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: 'var(--spacing-md)',
                                    backgroundImage: course.thumbnail_url ? `url(${course.thumbnail_url})` : undefined,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }} />
                                <h4>{course.title}</h4>
                                <p className="text-grey" style={{ fontSize: 'var(--text-sm)', marginTop: 'var(--spacing-sm)' }}>
                                    {course.short_description || 'No description available'}
                                </p>
                                <div className="flex items-center justify-between" style={{ marginTop: 'var(--spacing-md)' }}>
                                    <span style={{ fontWeight: 700, color: 'var(--primary-blue)' }}>
                                        ${course.discount_price || course.price}
                                    </span>
                                    <Link to={`/courses/${course.id}`} className="btn btn-primary btn-sm">View Details</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
