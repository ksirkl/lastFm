interface ArtistCardProps {
    artist: {
      name: string;
    };
  }
  
  export default function ArtistCard({ artist }: ArtistCardProps) {
    return (
      <div className="artist-card">
        <div className="avatar" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/star.png)` }}></div>
        <p className="artist-name">{artist.name}</p>
      </div>
    );
  }