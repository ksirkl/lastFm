interface TrackCardProps {
    track: {
      name: string;
      artist?: {
        name: string;
      };
    };
  }
  
  export default function TrackCard({ track }: TrackCardProps) {
    return (
      <div className="track-card">
        <div className="avatar" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/star.png)` }}></div>
        <div className="track-info">
          <h3 className="track-title">{track.name}</h3>
          <p className="track-artist">{track.artist?.name || 'Unknown'}</p>
          <p className="track-genres">—</p>
        </div>
        <button className="play-btn" aria-label="Play">▶</button>
      </div>
    );
  }