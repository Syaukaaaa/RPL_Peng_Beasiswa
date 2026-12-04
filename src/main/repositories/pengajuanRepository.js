// Repository in-memory: memisahkan akses data dari logika bisnis.
// Nanti bisa diganti implementasi database tanpa mengubah Service.
class PengajuanRepository {
  constructor() {
    this.data = [];
        this.nextId = 1;
    this.nextNomor = 1;
  }
 
  generateNomorPendaftaran(tahun) {
    return `BSW-${tahun}-${String(this.nextNomor++).padStart(4, '0')}`;
  }

  save(pengajuan) {
    const record = { id: this.nextId++, ...pengajuan };
    this.data.push(record);
    return record;
  }

  findById(id) {
    return this.data.find((p) => p.id === id) || null;
  }

  findActiveByNimAndPeriode(nim, periodeId) {
    return (
      this.data.find(
        (p) => p.nim === nim && p.periodeId === periodeId && p.status !== 'DITOLAK'
      ) || null
    );
  }

  findAll({ status } = {}) {
    return status ? this.data.filter((p) => p.status === status) : [...this.data];
  }
}

module.exports = PengajuanRepository;
