const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '..', '..', 'logs');
const logFile = path.join(logDir, 'app.log');

/**
 * Mencatat aktivitas aplikasi ke file log secara terstruktur.
 * @param {string} level - Level log (INFO, ERROR, WARN)
 * @param {string} message - Pesan log
 */
function writeLog(level, message) {
  try {
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    const timestamp = new Date().toISOString();
    const line = `[${timestamp}] [${level}] ${message}\n`;
    fs.appendFileSync(logFile, line, 'utf8');
  } catch (err) {
    console.error('Gagal menulis log ke file:', err.message);
  }
}

module.exports = { writeLog };
