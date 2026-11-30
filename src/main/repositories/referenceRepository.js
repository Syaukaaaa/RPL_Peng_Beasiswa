// Data referensi (mahasiswa & periode). Seed data untuk keperluan demo/test.
class MahasiswaRepository {
  constructor(seed = [{ nim: '2341760001', nama: 'Syauka', aktif: true }]) {
    this.data = seed;
  }
  findByNim(nim) {
    return this.data.find((m) => m.nim === nim) || null;
  }
}

class PeriodeRepository {
  constructor(
    seed = [{ id: 1, nama: 'Beasiswa 2026/1', buka: '2026-01-01', tutup: '2026-12-31' }]
  ) {
    this.data = seed;
  }
  findById(id) {
    return this.data.find((p) => p.id === id) || null;
  }
}

module.exports = { MahasiswaRepository, PeriodeRepository };
