const { Pool } = require('pg');

class MusicService {
  constructor() {
    this.pool = new Pool();
  }

  async getPlaylistById(id) {
    // Fetch playlist basics
    const playlistRes = await this.pool.query({
      text: 'SELECT id, name FROM playlists WHERE id = $1',
      values: [id],
    });
    if (!playlistRes.rows.length) {
      throw new Error('Playlist tidak ditemukan');
    }

    // Fetch songs within the playlist
    const songsRes = await this.pool.query({
      text: `SELECT s.id, s.title, s.performer
             FROM playlist_songs ps
             JOIN songs s ON ps.song_id = s.id
             WHERE ps.playlist_id = $1`,
      values: [id],
    });

    return {
      id: playlistRes.rows[0].id,
      name: playlistRes.rows[0].name,
      songs: songsRes.rows,
    };
  }
}

module.exports = MusicService;