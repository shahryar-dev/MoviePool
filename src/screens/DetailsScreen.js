import { ArrowLeft, Bookmark, Clapperboard, ExternalLink, Play, Tv, Users } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator, Dimensions,
  Image,
  Linking,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fetchMovieDetails, fetchStreaming, fetchTrailer } from '../services/api';
import { isMovieInWatchlist, toggleWatchlistStatus } from '../services/storage';
import { Colors } from '../theme/colors';

const { width } = Dimensions.get('window');

const DetailsScreen = ({ route, navigation }) => {
  const { movieId } = route.params;
  const insets = useSafeAreaInsets();
  
  // FIX: Force a manual offset for Android Notch/Punch-hole cameras
  const topPadding = Platform.OS === 'android' ? StatusBar.currentHeight + 10 : insets.top + 10;

  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [sources, setSources] = useState([]);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      try {
        const [details, trailer, stream, savedStatus] = await Promise.all([
          fetchMovieDetails(movieId),
          fetchTrailer(movieId),
          fetchStreaming(movieId),
          isMovieInWatchlist(movieId)
        ]);
        setMovie(details);
        setTrailerKey(trailer);
        setSources(stream);
        setIsSaved(savedStatus);
      } catch (error) {
        console.error("Load Error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadAllData();
  }, [movieId]);

  if (loading) return (
    <View style={styles.loader}><ActivityIndicator size="large" color={Colors.accent} /></View>
  );

  return (
    <View style={styles.mainContainer}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      
      {/* 1. NAVIGATION BAR (Safe from Notch) */}
      <View style={[styles.navHeader, { paddingTop: topPadding }]}>
        <TouchableOpacity style={styles.iconCircle} onPress={() => navigation.goBack()}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.iconCircle} onPress={async () => setIsSaved(await toggleWatchlistStatus(movie))}>
          <Bookmark 
            color={isSaved ? Colors.accent : "#fff"} 
            fill={isSaved ? Colors.accent : "transparent"} 
            size={24} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        
        {/* 2. THE POSTER (Fixed Aspect Ratio = No Squishing) */}
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster' }} 
            style={styles.banner} 
            resizeMode="cover" 
          />
          <View style={styles.topShadow} />
        </View>

        {/* 3. CONTENT CARD */}
        <View style={[styles.contentCard, { paddingBottom: insets.bottom + 40 }]}>
          <View style={styles.indicator} />
          
          <Text style={styles.title}>{movie.Title}</Text>
          <Text style={styles.meta}>{movie.Year} • {movie.Runtime} • {movie.Rated}</Text>

          {/* Ratings */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.ratingsScroll}>
            {movie.Ratings?.map((r, i) => {
               let label = r.Source.includes('Internet') ? 'IMDb' : r.Source.includes('Rotten') ? 'RT' : 'Meta';
               let col = label === 'IMDb' ? '#F5C518' : label === 'RT' ? '#FA320A' : '#66CC33';
               return (
                 <View key={i} style={[styles.ratingTag, { backgroundColor: col }]}>
                   <Text style={[styles.ratingLabel, { color: label === 'IMDb' ? '#000' : '#fff' }]}>{label}</Text>
                   <Text style={[styles.ratingVal, { color: label === 'IMDb' ? '#000' : '#fff' }]}>{r.Value}</Text>
                 </View>
               );
            })}
          </ScrollView>

          {trailerKey && (
            <TouchableOpacity 
              style={styles.trailerBtn} 
              onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${trailerKey}`)}
            >
              <Play size={20} color="#000" fill="#000" />
              <Text style={styles.trailerText}>Watch Trailer</Text>
            </TouchableOpacity>
          )}

          {/* RESTORED: Cast Section */}
          <Text style={styles.sectionTitle}><Users size={18} color={Colors.accent} /> Cast</Text>
          <Text style={styles.plot}>{movie.Actors}</Text>

          {/* Streaming Sources */}
          {sources.length > 0 && (
            <View style={styles.streamSection}>
              <Text style={styles.sectionTitle}><Tv size={18} color={Colors.accent} /> Where to Watch</Text>
              <View style={styles.sourceGrid}>
                {sources.map((s, i) => (
                  <TouchableOpacity key={i} style={styles.sourceBadge} onPress={() => Linking.openURL(s.web_url)}>
                    <Text style={styles.sourceName}>{s.name}</Text>
                    <ExternalLink size={12} color={Colors.accent} />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          <Text style={styles.sectionTitle}><Clapperboard size={18} color={Colors.accent} /> Overview</Text>
          <Text style={styles.plot}>{movie.Plot}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#000' },
  loader: { flex: 1, justifyContent: 'center', backgroundColor: '#000' },
  navHeader: { 
    position: 'absolute', 
    top: 0,
    zIndex: 100, 
    width: '100%', 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20 
  },
  iconCircle: { backgroundColor: 'rgba(0,0,0,0.5)', padding: 12, borderRadius: 16 },
  imageContainer: { width: width, aspectRatio: 2/3, backgroundColor: '#000' },
  banner: { width: '100%', height: '100%' },
  topShadow: { 
    position: 'absolute', 
    top: 0, 
    width: '100%', 
    height: 120, 
    backgroundColor: 'rgba(0,0,0,0.4)' 
  },
  contentCard: { 
    marginTop: -40, 
    backgroundColor: Colors.background, 
    borderTopLeftRadius: 35, 
    borderTopRightRadius: 35, 
    padding: 25, 
    flex: 1 
  },
  indicator: { width: 40, height: 5, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 10, alignSelf: 'center', marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  meta: { color: Colors.secondaryText, marginTop: 8, marginBottom: 20 },
  ratingsScroll: { marginBottom: 10 },
  ratingTag: { padding: 10, borderRadius: 12, marginRight: 10, alignItems: 'center', minWidth: 80 },
  ratingLabel: { fontSize: 10, fontWeight: '900' },
  ratingVal: { fontSize: 14, fontWeight: 'bold' },
  trailerBtn: { backgroundColor: Colors.accent, flexDirection: 'row', padding: 16, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginVertical: 20 },
  trailerText: { fontWeight: 'bold', marginLeft: 10, fontSize: 16, color: '#000' },
  sectionTitle: { color: Colors.accent, fontSize: 18, fontWeight: 'bold', marginTop: 25, marginBottom: 15 },
  sourceGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  sourceBadge: { backgroundColor: Colors.card, padding: 12, borderRadius: 12, marginRight: 10, marginBottom: 10, flexDirection: 'row', alignItems: 'center' },
  sourceName: { color: '#fff', marginRight: 8, fontSize: 13 },
  plot: { color: '#cbd5e1', lineHeight: 24, fontSize: 15 }
});

export default DetailsScreen;