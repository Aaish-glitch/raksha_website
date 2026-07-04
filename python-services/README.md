# Python Services Configuration

These services now run on FastAPI and can be started directly without Docker.

## Analytics Service
- Port: 8001
- Endpoints:
  - GET /api/v1/analytics/health - Health check
  - GET /api/v1/analytics/sales - Get sales analytics
  - GET /api/v1/analytics/products - Get product analytics
  - GET /api/v1/analytics/users - Get user analytics
  - POST /api/v1/analytics/report - Generate custom report

## Inventory Service
- Port: 8002
- Endpoints:
  - GET /api/v1/inventory/health - Health check
  - GET /api/v1/inventory/<product_id> - Get product inventory
  - POST /api/v1/inventory/<product_id>/reserve - Reserve inventory
  - PUT /api/v1/inventory/<product_id>/update - Update inventory
  - GET /api/v1/inventory/low-stock - Get low stock items
  - POST /api/v1/inventory/bulk-update - Bulk update inventory

## Setup Instructions

1. Create a virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run services (each in its own terminal):
   ```bash
   # Analytics Service
   uvicorn analytics.app:app --host 0.0.0.0 --port 8001

   # Inventory Service
   uvicorn inventory.app:app --host 0.0.0.0 --port 8002
   ```
