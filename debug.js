try {
  module.exports = require('./index');
} catch (e) {
  module.exports = (req, res) => {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain');
    res.end(String(e.stack || e));
  };
}
