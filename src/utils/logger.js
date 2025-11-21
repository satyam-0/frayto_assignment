const util = require('util');
const logger = {
  info: (...args) => console.log('[info]', ...args.map(a => typeof a === 'object' ? util.inspect(a, { depth: 3 }) : a)),
  error: (...args) => console.error('[error]', ...args.map(a => typeof a === 'object' ? util.inspect(a, { depth: 3 }) : a)),
};
logger.stream = { write: (message) => logger.info(message.trim()) };
module.exports = logger;