const nodemailer = require('nodemailer');
const config = require('../utils/config');

class MailSender {
  constructor() {
    this._transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: Number(config.smtp.port),
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
    });
  }

  async sendEmail({ targetEmail, content }) {
    const jsonBuffer = Buffer.from(content, 'utf-8');

    const message = {
      from: 'OpenMusic App <no-reply@openmusic.com>',
      to: targetEmail,
      subject: 'Ekspor Playlist Anda',
      text: 'Berikut adalah hasil ekspor playlist Anda',
      attachments: [
        {
          filename: 'playlists.json',
          content: jsonBuffer,
          contentType: 'application/json',
          contentDisposition: 'attachment',
        },
      ],
    };

    return this._transporter.sendMail(message);
  }
}

module.exports = MailSender;