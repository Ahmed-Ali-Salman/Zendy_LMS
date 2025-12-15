from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime


class CartItemResponse(BaseModel):
    id: int
    course_id: int
    course_title: str
    course_price: float
    course_thumbnail: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True


class CartResponse(BaseModel):
    items: List[CartItemResponse]
    total: float


class OrderItemBase(BaseModel):
    course_id: int
    price: float


class OrderItemResponse(OrderItemBase):
    id: int
    order_id: int
    
    class Config:
        from_attributes = True


class OrderCreate(BaseModel):
    cart_item_ids: List[int]  # IDs of cart items to checkout


class OrderResponse(BaseModel):
    id: int
    order_number: str
    total_amount: float
    status: str
    created_at: datetime
    items: List[OrderItemResponse] = []
    
    class Config:
        from_attributes = True


class PaymentCreate(BaseModel):
    order_id: int
    payment_method: str
    transaction_id: Optional[str] = None


class PaymentResponse(BaseModel):
    id: int
    order_id: int
    amount: float
    payment_method: str
    status: str
    transaction_id: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True
