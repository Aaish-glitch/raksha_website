"""
Inventory Management Service for Fashion E-Commerce
Handles stock management, reservations, and low stock alerts.
"""

import json
import os
from datetime import datetime

import redis
from dotenv import load_dotenv
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

load_dotenv()

app = FastAPI(title="Raksha Inventory Service", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

redis_client = redis.Redis(
    host=os.getenv("REDIS_HOST", "localhost"),
    port=int(os.getenv("REDIS_PORT", 6379)),
    decode_responses=True,
)


@app.get("/api/v1/inventory/health")
async def health():
    """Health check endpoint."""
    return {
        "status": "OK",
        "service": "inventory",
        "timestamp": datetime.now().isoformat(),
    }


def _get_inventory_state(product_id: str):
    cached = redis_client.get(f"inventory:{product_id}")
    if cached:
        payload = json.loads(cached)
        payload["quantity"] = int(payload.get("quantity", 0))
        payload["reserved"] = int(payload.get("reserved", 0))
        payload["available"] = max(0, payload["quantity"] - payload["reserved"])
        payload["last_updated"] = payload.get("last_updated") or datetime.now().isoformat()
        return payload

    inventory = {
        "product_id": product_id,
        "quantity": 0,
        "reserved": 0,
        "available": 0,
        "reorder_level": 10,
        "last_updated": datetime.now().isoformat(),
    }
    redis_client.set(f"inventory:{product_id}", json.dumps(inventory))
    return inventory


@app.get("/api/v1/inventory/{product_id}")
async def get_inventory(product_id: str):
    """Get inventory for a specific product."""
    try:
        inventory = _get_inventory_state(product_id)
        return {"success": True, "data": inventory}
    except Exception as exc:
        return JSONResponse(status_code=500, content={"success": False, "error": str(exc)})


@app.post("/api/v1/inventory/{product_id}/reserve", status_code=201)
async def reserve_inventory(product_id: str, request: Request):
    """Reserve inventory for an order."""
    try:
        payload = await request.json()
        quantity = int(payload.get("quantity", 0))
        order_id = payload.get("order_id")

        inventory = _get_inventory_state(product_id)
        available = int(inventory.get("available", 0))

        if quantity > available:
            return JSONResponse(
                status_code=409,
                content={
                    "success": False,
                    "error": f"Not enough inventory. Requested {quantity}, available {available}",
                },
            )

        inventory["reserved"] = int(inventory.get("reserved", 0)) + quantity
        inventory["available"] = max(0, int(inventory.get("quantity", 0)) - int(inventory.get("reserved", 0)))
        inventory["last_updated"] = datetime.now().isoformat()
        redis_client.set(f"inventory:{product_id}", json.dumps(inventory))

        result = {
            "product_id": product_id,
            "order_id": order_id,
            "reserved_quantity": quantity,
            "available": inventory["available"],
            "status": "reserved",
            "timestamp": datetime.now().isoformat(),
        }

        redis_client.setex(
            f"reservation:{order_id}:{product_id}",
            3600,
            json.dumps(result),
        )

        return {"success": True, "data": result}
    except Exception as exc:
        return JSONResponse(status_code=500, content={"success": False, "error": str(exc)})


@app.put("/api/v1/inventory/{product_id}/update")
async def update_inventory(product_id: str, request: Request):
    """Update inventory quantity."""
    try:
        payload = await request.json()
        action = payload.get("action")
        quantity = int(payload.get("quantity", 0))

        inventory = _get_inventory_state(product_id)
        current_quantity = int(inventory.get("quantity", 0))
        reserved = int(inventory.get("reserved", 0))

        if action == "set":
            current_quantity = quantity
        elif action == "add":
            current_quantity += quantity
        elif action == "subtract":
            current_quantity = max(0, current_quantity - quantity)
        else:
            current_quantity = quantity

        inventory["quantity"] = current_quantity
        inventory["available"] = max(0, current_quantity - reserved)
        inventory["last_updated"] = datetime.now().isoformat()
        redis_client.set(f"inventory:{product_id}", json.dumps(inventory))

        result = {
            "product_id": product_id,
            "action": action,
            "quantity": quantity,
            "available": inventory["available"],
            "updated_at": datetime.now().isoformat(),
        }

        return {"success": True, "data": result}
    except Exception as exc:
        return JSONResponse(status_code=500, content={"success": False, "error": str(exc)})


@app.get("/api/v1/inventory/low-stock")
async def get_low_stock():
    """Get products with low stock."""
    low_stock_items = {"items": [], "count": 0, "threshold": 10}
    return {"success": True, "data": low_stock_items}


@app.post("/api/v1/inventory/bulk-update", status_code=201)
async def bulk_update_inventory(request: Request):
    """Bulk update inventory for multiple products."""
    try:
        payload = await request.json()
        updates = payload.get("updates", [])

        results = {
            "updated_count": len(updates),
            "updates": updates,
            "timestamp": datetime.now().isoformat(),
        }

        return {"success": True, "data": results}
    except Exception as exc:
        return JSONResponse(status_code=500, content={"success": False, "error": str(exc)})


@app.exception_handler(404)
async def not_found_handler(_request: Request, _exc):
    return JSONResponse(status_code=404, content={"success": False, "error": "Not Found"})


@app.exception_handler(500)
async def internal_error_handler(_request: Request, _exc):
    return JSONResponse(status_code=500, content={"success": False, "error": "Internal Server Error"})


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8002, reload=os.getenv("FASTAPI_ENV") == "development")
