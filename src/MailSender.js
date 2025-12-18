const nodemailer = require('nodemailer');
const config = require('../utils/config');

class MailSender {
  constructor() {
    this._transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
    });
  }

  async sendEmail({ targetEmail, content }) {
    const message = {
      from: 'OpenMusic App <no-reply@openmusic.com>',
      to: targetEmail,
      subject: 'Ekspor Playlist Anda',
      text: 'Berikut adalah hasil ekspor playlist Anda',
      attachments: [
        {
          filename: 'playlists.json',
          content,
        },
      ],
    };

    await this._transporter.sendEmail(message);
  }
}

module.exports = MailSender;