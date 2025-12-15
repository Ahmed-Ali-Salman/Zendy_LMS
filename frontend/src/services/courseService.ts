import api from './api';
import { Course, CourseDetail, Category } from '../types';

export const courseService = {
    async getCourses(params?: {
        skip?: number;
        limit?: number;
        category_id?: number;
        search?: string;
        difficulty?: string;
    }): Promise<Course[]> {
        const response = await api.get<Course[]>('/api/v1/courses/', { params });
        return response.data;
    },

    async getCourseById(id: number): Promise<CourseDetail> {
        const response = await api.get<CourseDetail>(`/api/v1/courses/${id}`);
        return response.data;
    },

    async enrollInCourse(courseId: number): Promise<{ message: string; enrollment_id: number }> {
        const response = await api.post(`/api/v1/courses/${courseId}/enroll`);
        return response.data;
    },

    async getCategories(): Promise<Category[]> {
        const response = await api.get<Category[]>('/api/v1/courses/categories/');
        return response.data;
    },

    async getCourseReviews(courseId: number): Promise<any[]> {
        const response = await api.get(`/api/v1/courses/${courseId}/reviews`);
        return response.data;
    },

    async createReview(courseId: number, data: { rating: number; comment?: string }): Promise<any> {
        const response = await api.post(`/api/v1/courses/${courseId}/reviews`, data);
        return response.data;
    },
};
