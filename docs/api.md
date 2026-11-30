# Dokumentasi API - Pengajuan Beasiswa

Base URL: `/api/v1`

## POST /pengajuan
Membuat pengajuan beasiswa (FR-04, FR-05, FR-06).

Request:
```json
{ "nim": "2341760001", "periodeId": 1, "berkas": ["KTM", "TRANSKRIP", "SURAT_PERMOHONAN"] }
```
Response `201`:
```json
{ "data": { "id": 1, "nim": "2341760001", "periodeId": 1, "status": "DIAJUKAN" } }
```

| Status | Code | Aturan |
|---|---|---|
| 403 | MAHASISWA_TIDAK_AKTIF | BR-01 |
| 409 | PENGAJUAN_GANDA | BR-02 |
| 422 | PERIODE_TUTUP | BR-03 |
| 422 | BERKAS_TIDAK_LENGKAP | BR-04 |

## GET /pengajuan/{id}
Detail pengajuan. `404 NOT_FOUND` jika tidak ada.

## GET /pengajuan?status=DIAJUKAN
Daftar pengajuan, opsional filter status.

Format error: `{ "error": { "code": "...", "message": "..." } }`
