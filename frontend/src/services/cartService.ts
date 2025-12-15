import api from './api';
import { Cart, Order } from '../types';

export const cartService = {
    async getCart(): Promise<Cart> {
        const response = await api.get<Cart>('/api/v1/cart/');
        return response.data;
    },

    async addToCart(courseId: number): Promise<{ message: string; cart_item_id: number }> {
        const response = await api.post(`/api/v1/cart/add/${courseId}`);
        return response.data;
    },

    async removeFromCart(cartItemId: number): Promise<{ message: string }> {
        const response = await api.delete(`/api/v1/cart/${cartItemId}`);
        return response.data;
    },

    async checkout(): Promise<Order> {
        const response = await api.post<Order>('/api/v1/cart/checkout');
        return response.data;
    },
};
