import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cartService } from '../../services/cartService';
import { Cart } from '../../types';

export default function CartPage() {
    const [cart, setCart] = useState<Cart | null>(null);
    const [loading, setLoading] = useState(true);
    const [checkingOut, setCheckingOut] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        loadCart();
    }, []);

    const loadCart = async () => {
        try {
            const data = await cartService.getCart();
            setCart(data);
        } catch (error) {
            console.error('Failed to load cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = async (itemId: number) => {
        try {
            await cartService.removeFromCart(itemId);
            await loadCart(); // Reload cart
        } catch (error) {
            console.error('Failed to remove item:', error);
        }
    };

    const handleCheckout = async () => {
        setCheckingOut(true);
        try {
            const order = await cartService.checkout();
            alert(`Order created! Order number: ${order.order_number}`);
            navigate('/');
        } catch (error: any) {
            alert(error.response?.data?.detail || 'Checkout failed');
        } finally {
            setCheckingOut(false);
        }
    };

    if (loading) {
        return <div className="container" style={{ padding: 'var(--spacing-3xl) 0' }}>Loading cart...</div>;
    }

    return (
        <div>
            {/* Navigation */}
            <nav style={{ backgroundColor: 'var(--white)', borderBottom: '1px solid var(--grey-200)', padding: 'var(--spacing-md) 0' }}>
                <div className="container flex items-center justify-between">
                    <Link to="/" style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--primary-blue)' }}>
                        Zendy LMS
                    </Link>
                    <Link to="/courses">Continue Shopping</Link>
                </div>
            </nav>

            <div className="container" style={{ padding: 'var(--spacing-3xl) 0' }}>
                <h1 className="mb-6">Shopping Cart</h1>

                {!cart || cart.items.length === 0 ? (
                    <div className="text-center card" style={{ padding: 'var(--spacing-3xl)' }}>
                        <h3 className="mb-4">Your cart is empty</h3>
                        <Link to="/courses" className="btn btn-primary">Browse Courses</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-8">
                        <div style={{ gridColumn: 'span 2' }}>
                            {cart.items.map((item) => (
                                <div key={item.id} className="card flex items-center gap-4" style={{ marginBottom: 'var(--spacing-md)' }}>
                                    <div style={{
                                        width: 120,
                                        height: 80,
                                        backgroundColor: 'var(--grey-200)',
                                        borderRadius: 'var(--radius-md)',
                                        backgroundImage: item.course_thumbnail ? `url(${item.course_thumbnail})` : undefined,
                                        backgroundSize: 'cover'
                                    }} />

                                    <div style={{ flex: 1 }}>
                                        <h4>{item.course_title}</h4>
                                        <p style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--primary-blue)', marginTop: 'var(--spacing-sm)' }}>
                                            ${item.course_price}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => handleRemove(item.id)}
                                        className="btn btn-secondary btn-sm"
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div>
                            <div className="card">
                                <h3 className="mb-4">Order Summary</h3>
                                <div className="flex justify-between mb-3">
                                    <span>Subtotal:</span>
                                    <span>${cart.total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between mb-6" style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>
                                    <span>Total:</span>
                                    <span>${cart.total.toFixed(2)}</span>
                                </div>
                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%' }}
                                    onClick={handleCheckout}
                                    disabled={checkingOut}
                                >
                                    {checkingOut ? 'Processing...' : 'Checkout'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
