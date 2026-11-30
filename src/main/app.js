const express = require('express');
const PengajuanRepository = require('./repositories/pengajuanRepository');
const { MahasiswaRepository, PeriodeRepository } = require('./repositories/referenceRepository');
const { PengajuanService } = require('./services/pengajuanService');
const { createPengajuanController } = require('./controllers/pengajuanController');

function createApp(deps = {}) {
  const service =
    deps.service ||
    new PengajuanService({
      pengajuanRepo: new PengajuanRepository(),
      mahasiswaRepo: new MahasiswaRepository(),
      periodeRepo: new PeriodeRepository(),
    });
  const controller = createPengajuanController(service);

  const app = express();
  app.use(express.json());

  app.post('/api/v1/pengajuan', controller.create);
  app.get('/api/v1/pengajuan/:id', controller.detail);
  app.get('/api/v1/pengajuan', controller.list);

  // Error handler: pesan aman, tanpa stack trace / data sensitif
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    const status = err.status || 500;
    const code = err.code || 'INTERNAL_ERROR';
    const message = err.status ? err.message : 'Terjadi kesalahan pada server';
    console.log(JSON.stringify({ level: status >= 500 ? 'error' : 'warn', code, path: req.path }));
    res.status(status).json({ error: { code, message } });
  });

  return app;
}

module.exports = { createApp };
