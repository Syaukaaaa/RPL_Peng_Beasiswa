const PengajuanRepository = require('../main/repositories/pengajuanRepository');
const { MahasiswaRepository, PeriodeRepository } = require('../main/repositories/referenceRepository');
const { PengajuanService, BERKAS_WAJIB } = require('../main/services/pengajuanService');

function buatService({ now = new Date('2026-06-01'), mahasiswa, periode } = {}) {
  return new PengajuanService({
    pengajuanRepo: new PengajuanRepository(),
    mahasiswaRepo: new MahasiswaRepository(mahasiswa),
    periodeRepo: new PeriodeRepository(periode),
    now: () => now,
  });
}

const input = { nim: '2341760001', periodeId: 1, berkas: BERKAS_WAJIB };

describe('PengajuanService.ajukan (UC-02: FR-04, FR-05, FR-06)', () => {
  test('TC-01: berhasil jika semua aturan terpenuhi', () => {
    // Arrange
    const service = buatService();
    // Act
    const hasil = service.ajukan(input);
    // Assert
    expect(hasil.status).toBe('DIAJUKAN');
    expect(hasil.id).toBe(1);
  });

  test('TC-02: ditolak jika sudah ada pengajuan aktif (BR-02)', () => {
    const service = buatService();
    service.ajukan(input);
    expect(() => service.ajukan(input)).toThrow(
      expect.objectContaining({ code: 'PENGAJUAN_GANDA', status: 409 })
    );
  });

  test('TC-03: ditolak jika periode belum dibuka (BR-03)', () => {
    const service = buatService({ now: new Date('2025-12-31') });
    expect(() => service.ajukan(input)).toThrow(
      expect.objectContaining({ code: 'PERIODE_TUTUP' })
    );
  });

  test('TC-04: ditolak jika berkas tidak lengkap (BR-04)', () => {
    const service = buatService();
    expect(() => service.ajukan({ ...input, berkas: ['KTM'] })).toThrow(
      expect.objectContaining({ code: 'BERKAS_TIDAK_LENGKAP' })
    );
  });

  test('TC-05: ditolak jika mahasiswa tidak aktif (BR-01)', () => {
    const service = buatService({ mahasiswa: [{ nim: '2341760001', nama: 'X', aktif: false }] });
    expect(() => service.ajukan(input)).toThrow(
      expect.objectContaining({ code: 'MAHASISWA_TIDAK_AKTIF', status: 403 })
    );
  });
    test('TC-06: pengajuan tersimpan punya nomor pendaftaran unik (FR-06)', () => {
    const service = buatService({
      mahasiswa: [
        { nim: '2341760001', nama: 'A', aktif: true },
        { nim: '2341760002', nama: 'B', aktif: true },
      ],
    });
    const a = service.ajukan(input);
    const b = service.ajukan({ ...input, nim: '2341760002' });
    expect(a.nomorPendaftaran).toBe('BSW-2026-0001');
    expect(b.nomorPendaftaran).toBe('BSW-2026-0002');
    expect(a.nomorPendaftaran).not.toBe(b.nomorPendaftaran);
  });
});
