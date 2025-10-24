import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './Home';
import ProjectsScreen from './Projects';
import ProfileScreen from './Profile';

export default function Navigation() {
  const [activeScreen, setActiveScreen] = useState('Home');
  const [slideAnim] = useState(new Animated.Value(0));

  const renderScreen = () => {
    switch (activeScreen) {
      case 'Home':
        return <HomeScreen />;
      case 'Projects':
        return <ProjectsScreen />;
      case 'Profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  const handleScreenChange = (screen) => {
    setActiveScreen(screen);
    // Add slide animation
    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      slideAnim.setValue(0);
    });
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.screenContainer, {
        transform: [{
          translateX: slideAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 20],
          }),
        }],
        opacity: slideAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.8],
        }),
      }]}>
        {renderScreen()}
      </Animated.View>

      <LinearGradient
        colors={['rgba(102, 126, 234, 0.95)', 'rgba(118, 75, 162, 0.95)']}
        style={styles.bottomNav}
      >
        <NavButton
          icon="home"
          label="Home"
          active={activeScreen === 'Home'}
          onPress={() => handleScreenChange('Home')}
        />
        <NavButton
          icon="folder"
          label="Projects"
          active={activeScreen === 'Projects'}
          onPress={() => handleScreenChange('Projects')}
        />
        <NavButton
          icon="person"
          label="Profile"
          active={activeScreen === 'Profile'}
          onPress={() => handleScreenChange('Profile')}
        />
      </LinearGradient>
    </View>
  );
}

const NavButton = ({ icon, label, active, onPress }) => (
  <TouchableOpacity style={styles.navButton} onPress={onPress}>
    <View style={[styles.navButtonContent, active && styles.navButtonActive]}>
      <Ionicons
        name={active ? icon : `${icon}-outline`}
        size={24}
        color={active ? '#6200EE' : 'rgba(255, 255, 255, 0.7)'}
      />
      <Text style={[styles.navText, active && styles.navTextActive]}>
        {label}
      </Text>
    </View>
    {active && <View style={styles.activeIndicator} />}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  screenContainer: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    height: 80,
    paddingBottom: 20,
    paddingTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  navButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  navButtonContent: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    minWidth: 60,
  },
  navButtonActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
  },
  navText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 4,
    fontWeight: '500',
  },
  navTextActive: {
    color: '#6200EE',
    fontWeight: 'bold',
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    left: '50%',
    marginLeft: -15,
    width: 30,
    height: 3,
    backgroundColor: '#6200EE',
    borderRadius: 2,
  },
});
