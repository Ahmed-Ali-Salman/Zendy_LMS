import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
    return (
        <div>
            {/* Navigation */}
            <nav style={{
                backgroundColor: 'var(--white)',
                borderBottom: '1px solid var(--grey-200)',
                padding: 'var(--spacing-md) 0'
            }}>
                <div className="container flex items-center justify-between">
                    <Link to="/" style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--primary-blue)' }}>
                        Zendy LMS
                    </Link>

                    <div className="flex items-center gap-4">
                        <Link to="/courses" className="text-dark">Courses</Link>
                        <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
                        <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Banner */}
            <section style={{
                background: 'linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%)',
                color: 'var(--white)',
                padding: 'var(--spacing-3xl) 0'
            }}>
                <div className="container text-center">
                    <h1 style={{ marginBottom: 'var(--spacing-lg)' }}>
                        Learn Without Limits
                    </h1>
                    <p style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--spacing-xl)', opacity: 0.9 }}>
                        Discover thousands of courses taught by expert instructors
                    </p>
                    <Link to="/courses" className="btn btn-lg" style={{
                        backgroundColor: 'var(--white)',
                        color: 'var(--primary-blue)'
                    }}>
                        Explore Courses
                    </Link>
                </div>
            </section>

            {/* Featured Courses */}
            <section style={{ padding: 'var(--spacing-3xl) 0' }}>
                <div className="container">
                    <h2 className="mb-6">Featured Courses</h2>
                    <div className="grid grid-cols-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="card">
                                <div style={{
                                    backgroundColor: 'var(--grey-200)',
                                    height: 160,
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: 'var(--spacing-md)'
                                }} />
                                <h4>Course Title {i}</h4>
                                <p className="text-grey" style={{ fontSize: 'var(--text-sm)' }}>Instructor Name</p>
                                <div className="flex items-center justify-between" style={{ marginTop: 'var(--spacing-md)' }}>
                                    <span style={{ fontWeight: 700, color: 'var(--primary-blue)' }}>$49.99</span>
                                    <Link to={`/courses/${i}`} className="btn btn-primary btn-sm">View</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section style={{ padding: 'var(--spacing-3xl) 0', backgroundColor: 'var(--grey-50)' }}>
                <div className="container">
                    <h2 className="mb-6">Browse by Category</h2>
                    <div className="grid grid-cols-4">
                        {['Programming', 'Design', 'Business', 'Marketing'].map((cat) => (
                            <Link key={cat} to="/courses" className="card text-center">
                                <div style={{
                                    width: 60,
                                    height: 60,
                                    backgroundColor: 'var(--primary-blue)',
                                    borderRadius: 'var(--radius-full)',
                                    margin: '0 auto var(--spacing-md)'
                                }} />
                                <h5>{cat}</h5>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                backgroundColor: 'var(--grey-900)',
                color: 'var(--grey-300)',
                padding: 'var(--spacing-3xl) 0'
            }}>
                <div className="container text-center">
                    <p>&copy; 2025 Zendy LMS. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
