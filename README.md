# Beasiswa API

Implementasi UC-02 Pengajuan Beasiswa (FR-04, FR-05, FR-06). Arsitektur: Controller -> Service -> Repository.

## Menjalankan
```bash
npm install
cp .env.example .env
npm start        # server
npm run lint
npm test
npm run build
```
Dokumentasi API: `docs/api.md`

## Traceability
| Req | Komponen | Test |
|---|---|---|
| BR-01 | PengajuanService.ajukan | TC-05 |
| BR-02 | PengajuanService.ajukan | TC-02 |
| BR-03 | PengajuanService.ajukan | TC-03 |
| BR-04 | PengajuanService.ajukan | TC-04 |
| UC-02 | POST /api/v1/pengajuan | TC-01 |
