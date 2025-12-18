class Listener {
  constructor(musicService, mailSender) {
    this._musicService = musicService;
    this._mailSender = mailSender;

    this.listen = this.listen.bind(this);
  }

  async listen(message) {
    try {
      const { playlistId, targetEmail } = JSON.parse(message.content.toString());
      const playlist = await this._musicService.getPlaylistById(playlistId);
      const result = await this._mailSender.sendEmail({ targetEmail, content: JSON.stringify(playlist) });
      console.log(result);
    } catch (error) {
      console.error(error);
    }
  }
}

module.exports = Listener;