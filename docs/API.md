# Fashion E-Commerce API Documentation

## API Overview

Base URL: `http://localhost:5000/api/v1`

All endpoints require authentication via JWT token (except public endpoints).

### Authentication
Include the JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## User Endpoints

### Register User
- **POST** `/users/register`
- **Description**: Create a new user account
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }
  ```
- **Response**: `{ user, token }`

### Login User
- **POST** `/users/login`
- **Description**: Authenticate user
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response**: `{ user, token }`

### Get Profile
- **GET** `/users/profile`
- **Authentication**: Required
- **Response**: User object

### Update Profile
- **PUT** `/users/profile`
- **Authentication**: Required
- **Request Body**: Partial user object
- **Response**: Updated user object

---

## Product Endpoints

### Get Products
- **GET** `/products?page=1&limit=20&search=<query>&sortBy=<field>&order=ASC|DESC`
- **Description**: List all products with pagination and search
- **Response**: Paginated product list

### Get Product Details
- **GET** `/products/:id`
- **Response**: Single product object

### Create Product (Admin Only)
- **POST** `/products`
- **Authentication**: Required (Admin)
- **Request Body**:
  ```json
  {
    "name": "Product Name",
    "description": "Description",
    "category": "Shirts",
    "price": 29.99,
    "discountPrice": 19.99,
    "images": ["url1", "url2"],
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Red", "Blue", "Black"],
    "inventory": 100
  }
  ```
- **Response**: Created product

### Update Product (Admin Only)
- **PUT** `/products/:id`
- **Authentication**: Required (Admin)
- **Request Body**: Partial product object

### Delete Product (Admin Only)
- **DELETE** `/products/:id`
- **Authentication**: Required (Admin)

---

## Order Endpoints

### Create Order
- **POST** `/orders`
- **Authentication**: Required
- **Request Body**:
  ```json
  {
    "items": [
      {
        "productId": "id",
        "quantity": 2,
        "size": "M",
        "color": "Red"
      }
    ],
    "shippingAddress": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    },
    "totalAmount": 59.98
  }
  ```

### Get Order
- **GET** `/orders/:id`
- **Authentication**: Required

### Get User Orders
- **GET** `/orders/user`
- **Authentication**: Required

### Create Payment Intent
- **POST** `/orders/payment`
- **Authentication**: Required
- **Request Body**:
  ```json
  {
    "orderId": "order_id",
    "amount": 59.98
  }
  ```

### Confirm Payment
- **POST** `/orders/payment/confirm`
- **Authentication**: Required
- **Request Body**:
  ```json
  {
    "paymentIntentId": "stripe_intent_id",
    "orderId": "order_id"
  }
  ```

---

## Admin Endpoints

### Get Dashboard
- **GET** `/admin/dashboard`
- **Authentication**: Required (Admin)
- **Response**: Dashboard statistics

### Get Analytics
- **GET** `/admin/analytics?startDate=<date>&endDate=<date>`
- **Authentication**: Required (Admin)

### Manage Inventory
- **POST** `/admin/inventory`
- **Authentication**: Required (Admin)
- **Request Body**:
  ```json
  {
    "action": "add|subtract|set",
    "productId": "product_id",
    "quantity": 10
  }
  ```

### Get Users (Admin)
- **GET** `/admin/users?page=1&limit=20`
- **Authentication**: Required (Admin)

---

## Error Responses

All error responses follow this format:
```json
{
  "success": false,
  "message": "Error message",
  "statusCode": 400
}
```

### Status Codes
- `200`: OK
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Internal Server Error

---

## Rate Limiting

API endpoints are rate limited to 100 requests per 15 minutes per IP address.

---

## Pagination

For paginated endpoints:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)

Response includes:
```json
{
  "data": [],
  "total": 100,
  "page": 1,
  "limit": 20,
  "totalPages": 5
}
```

---

## Examples

### Get Products
```bash
curl http://localhost:5000/api/v1/products?page=1&limit=10
```

### Login
```bash
curl -X POST http://localhost:5000/api/v1/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Create Order (with auth)
```bash
curl -X POST http://localhost:5000/api/v1/orders \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{...order data...}'
```
