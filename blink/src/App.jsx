import React from 'react';
import './App.css';

const App = () => {
    const songList = [
    "https://open.spotify.com/track/09eWF5r8kasfOEp8RFRQLv?si=f612233c3d0b4250", // Serana
    "https://open.spotify.com/track/5hkQFKFRrr5gKdbbxsg6Lj?si=c866999ad026422f", // Jakarta Hari ini
    "https://open.spotify.com/track/4kiiNIJ6ADoqrTyHkWLuJa?si=ae3a642cb28440c2", // Mama
    "https://open.spotify.com/track/7nQOAiHxml9y0MubUIo6id?si=c8c4bb901076431f", // Esa
    "https://open.spotify.com/track/7xETTGfeFIDCbCGX20YhR5?si=c2a943b08763486b", // Jentaka
    "https://open.spotify.com/track/1aoN2IqlLDCqbeqLylN7BQ?si=d96b70c647384d43", // A Sorrowful Reunion
    "https://open.spotify.com/track/5Gxwk3TSekI4GVMpFvPBEc?si=da6203a8742e4b22", // 2112
    "https://open.spotify.com/track/2ktoK3iAhuVDuMEleoFo0L?si=953bd5f06d5a47e5", // Is it the Answer
    "https://open.spotify.com/track/2rdH7BXiRjH4X4vkuC16wh?si=6149988043234716", // Elastic Heart
    "https://open.spotify.com/track/5AkV53fo1u01mi8r22JNeF?si=f136cadbbd7743fc", // I just couldnt save you tonight
    "https://open.spotify.com/track/5QGdWvXwXMK2Zx6eKagyue?si=3dcacf2ddb5e4876", // Sudah-story of kale
    "https://open.spotify.com/track/74OLXYsvpfmSgPCMMi898K?si=9043390551a34970", // Bitterlove
    "https://open.spotify.com/track/77SiKnkNEnRw0uoPE4wuEp?si=85a21f284cde47fd", // Cigarettes of ours
    "https://open.spotify.com/track/6EviFqpmuvHfQaExMKmt0A?si=79cd77ed424046ff", // Fine today (nanti kita cerita tentang hari ini)
    "https://open.spotify.com/track/2wAiFWjRupWmnDkQcu91MF?si=cc244b7ecf9547d6", // Rumah ke Rumah
    "https://open.spotify.com/track/5drW6PGRxkE6MxttzVLNk5?si=e8428c84e1bb4555", // Secukupnya
    "https://open.spotify.com/track/2dIBMHByUGcNPzmYBJ6OAj?si=94b9540ff0a8405e", // Evaluasi
    "https://open.spotify.com/track/7J0isBrUxhIYZVdrBOOlIh?si=bd584a93d5a24cb3", // Cincin
    "https://open.spotify.com/track/7jZsrQkxnhsnPRlgWiQxLH?si=a124fbb4c03d48fe", // Senja di Jakarta
    "https://open.spotify.com/track/1Dxb9nWV16f5PthsUsV1XZ?si=212fc7aff2a548c7", // Bicara
    "https://open.spotify.com/track/70iyP9x2e2vx2XYiCU7OQW?si=990b7c8e915e4e80", // Berlari tanpa kaki
    "https://open.spotify.com/track/0I3I9hgBRat6HR5Gzy26jx?si=9b3b5eeb686f458c", // 33x
    "https://open.spotify.com/track/0EQBfsLlv47ie3p0fE1QEs?si=84fbacac6bba4510", // Kalibata, 2012
    "https://open.spotify.com/track/67YVZ8XKist6XE3Usm0cZt?si=3040919f867141f3", // Telenovia
    "https://open.spotify.com/track/6SnlmOpkHlnudckNjSIzqU?si=f2743d26f0df4552", // I love you but im letting go
    "https://open.spotify.com/track/0l13vtSXzPAKJ2m3q3WXX8?si=6f5c2d96cdf346ef", // One and only
    "https://open.spotify.com/track/03i4BQtJCERuTWcjOxeIFr?si=59b15f6d46204be6", // Sorry
  ];

  const getSpotifyEmbedUrl = (url) => {
    try {
      // Logic untuk mengubah link lagu biasa jadi link Embed
      const urlObj = new URL(url);
      const pathSegments = urlObj.pathname.split('/');
      const trackId = pathSegments[pathSegments.length - 1];
      return `https://open.spotify.com/embed/track/${trackId}?utm_source=generator`;
    } catch (error) {
      return "";
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">4blink</h1>
        <p className="subtitle">this playlist is built specially for my cute blinkie</p>
      </header>

      <div className="playlist-grid">
        {songList.map((link, index) => (
          // Hanya render kalau link sudah diisi (tidak mengandung kata 'LINK')
          !link.includes("LINK") ? (
            <div key={index} className="spotify-card">
              <iframe
                title={`Spotify Embed ${index}`}
                style={{ borderRadius: '12px' }}
                src={getSpotifyEmbedUrl(link)}
                width="100%"
                height="352" 
                frameBorder="0"
                allowFullScreen=""
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              ></iframe>
            </div>
          ) : null
        ))}
      </div>

      <footer className="footer">
        <p>Dont expect aircon jokes here pls :((</p>
      </footer>
    </div>
  );
};

export default App;