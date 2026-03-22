import { useFocusEffect } from '@react-navigation/native';
import { ChevronRight, Clapperboard } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getWatchlist } from '../services/storage';
import { Colors } from '../theme/colors';

const WatchlistScreen = ({ navigation }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();

  
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadData = async () => {
        setLoading(true);
        const savedMovies = await getWatchlist();
        if (isActive) {
          setMovies(savedMovies);
          setLoading(false);
        }
      };

      loadData();

      return () => {
        isActive = false;
      };
    }, [])
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate('Details', { movieId: item.imdbID })}
    >
      <Image source={{ uri: item.Poster }} style={styles.poster} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{item.Title}</Text>
        <Text style={styles.year}>{item.Year} • {item.Type}</Text>
      </View>
      <ChevronRight color={Colors.secondaryText} size={20} />
    </TouchableOpacity>
  );

  if (loading && movies.length === 0) {
    return (
      <View style={styles.center}><ActivityIndicator color={Colors.accent} /></View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Pool</Text>
        <Text style={styles.count}>{movies.length} Movies</Text>
      </View>

      <FlatList
        data={movies}
        keyExtractor={(item) => item.imdbID}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Clapperboard size={50} color={Colors.card} />
            <Text style={styles.emptyText}>Your pool is empty.</Text>
            <TouchableOpacity 
              style={styles.exploreBtn} 
              onPress={() => navigation.navigate('Search')}
            >
              <Text style={styles.exploreBtnText}>Start Exploring</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  header: { padding: 25, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  headerTitle: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  count: { color: Colors.accent, fontWeight: 'bold', marginBottom: 5 },
  list: { paddingHorizontal: 20, paddingBottom: 100 },
  card: { 
    flexDirection: 'row', 
    backgroundColor: Colors.card, 
    borderRadius: 15, 
    padding: 12, 
    marginBottom: 15, 
    alignItems: 'center' 
  },
  poster: { width: 50, height: 75, borderRadius: 8, backgroundColor: '#334155' },
  info: { flex: 1, marginLeft: 15 },
  title: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  year: { color: Colors.secondaryText, fontSize: 13, marginTop: 4 },
  empty: { marginTop: 100, alignItems: 'center' },
  emptyText: { color: Colors.secondaryText, marginTop: 15, fontSize: 16 },
  exploreBtn: { marginTop: 20, backgroundColor: Colors.accent, paddingVertical: 12, paddingHorizontal: 25, borderRadius: 12 },
  exploreBtnText: { color: '#000', fontWeight: 'bold' }
});

export default WatchlistScreen;