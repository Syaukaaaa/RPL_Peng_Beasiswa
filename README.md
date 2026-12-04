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
Data awal
$lengkap = '{"nim":"2341760001","periodeId":1,"berkas":["KTM","TRANSKRIP","SURAT_PERMOHONAN"]}'
$kurang = '{"nim":"2341760001","periodeId":1,"berkas":["KTM"]}'
$u = "http://localhost:3000/api/v1/pengajuan"

Berkas Kurang Lengkap 
try { Invoke-RestMethod -Uri $u -Method Post -ContentType "application/json" -Body $kurang } catch { $_.Exception.Response.StatusCode.value__; $_.ErrorDetails.Message }

Pengajuan Berhasil 
Invoke-RestMethod -Uri $u -Method Post -ContentType "application/json" -Body $lengkap

Pengajuan Ganda 
try { Invoke-RestMethod -Uri $u -Method Post -ContentType "application/json" -Body $lengkap } catch { $_.Exception.Response.StatusCode.value__; $_.ErrorDetails.Message }


Dokumentasi API: `docs/api.md`

## Traceability
| Req | Komponen | Test |
|---|---|---|
| BR-01 | PengajuanService.ajukan | TC-05 |
| BR-02 | PengajuanService.ajukan | TC-02 |
| BR-03 | PengajuanService.ajukan | TC-03 |
| BR-04 | PengajuanService.ajukan | TC-04 |
| UC-02 | POST /api/v1/pengajuan | TC-01 |

## Requirement yang Diimplementasikan (UC-02 Mengajukan Beasiswa)

### Kebutuhan Fungsional
| ID | Deskripsi (SRS) | Prioritas | Implementasi |
|---|---|---|---|
| FR-04 | Sistem memvalidasi kelengkapan data dan berkas saat pengajuan dikirim | Must | PengajuanService.ajukan |
| FR-05 | Jika berkas tidak lengkap, sistem menampilkan peringatan dan mengarahkan mahasiswa melengkapi berkas | Must | Respons 422 BERKAS_TIDAK_LENGKAP berisi daftar berkas yang kurang |
| FR-06 | Jika lengkap, sistem menyimpan pengajuan ke database dan membuat nomor pendaftaran unik | Must | PengajuanRepository.save + nomor pendaftaran |

### Aturan Bisnis
| ID | Aturan | Kode Error |
|---|---|---|
| BR-01 | Hanya mahasiswa aktif dengan NIM terdaftar yang boleh mengajukan | MAHASISWA_TIDAK_AKTIF (403) |
| BR-02 | Satu mahasiswa hanya boleh memiliki satu pengajuan aktif per periode | PENGAJUAN_GANDA (409) |
| BR-03 | Pengajuan hanya dapat dikirim dalam periode pendaftaran yang dibuka | PERIODE_TUTUP (422) |
| BR-04 | Berkas wajib lengkap sebelum pengajuan disimpan | BERKAS_TIDAK_LENGKAP (422) |

### Di Luar Cakupan Implementasi Ini
FR-01 (login), FR-02 (form), FR-03 (unggah berkas), FR-07 s.d. FR-13.
Daftar berkas wajib bersifat asumsi awal dan dapat dikonfigurasi.