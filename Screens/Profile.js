import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Linking,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function ProfileScreen() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));
  const [scaleAnim] = useState(new Animated.Value(0.9));

  useEffect(() => {
    fetch('https://api.github.com/users/shavuparmar')
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
        // Start animations after data loads
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.spring(scaleAnim, {
            toValue: 1,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
          }),
        ]).start();
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200EE" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </LinearGradient>
    );
  }

  if (!user) {
    return (
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.errorContainer}>
        <Ionicons name="alert-circle" size={64} color="white" />
        <Text style={styles.errorText}>Failed to load profile</Text>
        <TouchableOpacity style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Profile Header */}
        <Animated.View
          style={[
            styles.profileHeader,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.avatarContainer}>
            <Image source={{ uri: user.avatar_url }} style={styles.avatar} />
            <View style={styles.onlineIndicator} />
          </View>
          <Text style={styles.name}>{user.name || user.login}</Text>
          <Text style={styles.username}>@{user.login}</Text>
          {user.bio && <Text style={styles.bio}>{user.bio}</Text>}
        </Animated.View>

        {/* Stats Cards */}
        <Animated.View
          style={[
            styles.statsContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Ionicons name="people" size={24} color="#6200EE" />
              <Text style={styles.statNumber}>{user.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="person-add" size={24} color="#4CAF50" />
              <Text style={styles.statNumber}>{user.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="code-slash" size={24} color="#FF6B6B" />
              <Text style={styles.statNumber}>{user.public_repos}</Text>
              <Text style={styles.statLabel}>Repositories</Text>
            </View>
          </View>
        </Animated.View>

        {/* Profile Details */}
        <Animated.View
          style={[
            styles.detailsContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Profile Information</Text>
          
          <View style={styles.detailItem}>
            <Ionicons name="location" size={20} color="#6200EE" />
            <Text style={styles.detailText}>
              {user.location || 'India'}
            </Text>
          </View>
          
          <View style={styles.detailItem}>
            <Ionicons name="school" size={20} color="#6200EE" />
            <Text style={styles.detailText}>
              Computer Science Student
            </Text>
          </View>
          
          <View style={styles.detailItem}>
            <Ionicons name="code-slash" size={20} color="#6200EE" />
            <Text style={styles.detailText}>
              Full-Stack Web Developer
            </Text>
          </View>
          
          <View style={styles.detailItem}>
            <Ionicons name="calendar" size={20} color="#6200EE" />
            <Text style={styles.detailText}>
              Joined GitHub {new Date(user.created_at).toLocaleDateString()}
            </Text>
          </View>
          
          <View style={styles.detailItem}>
            <Ionicons name="git-branch" size={20} color="#6200EE" />
            <Text style={styles.detailText}>
              {user.public_gists} public gists
            </Text>
          </View>

          {user.blog && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => Linking.openURL(user.blog)}
            >
              <Ionicons name="globe" size={20} color="#6200EE" />
              <Text style={styles.linkText}>{user.blog}</Text>
              <Ionicons name="open" size={16} color="#6200EE" />
            </TouchableOpacity>
          )}
        </Animated.View>

        {/* Skills & Expertise */}
        <Animated.View
          style={[
            styles.skillsContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Skills & Expertise</Text>
          <View style={styles.skillsGrid}>
            <View style={styles.skillItem}>
              <Ionicons name="logo-react" size={24} color="#61DAFB" />
              <Text style={styles.skillText}>React Native</Text>
            </View>
            <View style={styles.skillItem}>
              <Ionicons name="logo-javascript" size={24} color="#F7DF1E" />
              <Text style={styles.skillText}>JavaScript</Text>
            </View>
            <View style={styles.skillItem}>
              <Ionicons name="logo-react" size={24} color="#61DAFB" />
              <Text style={styles.skillText}>React JS</Text>
            </View>
            <View style={styles.skillItem}>
              <Ionicons name="logo-nodejs" size={24} color="#339933" />
              <Text style={styles.skillText}>Node.js</Text>
            </View>
            <View style={styles.skillItem}>
              <Ionicons name="color-palette" size={24} color="#F24E1E" />
              <Text style={styles.skillText}>Figma</Text>
            </View>
            <View style={styles.skillItem}>
              <Ionicons name="image" size={24} color="#31A8FF" />
              <Text style={styles.skillText}>Photoshop</Text>
            </View>
            <View style={styles.skillItem}>
              <Ionicons name="brush" size={24} color="#FF6B6B" />
              <Text style={styles.skillText}>Illustration</Text>
            </View>
            <View style={styles.skillItem}>
              <Ionicons name="code-slash" size={24} color="#4CAF50" />
              <Text style={styles.skillText}>Web Developer</Text>
            </View>
            <View style={styles.skillItem}>
              <Ionicons name="color-palette" size={24} color="#9C27B0" />
              <Text style={styles.skillText}>Designer</Text>
            </View>
            <View style={styles.skillItem}>
              <Ionicons name="logo-html5" size={24} color="#E34F26" />
              <Text style={styles.skillText}>HTML/CSS</Text>
            </View>
          </View>
        </Animated.View>

        {/* Contact Information */}
        <Animated.View
          style={[
            styles.contactContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <View style={styles.contactCard}>
            <TouchableOpacity
              style={styles.contactItem}
              onPress={() => Linking.openURL('mailto:shavuparmar63522@gmail.com')}
            >
              <Ionicons name="mail" size={20} color="#6200EE" />
              <Text style={styles.contactText}>shavuparmar@example.com</Text>
              <Ionicons name="open" size={16} color="#6200EE" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.contactItem}
              onPress={() => Linking.openURL('https://linkedin.com/in/shavuparmar')}
            >
              <Ionicons name="logo-linkedin" size={20} color="#0077B5" />
              <Text style={styles.contactText}>LinkedIn Profile</Text>
              <Ionicons name="open" size={16} color="#6200EE" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.contactItem}
              onPress={() => Linking.openURL('https://twitter.com/shavuparmar')}
            >
              <Ionicons name="logo-twitter" size={20} color="#1DA1F2" />
              <Text style={styles.contactText}>@shavuparmar</Text>
              <Ionicons name="open" size={16} color="#6200EE" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.contactItem}
              onPress={() => Linking.openURL('https://github.com/shavuparmar')}
            >
              <Ionicons name="logo-github" size={20} color="#333" />
              <Text style={styles.contactText}>GitHub Profile</Text>
              <Ionicons name="open" size={16} color="#6200EE" />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View
          style={[
            styles.actionsContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => Linking.openURL(user.html_url)}
          >
            <Ionicons name="logo-github" size={20} color="white" />
            <Text style={styles.buttonText}>View on GitHub</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => Linking.openURL(`mailto:${user.email || 'contact@example.com'}`)}
          >
            <Ionicons name="mail" size={20} color="#6200EE" />
            <Text style={styles.secondaryButtonText}>Contact</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 100,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: 'white',
    fontSize: 18,
    marginTop: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: 'white',
    fontSize: 18,
    marginTop: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 20,
  },
  retryText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#4CAF50',
    borderWidth: 3,
    borderColor: 'white',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  username: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 16,
  },
  bio: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  statsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    minWidth: 80,
    backdropFilter: 'blur(10px)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  detailsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    backdropFilter: 'blur(10px)',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
    textAlign: 'center',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  detailText: {
    flex: 1,
    fontSize: 16,
    color: 'white',
    marginLeft: 12,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  linkText: {
    flex: 1,
    fontSize: 16,
    color: '#6200EE',
    marginLeft: 12,
    textDecorationLine: 'underline',
  },
  actionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#6200EE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 25,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  secondaryButtonText: {
    color: '#6200EE',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  skillsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    backdropFilter: 'blur(10px)',
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  skillItem: {
    alignItems: 'center',
    marginBottom: 15,
    minWidth: 80,
  },
  skillText: {
    fontSize: 12,
    color: 'white',
    marginTop: 5,
    textAlign: 'center',
    fontWeight: '500',
  },
  contactContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    backdropFilter: 'blur(10px)',
  },
  contactCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 10,
    padding: 15,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  contactText: {
    flex: 1,
    fontSize: 16,
    color: 'white',
    marginLeft: 12,
  },
});
