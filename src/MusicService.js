const { Pool } = require('pg');

class MusicService {
  constructor() {
    this.pool = new Pool();
  }

  async getPlaylistById(id) {
    const query = {
      text: `SELECT playlists.id, playlists.name, playlists.owner, 
      json_agg(json_build_object('id', songs.id, 'title', songs.title, 'performer', songs.performer)) as songs
      FROM playlists
      LEFT JOIN playlist_songs ON playlists.id = playlist_songs.playlist_id
      LEFT JOIN songs ON playlist_songs.song_id = songs.id
      WHERE playlists.id = $1,
      GROUP BY playlists.id`,
      values: [id],
    };
    const result = await this.pool.query(query);
    return result.rows[0];
  }
}

module.exports = MusicService;