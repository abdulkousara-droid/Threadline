import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

// Needs Postgres loaded with demo data:  make seed && make load
describe('API (e2e, real Postgres)', () => {
  let app: INestApplication;
  beforeAll(async () => {
    const mod = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = mod.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
    await app.init();
  });
  afterAll(() => app.close());

  it('GET /health', async () => {
    const r = await request(app.getHttpServer()).get('/health').expect(200);
    expect(r.body.status).toBe('ok');
  });

  it('GET /impact defaults to water_stress by material, cotton first', async () => {
    const r = await request(app.getHttpServer()).get('/impact').expect(200);
    expect(r.body.demo_data).toBe(true);
    expect(r.body.rows[0].key).toBe('cotton');
    // same demo data + formula as the earlier Python prototype
    expect(r.body.rows[0].impact).toBeCloseTo(16855.92, 1);
  });

  it('GET /impact supports other groupings and indicators', async () => {
    const r = await request(app.getHttpServer()).get('/impact?indicator=deforestation&group_by=country').expect(200);
    expect(r.body.rows.length).toBeGreaterThan(3);
  });

  it('rejects bad input with 400', async () => {
    await request(app.getHttpServer()).get('/impact?indicator=bogus').expect(400);
    await request(app.getHttpServer()).get('/impact?group_by=nope').expect(400);
  });

  it('GET /hexes and /suppliers', async () => {
    const h = await request(app.getHttpServer()).get('/hexes?indicator=ghg').expect(200);
    expect(h.body.cells.length).toBeGreaterThan(100);
    const s = await request(app.getHttpServer()).get('/suppliers').expect(200);
    expect(s.body.rows.length).toBe(49);
  });
});
