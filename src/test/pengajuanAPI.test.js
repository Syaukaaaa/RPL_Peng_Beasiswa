const request = require('supertest');
const { createApp } = require('../main/app');
const { BERKAS_WAJIB } = require('../main/services/pengajuanService');

describe('API /api/v1/pengajuan (FR-04, FR-05, FR-06)', () => {
  const body = { nim: '2341760001', periodeId: 1, berkas: BERKAS_WAJIB };

  test('IT-01: POST berhasil -> 201', async () => {
    const res = await request(createApp()).post('/api/v1/pengajuan').send(body);
    expect(res.status).toBe(201);
    expect(res.body.data.status).toBe('DIAJUKAN');
  });

  test('IT-02: POST ganda -> 409 PENGAJUAN_GANDA (BR-02)', async () => {
    const app = createApp();
    await request(app).post('/api/v1/pengajuan').send(body);
    const res = await request(app).post('/api/v1/pengajuan').send(body);
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('PENGAJUAN_GANDA');
  });

  test('IT-03: GET id tidak ada -> 404', async () => {
    const res = await request(createApp()).get('/api/v1/pengajuan/999');
    expect(res.status).toBe(404);
  });
});