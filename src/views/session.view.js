exports.render = (session) => {
  return {
    id: session._id,
    title: session.title,
    date: session.date,
    durationMinutes: session.durationMinutes,
    intensity: session.intensity,
    players: session.players,
    createdAt: session.createdAt,
    createdBy: session.createdBy
  };
};

exports.renderCollection = (sessions) => sessions.map(s => exports.render(s));