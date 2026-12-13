const request=require('supertest'); const app=require('../../src/app');
test('GET /api/health returns API status',async()=>{const response=await request(app).get('/api/health'); expect(response.status).toBe(200); expect(response.body.success).toBe(true);});
test('unknown routes return 404 JSON',async()=>{const response=await request(app).get('/unknown-route'); expect(response.status).toBe(404); expect(response.body.success).toBe(false);});
