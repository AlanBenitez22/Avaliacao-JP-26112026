export function notFound(req, res) {
  res.status(404).json({ error: "Rota não encontrada." });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.status) {
    return res.status(error.status).json({ error: error.message });
  }
  if (error.code === "22P02") {
    return res.status(400).json({ error: "Identificador inválido." });
  }
  console.error(error);
  res.status(500).json({ error: "Erro interno do servidor." });
}
