// Controller: hanya menerima request & mengembalikan response. Logika ada di Service.
function createPengajuanController(service) {
  return {
    create(req, res, next) {
      try {
        const hasil = service.ajukan(req.body || {});
        res.status(201).json({ data: hasil });
      } catch (err) {
        next(err);
      }
    },
    detail(req, res, next) {
      try {
        res.json({ data: service.detail(Number(req.params.id)) });
      } catch (err) {
        next(err);
      }
    },
    list(req, res, next) {
      try {
        res.json({ data: service.daftar({ status: req.query.status }) });
      } catch (err) {
        next(err);
      }
    },
  };
}

module.exports = { createPengajuanController };
