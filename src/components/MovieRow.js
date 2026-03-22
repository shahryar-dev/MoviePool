import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../theme/colors';

const MovieRow = ({ title, movies, navigation }) => {
  
  if (!movies || movies.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        data={movies} 
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => item.imdbID + index}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('Details', { movieId: item.imdbID })}
          >
            <Image 
              source={{ uri: item.Poster !== 'N/A' ? item.Poster : 'https://via.placeholder.com/150' }} 
              style={styles.poster} 
            />
            <Text numberOfLines={1} style={styles.movieTitle}>{item.Title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 25 },
  title: { 
    color: Colors.accent, 
    fontSize: 16, 
    fontWeight: '800', 
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1.2
  },
  card: { marginRight: 15, width: 130 },
  poster: { width: 130, height: 190, borderRadius: 12, backgroundColor: Colors.card },
  movieTitle: { 
    color: '#fff', 
    marginTop: 8, 
    fontSize: 11, 
    fontWeight: '500',
    opacity: 0.9
  },
});

export default MovieRow;