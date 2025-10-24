import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Animated,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function ProjectsScreen() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  useEffect(() => {
    fetch('https://api.github.com/users/shavuparmar/repos?sort=updated&per_page=20')
      .then((res) => res.json())
      .then((data) => {
        setRepos(data);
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
        ]).start();
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const getLanguageColor = (language) => {
    const colors = {
      JavaScript: '#F7DF1E',
      TypeScript: '#3178C6',
      Python: '#3776AB',
      Java: '#ED8B00',
      'C++': '#00599C',
      'C#': '#239120',
      PHP: '#777BB4',
      Ruby: '#CC342D',
      Go: '#00ADD8',
      Rust: '#000000',
      Swift: '#FA7343',
      Kotlin: '#7F52FF',
      HTML: '#E34F26',
      CSS: '#1572B6',
      'Vue.js': '#4FC08D',
      React: '#61DAFB',
      'React Native': '#61DAFB',
      Angular: '#DD0031',
      Node: '#339933',
      default: '#6200EE',
    };
    return colors[language] || colors.default;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200EE" />
        <Text style={styles.loadingText}>Loading projects...</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.title}>My Projects</Text>
          <Text style={styles.subtitle}>
            Explore my GitHub repositories and recent work
          </Text>
        </Animated.View>

        {/* Stats */}
        <Animated.View
          style={[
            styles.statsContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.statCard}>
            <Ionicons name="code-slash" size={24} color="#6200EE" />
            <Text style={styles.statNumber}>{repos.length}</Text>
            <Text style={styles.statLabel}>Total Repositories</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="star" size={24} color="#FFD700" />
            <Text style={styles.statNumber}>
              {repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)}
            </Text>
            <Text style={styles.statLabel}>Total Stars</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="git-branch" size={24} color="#4CAF50" />
            <Text style={styles.statNumber}>
              {repos.reduce((sum, repo) => sum + repo.forks_count, 0)}
            </Text>
            <Text style={styles.statLabel}>Total Forks</Text>
          </View>
        </Animated.View>

        {/* Projects Grid */}
        <Animated.View
          style={[
            styles.projectsContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {repos.map((repo, index) => (
            <Animated.View
              key={repo.id}
              style={[
                styles.projectCard,
                {
                  opacity: fadeAnim,
                  transform: [
                    {
                      translateY: slideAnim,
                    },
                  ],
                },
              ]}
            >
              <TouchableOpacity
                style={styles.projectContent}
                onPress={() => Linking.openURL(repo.html_url)}
              >
                <View style={styles.projectHeader}>
                  <View style={styles.projectTitleContainer}>
                    <Ionicons name="folder" size={20} color="#6200EE" />
                    <Text style={styles.projectTitle} numberOfLines={1}>
                      {repo.name}
                    </Text>
                  </View>
                  {repo.private ? (
                    <Ionicons name="lock-closed" size={16} color="#FF6B6B" />
                  ) : (
                    <Ionicons name="globe" size={16} color="#4CAF50" />
                  )}
                </View>

                {repo.description && (
                  <Text style={styles.projectDescription} numberOfLines={2}>
                    {repo.description}
                  </Text>
                )}

                <View style={styles.projectFooter}>
                  <View style={styles.projectStats}>
                    <View style={styles.statItem}>
                      <Ionicons name="star" size={14} color="#FFD700" />
                      <Text style={styles.statText}>{repo.stargazers_count}</Text>
                    </View>
                    <View style={styles.statItem}>
                      <Ionicons name="git-branch" size={14} color="#4CAF50" />
                      <Text style={styles.statText}>{repo.forks_count}</Text>
                    </View>
                    <View style={styles.statItem}>
                      <Ionicons name="eye" size={14} color="#6200EE" />
                      <Text style={styles.statText}>{repo.watchers_count}</Text>
                    </View>
                  </View>

                  <View style={styles.projectMeta}>
                    {repo.language && (
                      <View style={styles.languageContainer}>
                        <View
                          style={[
                            styles.languageDot,
                            { backgroundColor: getLanguageColor(repo.language) },
                          ]}
                        />
                        <Text style={styles.languageText}>{repo.language}</Text>
                      </View>
                    )}
                    <Text style={styles.updatedText}>
                      Updated {formatDate(repo.updated_at)}
                    </Text>
                  </View>
                </View>

                {repo.topics && repo.topics.length > 0 && (
                  <View style={styles.topicsContainer}>
                    {repo.topics.slice(0, 3).map((topic, topicIndex) => (
                      <View key={topicIndex} style={styles.topicTag}>
                        <Text style={styles.topicText}>{topic}</Text>
                      </View>
                    ))}
                    {repo.topics.length > 3 && (
                      <Text style={styles.moreTopicsText}>
                        +{repo.topics.length - 3} more
                      </Text>
                    )}
                  </View>
                )}
              </TouchableOpacity>
            </Animated.View>
          ))}
        </Animated.View>

        {/* View All Button */}
        <Animated.View
          style={[
            styles.viewAllContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.viewAllButton}
            onPress={() => Linking.openURL('https://github.com/shavuparmar')}
          >
            <Ionicons name="logo-github" size={20} color="white" />
            <Text style={styles.viewAllText}>View All on GitHub</Text>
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
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 30,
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
  projectsContainer: {
    paddingHorizontal: 20,
  },
  projectCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    marginBottom: 16,
    backdropFilter: 'blur(10px)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  projectContent: {
    padding: 20,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  projectTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 8,
    flex: 1,
  },
  projectDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
    marginBottom: 16,
  },
  projectFooter: {
    marginBottom: 12,
  },
  projectStats: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statText: {
    fontSize: 14,
    color: 'white',
    marginLeft: 4,
  },
  projectMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  languageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  languageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  languageText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  updatedText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  topicsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  topicTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 4,
  },
  topicText: {
    fontSize: 10,
    color: 'white',
  },
  moreTopicsText: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    fontStyle: 'italic',
  },
  viewAllContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  viewAllButton: {
    backgroundColor: '#6200EE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  viewAllText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
