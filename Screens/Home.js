import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
  Image,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));
  const [scaleAnim] = useState(new Animated.Value(0.9));
  const [scrollY] = useState(new Animated.Value(0));

  useEffect(() => {
    // Entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const skills = [
    { name: 'React Native', level: 90, color: '#61DAFB' },
    { name: 'JavaScript', level: 85, color: '#F7DF1E' },
    { name: 'React JS', level: 88, color: '#61DAFB' },
    { name: 'Node.js', level: 80, color: '#339933' },
    { name: 'Figma', level: 85, color: '#F24E1E' },
    { name: 'Photoshop', level: 75, color: '#31A8FF' },
    { name: 'Illustration', level: 70, color: '#FF6B6B' },
    { name: 'Web Developer', level: 95, color: '#4CAF50' },
    { name: 'Designer', level: 80, color: '#9C27B0' },
    { name: 'HTML/CSS', level: 95, color: '#E34F26' },
  ];

  const projects = [
    {
      title: 'Portfolio App',
      description: 'Modern React Native portfolio with animations',
      tech: ['React Native', 'Expo', 'JavaScript'],
      status: 'Completed',
    },
    {
      title: 'E-commerce Website',
      description: 'Full-stack e-commerce platform',
      tech: ['React', 'Node.js', 'MongoDB'],
      status: 'In Progress',
    },
    {
      title: 'Task Manager',
      description: 'Cross-platform task management app',
      tech: ['React Native', 'Firebase'],
      status: 'Completed',
    },
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: 'logo-github',
      color: '#333',
      url: 'https://github.com/shavuparmar',
    },
    {
      name: 'LinkedIn',
      icon: 'logo-linkedin',
      color: '#0077B5',
      url: 'https://linkedin.com/in/shavuparmar',
    },
    {
      name: 'Twitter',
      icon: 'logo-twitter',
      color: '#1DA1F2',
      url: 'https://twitter.com/shavuparmar',
    },
    {
      name: 'Email',
      icon: 'mail',
      color: '#FF6B6B',
      url: 'mailto:shavuparmar63522@gmail.com',
    },
  ];

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2', '#f093fb']}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {/* Hero Section */}
        <Animated.View
          style={[
            styles.heroSection,
            {
              opacity: fadeAnim,
              transform: [
                { translateY: slideAnim },
                { scale: scaleAnim }
              ],
            },
          ]}
        >
          <View style={styles.logoContainer}>
            <Animated.View
              style={[
                styles.logo,
                {
                  transform: [
                    {
                      rotate: scrollY.interpolate({
                        inputRange: [0, 100],
                        outputRange: ['0deg', '360deg'],
                        extrapolate: 'clamp',
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.logoText}>SP</Text>
            </Animated.View>
          </View>
          
          <Text style={styles.name}>Shavu Parmar</Text>
          <Text style={styles.title}>Web Developer & Student</Text>
          <Text style={styles.description}>
            Passionate about creating beautiful, functional web applications
            and mobile experiences. Currently pursuing my studies while
            building amazing projects.
          </Text>
        </Animated.View>

        {/* Skills Section */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Skills & Technologies</Text>
          <View style={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.skillCard,
                  {
                    transform: [
                      {
                        scale: scaleAnim,
                      },
                    ],
                  },
                ]}
              >
                <View style={styles.skillHeader}>
                  <View style={[styles.skillDot, { backgroundColor: skill.color }]} />
                  <Text style={styles.skillName}>{skill.name}</Text>
                </View>
                <View style={styles.progressBar}>
                  <Animated.View
                    style={[
                      styles.progressFill,
                      {
                        backgroundColor: skill.color,
                        transform: [
                          {
                            scaleX: skill.level / 100,
                          },
                        ],
                      },
                    ]}
                  />
                </View>
                <Text style={styles.skillLevel}>{skill.level}%</Text>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Projects Section */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Featured Projects</Text>
          {projects.map((project, index) => (
            <Animated.View
              key={index}
              style={[
                styles.projectCard,
                {
                  transform: [
                    {
                      scale: scaleAnim,
                    },
                  ],
                },
              ]}
            >
              <View style={styles.projectHeader}>
                <Text style={styles.projectTitle}>{project.title}</Text>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: project.status === 'Completed' ? '#4CAF50' : '#FF9800' }
                ]}>
                  <Text style={styles.statusText}>{project.status}</Text>
                </View>
              </View>
              <Text style={styles.projectDescription}>{project.description}</Text>
              <View style={styles.techStack}>
                {project.tech.map((tech, techIndex) => (
                  <View key={techIndex} style={styles.techTag}>
                    <Text style={styles.techText}>{tech}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>
          ))}
        </Animated.View>

        {/* Social Links */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Connect With Me</Text>
          <View style={styles.socialGrid}>
            {socialLinks.map((social, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.socialButton,
                  { backgroundColor: social.color },
                  {
                    transform: [
                      {
                        scale: scaleAnim,
                      },
                    ],
                  },
                ]}
                onPress={() => Linking.openURL(social.url)}
              >
                <Ionicons name={social.icon} size={24} color="white" />
                <Text style={styles.socialText}>{social.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* About Section */}
        <Animated.View
          style={[
            styles.aboutSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>About Me</Text>
          <View style={styles.aboutCard}>
            <View style={styles.aboutItem}>
              <Ionicons name="school" size={20} color="#6200EE" />
              <Text style={styles.aboutText}>Computer Science Student</Text>
            </View>
            <View style={styles.aboutItem}>
              <Ionicons name="code-slash" size={20} color="#6200EE" />
              <Text style={styles.aboutText}>Full-Stack Developer</Text>
            </View>
            <View style={styles.aboutItem}>
              <Ionicons name="location" size={20} color="#6200EE" />
              <Text style={styles.aboutText}>Based in India</Text>
            </View>
            <View style={styles.aboutItem}>
              <Ionicons name="calendar" size={20} color="#6200EE" />
              <Text style={styles.aboutText}>Available for Projects</Text>
            </View>
          </View>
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
  heroSection: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  logoContainer: {
    marginBottom: 30,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  logoText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  title: {
    fontSize: 20,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '500',
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  skillCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    width: (width - 60) / 2,
    backdropFilter: 'blur(10px)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  skillHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  skillDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  skillName: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
    flex: 1,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 3,
    marginBottom: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '100%',
    borderRadius: 3,
  },
  skillLevel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'right',
  },
  projectCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    backdropFilter: 'blur(10px)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '600',
  },
  projectDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
    marginBottom: 15,
  },
  techStack: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  techTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  techText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '500',
  },
  socialGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginBottom: 15,
    minWidth: 120,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  socialText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  aboutSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  aboutCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 15,
    padding: 20,
    backdropFilter: 'blur(10px)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  aboutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  aboutText: {
    flex: 1,
    fontSize: 16,
    color: 'white',
    marginLeft: 12,
  },
});
