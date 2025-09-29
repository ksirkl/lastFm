import { useEffect, useState } from 'react';
import { fetchData } from '../utils/api';
import TrackCard from '../components/TrackCard';
import ArtistCard from '../components/ArtistCard';

interface Track {
  name: string;
  artist?: {
    name: string;
  };
}

interface Artist {
  name: string;
}

export default function Home() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPopularData = async () => {
      try {
        setLoading(true);
        const tracksData = await fetchData<{ tracks: { track: Track[] } }>('chart.getTopTracks', { limit: 20 });
        const artistsData = await fetchData<{ artists: { artist: Artist[] } }>('chart.getTopArtists', { limit: 20 });
        setTracks(tracksData.tracks.track || []);
        setArtists(artistsData.artists.artist || []);
      } catch (err) {
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    loadPopularData();
  }, []);

  if (loading) return <p className="loading">Loading popular tracks...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <section className="section">
        <h2 className="section-title">Popular tracks</h2>
        <div className="tracks-grid">
          {tracks.slice(0, 12).map((track, i) => (
            <TrackCard key={i} track={track} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Top artists</h2>
        <div className="artists-grid">
          {artists.slice(0, 12).map((artist, i) => (
            <ArtistCard key={i} artist={artist} />
          ))}
        </div>
      </section>
    </>
  );
}