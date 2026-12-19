import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Communities (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /api/communities returns all communities', () => {
    return request(app.getHttpServer())
      .get('/api/communities')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThanOrEqual(2);
      });
  });

  it('GET /api/communities?search=nestjs filters by name', () => {
    return request(app.getHttpServer())
      .get('/api/communities?search=nestjs')
      .expect(200)
      .expect((res) => {
        expect(res.body).toHaveLength(1);
        expect(res.body[0].name).toBe('NestJS Builders');
      });
  });

  it('GET /api/communities/:id returns 404 when missing', () => {
    return request(app.getHttpServer())
      .get('/api/communities/non-existent-id')
      .expect(404);
  });

  it('POST /api/communities creates and returns a new community', async () => {
    const payload = {
      name: 'Kilimani Tech Hub',
      description: 'Local builders meetup',
      type: 'hub',
    };

    const res = await request(app.getHttpServer())
      .post('/api/communities')
      .send(payload)
      .expect(201);

    expect(res.body.id).toBeDefined();
    expect(res.body.name).toBe(payload.name);
    expect(res.body.createdAt).toBeDefined();
  });
});
