import LottieView from 'lottie-react-native';
import { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../theme/colors'; // Pulling your app's true color

const { width } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animationTimer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 2.5,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        })
      ]).start(() => {
        navigation.replace('Search');
      });
    }, 2200);

    return () => clearTimeout(animationTimer);
  }, [navigation]);

  return (
    
    <View style={[styles.container, { backgroundColor: Colors.background }]}>
      <Animated.View style={{ 
        transform: [{ scale: scaleAnim }], 
        opacity: fadeAnim,
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <LottieView
          source={require('../../assets/loader.json')} 
          autoPlay
          loop={false}
          style={styles.animation}
        />
        
        <View style={styles.textContainer}>
          <Text style={styles.logoText}>
            Movie<Text style={{color: Colors.accent}}>Pool</Text>
          </Text>
          <Text style={styles.tagline}>Your Personal Cinema Hub</Text>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    width: width * 0.75,
    height: width * 0.75,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  logoText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1.5,
  },
  tagline: {
    color: Colors.secondaryText,
    fontSize: 12,
    marginTop: 6,
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
});

export default SplashScreen;