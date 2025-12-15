from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.db.database import get_db
from app.schemas.order import CartResponse, CartItemResponse, OrderCreate, OrderResponse
from app.models.order import CartItem, Order, OrderItem
from app.models.course import Course
from app.models.enrollment import Enrollment
from app.models.user import User
from app.core.deps import get_current_active_user
import random
import string

router = APIRouter(prefix="/cart", tags=["Shopping Cart"])


@router.get("/", response_model=CartResponse)
def get_cart(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get current user's shopping cart."""
    cart_items = db.query(CartItem).filter(CartItem.user_id == current_user.id).all()
    
    items_response = []
    total = 0.0
    
    for item in cart_items:
        course = db.query(Course).filter(Course.id == item.course_id).first()
        if course:
            price = course.discount_price if course.discount_price else course.price
            items_response.append(CartItemResponse(
                id=item.id,
                course_id=course.id,
                course_title=course.title,
                course_price=price,
                course_thumbnail=course.thumbnail_url,
                created_at=item.created_at
            ))
            total += price
    
    return CartResponse(items=items_response, total=total)


@router.post("/add/{course_id}")
def add_to_cart(
    course_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Add a course to cart."""
    # Check if course exists
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Check if already in cart
    existing_item = db.query(CartItem).filter(
        CartItem.user_id == current_user.id,
        CartItem.course_id == course_id
    ).first()
    
    if existing_item:
        raise HTTPException(status_code=400, detail="Course already in cart")
    
    # Check if already enrolled
    enrollment = db.query(Enrollment).filter(
        Enrollment.user_id == current_user.id,
        Enrollment.course_id == course_id
    ).first()
    
    if enrollment:
        raise HTTPException(status_code=400, detail="Already enrolled in this course")
    
    # Add to cart
    cart_item = CartItem(
        user_id=current_user.id,
        course_id=course_id
    )
    
    db.add(cart_item)
    db.commit()
    
    return {"message": "Course added to cart", "cart_item_id": cart_item.id}


@router.delete("/{cart_item_id}")
def remove_from_cart(
    cart_item_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Remove an item from cart."""
    cart_item = db.query(CartItem).filter(
        CartItem.id == cart_item_id,
        CartItem.user_id == current_user.id
    ).first()
    
    if not cart_item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    
    db.delete(cart_item)
    db.commit()
    
    return {"message": "Item removed from cart"}


@router.post("/checkout", response_model=OrderResponse)
def checkout(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Checkout and create an order from cart items."""
    # Get cart items
    cart_items = db.query(CartItem).filter(CartItem.user_id == current_user.id).all()
    
    if not cart_items:
        raise HTTPException(status_code=400, detail="Cart is empty")
    
    # Calculate total
    total_amount = 0.0
    order_items_data = []
    
    for cart_item in cart_items:
        course = db.query(Course).filter(Course.id == cart_item.course_id).first()
        if course:
            price = course.discount_price if course.discount_price else course.price
            total_amount += price
            order_items_data.append({
                "course_id": course.id,
                "price": price
            })
    
    # Generate order number
    order_number = "ORD-" + "".join(random.choices(string.ascii_uppercase + string.digits, k=10))
    
    # Create order
    order = Order(
        user_id=current_user.id,
        order_number=order_number,
        total_amount=total_amount,
        status="pending"
    )
    
    db.add(order)
    db.commit()
    db.refresh(order)
    
    # Create order items
    for item_data in order_items_data:
        order_item = OrderItem(
            order_id=order.id,
            course_id=item_data["course_id"],
            price=item_data["price"]
        )
        db.add(order_item)
    
    # Clear cart
    for cart_item in cart_items:
        db.delete(cart_item)
    
    db.commit()
    db.refresh(order)
    
    return order
