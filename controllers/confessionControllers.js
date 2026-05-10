const confessionService = require('../services/confessionService');

function getAllConfessions(req, res) {
  const result = confessionService.getAllConfessions();
  return res.json(result);
}

function getConfessionById(req, res) {
  const confessionId = parseInt(req.params.id, 10);
  const result = confessionService.getConfessionById(confessionId);

  if (result.error) {
    return res.status(result.statusCode).json(result.error);
  }

  return res.json(result.data);
}

function getConfessionsByCategory(req, res) {
  const category = req.params.cat;
  const result = confessionService.getConfessionsByCategory(category);

  if (result.error) {
    return res.status(result.statusCode).json(result.error);
  }

  return res.json(result.data);
}

function deleteConfession(req, res) {
  const confessionId = parseInt(req.params.id, 10);
  const deleteToken = req.headers['x-delete-token'];

  const result = confessionService.deleteConfession(
    confessionId,
    deleteToken
  );

  if (result.error) {
    return res.status(result.statusCode).json(result.error);
  }

  return res.json(result.data);
}

module.exports = {
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfession,
};