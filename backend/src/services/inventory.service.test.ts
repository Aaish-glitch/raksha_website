import { createServer, IncomingMessage, Server } from 'node:http';
import { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { InventoryService } from './inventory.service.js';

describe('InventoryService', () => {
  let server: Server;
  let baseUrl: string;

  beforeAll(async () => {
    server = createServer((req: IncomingMessage, res) => {
      if (req.url === '/api/v1/inventory/prod_1/reserve' && req.method === 'POST') {
        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', () => {
          const payload = JSON.parse(body);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(
            JSON.stringify({
              success: true,
              data: {
                product_id: 'prod_1',
                order_id: payload.order_id,
                reserved_quantity: payload.quantity,
                status: 'reserved',
              },
            }),
          );
        });
        return;
      }

      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'Not found' }));
    });

    await new Promise<void>((resolve) => {
      server.listen(0, '127.0.0.1', () => resolve());
    });

    const address = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  afterAll(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  });

  it('reserves stock through the inventory service', async () => {
    const service = new InventoryService(baseUrl);
    const response = await service.reserveInventoryForOrder('prod_1', 2, 'order_123');

    expect(response.success).toBe(true);
    expect(response.data?.reserved_quantity).toBe(2);
    expect(response.data?.order_id).toBe('order_123');
  });
});
