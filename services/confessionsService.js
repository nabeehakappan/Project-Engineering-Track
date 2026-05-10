const VALID_CATEGORIES = ['bug', 'deadline', 'imposter', 'vibe-code'];
  return {
    data: matchingConfession,
  };


function getConfessionsByCategory(category) {
  if (!VALID_CATEGORIES.includes(category)) {
    return {
      statusCode: 400,
      error: { msg: 'invalid category' },
    };
  }

  const filteredConfessions = confessions
    .filter((confession) => confession.category === category)
    .reverse(); // Preserve original API behavior.

  return {
    data: filteredConfessions,
  };
}

function deleteConfession(confessionId, deleteToken) {
  if (deleteToken !== DELETE_TOKEN) {
    return {
      statusCode: 403,
      error: { msg: 'no permission' },
    };
  }

  const confessionIndex = confessions.findIndex(
    (confession) => confession.id === confessionId
  );

  if (confessionIndex === -1) {
    return {
      statusCode: 404,
      error: { msg: 'not found buddy' },
    };
  }

  const deletedConfessions = confessions.splice(confessionIndex, 1);

  console.log('deleted something');

  return {
    data: {
      msg: 'ok',
      item: deletedConfessions[0],
    },
  };
}

module.exports = {
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfession,
};