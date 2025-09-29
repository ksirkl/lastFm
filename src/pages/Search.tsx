import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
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

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [tracks, setTracks] = useState<Track[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setTracks([]);
      setArtists([]);
      setLoading(false);
      return;
    }

    const performSearch = async () => {
      try {
        setLoading(true);
        const tracksData = await fetchData<{ results: { trackmatches: { track: Track[] } } }>('track.search', { track: query, limit: 12 });
        const artistsData = await fetchData<{ results: { artistmatches: { artist: Artist[] } } }>('artist.search', { artist: query, limit: 12 });
        setTracks(tracksData.results?.trackmatches?.track || []);
        setArtists(artistsData.results?.artistmatches?.artist || []);
      } catch (err) {
        setError('Search failed');
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query]);

  return (
    <>
      <h2 className="section-title">
        Search results for: <span>"{query}"</span>
      </h2>

      <section className="section">
        <h3 className="subsection-title">Tracks</h3>
        <div className="tracks-grid">
          {loading ? (
            <p className="loading">Searching tracks...</p>
          ) : tracks.length > 0 ? (
            tracks.map((track, i) => <TrackCard key={i} track={track} />)
          ) : (
            <p>No tracks found.</p>
          )}
        </div>
      </section>

      <section className="section">
        <h3 className="subsection-title">Artists</h3>
        <div className="artists-grid">
          {loading ? (
            <p className="loading">Searching artists...</p>
          ) : artists.length > 0 ? (
            artists.map((artist, i) => <ArtistCard key={i} artist={artist} />)
          ) : (
            <p>No artists found.</p>
          )}
        </div>
      </section>
    </>
  );
}