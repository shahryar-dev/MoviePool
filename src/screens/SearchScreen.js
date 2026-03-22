import { Bookmark, Clapperboard, Search, XCircle } from 'lucide-react-native'; // Added Clapperboard icon
import { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MovieRow from '../components/MovieRow';
import { fetchMovies } from '../services/api';
import { Colors } from '../theme/colors';

const { width } = Dimensions.get('window');

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const insets = useSafeAreaInsets();

  const [trending, setTrending] = useState([]);
  const [comedy, setComedy] = useState([]);
  const [action, setAction] = useState([]);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    const [t, c, a] = await Promise.all([
      fetchMovies('Avengers'),
      fetchMovies('Comedy'),
      fetchMovies('Action'),
    ]);
    setTrending(t || []); setComedy(c || []); setAction(a || []);
    setLoading(false);
  };

  const handleSearch = async (text) => {
    setQuery(text);
    if (text.length > 2) {
      setLoading(true);
      const results = await fetchMovies(text);
      setSearchResults(results || []);
      setLoading(false);
    } else {
      setSearchResults([]);
    }
  };

  
  const renderGridItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.gridCard} 
      onPress={() => navigation.navigate('Details', { movieId: item.imdbID })}
    >
      {item.Poster && item.Poster !== 'N/A' ? (
        <Image source={{ uri: item.Poster }} style={styles.gridPoster} />
      ) : (
        <View style={styles.placeholderContainer}>
          <Clapperboard color="#94A3B8" size={40} strokeWidth={1} />
          <Text numberOfLines={2} style={styles.placeholderTitle}>{item.Title}</Text>
          <Text style={styles.noPosterText}>No Poster</Text>
        </View>
      )}
      <Text numberOfLines={1} style={styles.gridMovieTitle}>{item.Title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + 10 }]}>
      <View style={styles.headerRow}>
        <Text style={styles.logoText}>Movie<Text style={{color: Colors.accent}}>Pool</Text></Text>
        <TouchableOpacity style={styles.watchlistTrigger} onPress={() => navigation.navigate('Watchlist')}>
          <Bookmark color={Colors.accent} size={22} fill={Colors.accent} />
          <Text style={styles.watchlistText}>My Pool</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.searchBar, isFocused && { borderColor: Colors.accent, borderWidth: 1 }]}>
        <Search color={isFocused ? Colors.accent : Colors.secondaryText} size={20} />
        <TextInput 
          style={styles.input}
          placeholder="Search for movies..."
          placeholderTextColor={Colors.secondaryText}
          value={query}
          onChangeText={handleSearch}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => {setQuery(''); setSearchResults([]);}}>
            <XCircle color={Colors.secondaryText} size={20} />
          </TouchableOpacity>
        )}
      </View>

      {query.length > 2 ? (
        <FlatList
          data={searchResults}
          renderItem={renderGridItem}
          keyExtractor={(item) => item.imdbID}
          numColumns={2}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={<Text style={styles.sectionTitle}>RESULTS</Text>}
        />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
          <MovieRow title="TRENDING NOW" movies={trending} navigation={navigation} />
          <MovieRow title="COMEDY HITS" movies={comedy} navigation={navigation} />
          <MovieRow title="ACTION PACKED" movies={action} navigation={navigation} />
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingHorizontal: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  logoText: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  watchlistTrigger: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card, padding: 8, borderRadius: 12 },
  watchlistText: { color: Colors.accent, marginLeft: 5, fontWeight: 'bold' },
  searchBar: { flexDirection: 'row', backgroundColor: Colors.card, borderRadius: 15, padding: 12, alignItems: 'center', marginBottom: 20 },
  input: { flex: 1, marginLeft: 10, color: '#fff', fontSize: 16 },
  sectionTitle: { color: Colors.accent, fontSize: 14, fontWeight: 'bold', letterSpacing: 2, marginBottom: 15, marginTop: 10 },
  gridCard: { flex: 1, margin: 8, backgroundColor: Colors.card, borderRadius: 15, overflow: 'hidden', maxWidth: (width / 2) - 28 },
  gridPoster: { width: '100%', height: 230 },
  gridMovieTitle: { color: '#fff', padding: 10, fontSize: 12, fontWeight: '600' },
  placeholderContainer: { width: '100%', height: 230, backgroundColor: '#1e293b', justifyContent: 'center', alignItems: 'center', padding: 15 },
  placeholderTitle: { color: '#94A3B8', fontSize: 14, fontWeight: 'bold', textAlign: 'center', marginTop: 10 },
  noPosterText: { color: '#475569', fontSize: 10, textTransform: 'uppercase', marginTop: 4 }
});

export default SearchScreen;