const { AppError } = require('../errors');

// Asumsi berkas wajib (sesuaikan dengan SRS kamu, BR-04)
const BERKAS_WAJIB = ['KTM', 'TRANSKRIP', 'SURAT_PERMOHONAN'];

class PengajuanService {
  constructor({ pengajuanRepo, mahasiswaRepo, periodeRepo, now = () => new Date() }) {
    this.pengajuanRepo = pengajuanRepo;
    this.mahasiswaRepo = mahasiswaRepo;
    this.periodeRepo = periodeRepo;
    this.now = now;
  }

  // FR-04/FR-05/FR-06: ajukan beasiswa dengan validasi aturan bisnis
  ajukan({ nim, periodeId, berkas = [] }) {
    // BR-01: hanya mahasiswa aktif
    const mhs = this.mahasiswaRepo.findByNim(nim);
    if (!mhs || !mhs.aktif) {
      throw new AppError('MAHASISWA_TIDAK_AKTIF', 'Mahasiswa tidak aktif', 403);
    }

    // BR-03: periode harus sedang dibuka
    const periode = this.periodeRepo.findById(periodeId);
    const sekarang = this.now();
    if (!periode || sekarang < new Date(periode.buka) || sekarang > new Date(periode.tutup)) {
      throw new AppError('PERIODE_TUTUP', 'Periode pengajuan belum dibuka atau sudah ditutup', 422);
    }

    // BR-02: maksimal 1 pengajuan aktif per periode
    if (this.pengajuanRepo.findActiveByNimAndPeriode(nim, periodeId)) {
      throw new AppError('PENGAJUAN_GANDA', 'Sudah ada pengajuan aktif pada periode ini', 409);
    }

    // BR-04: berkas wajib harus lengkap
    const kurang = BERKAS_WAJIB.filter((b) => !berkas.includes(b));
    if (kurang.length > 0) {
      throw new AppError('BERKAS_TIDAK_LENGKAP', `Berkas belum lengkap: ${kurang.join(', ')}`, 422);
    }

    return this.pengajuanRepo.save({
      nomorPendaftaran: this.pengajuanRepo.generateNomorPendaftaran(sekarang.getFullYear()),
      nim,
      periodeId,
      berkas,
      status: 'DIAJUKAN',
      createdAt: sekarang.toISOString(),
    });
  }

  detail(id) {
    const p = this.pengajuanRepo.findById(id);
    if (!p) throw new AppError('NOT_FOUND', 'Pengajuan tidak ditemukan', 404);
    return p;
  }

  daftar(filter) {
    return this.pengajuanRepo.findAll(filter);
  }
}

module.exports = { PengajuanService, BERKAS_WAJIB };
