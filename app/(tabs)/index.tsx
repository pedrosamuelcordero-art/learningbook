import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  FlatList,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: 1, label: 'Desarrollo personal', icon: 'brain' },
  { id: 2, label: 'Ciencia', icon: 'flask' },
  { id: 3, label: 'Ficción', icon: 'flash' },
  { id: 4, label: 'Negocios', icon: 'briefcase' },
  { id: 5, label: 'Arte', icon: 'color-palette' },
  { id: 6, label: 'Romance', icon: 'heart' },
];

const BOOKS = [
  { id: 1, title: 'Hábitos atómicos', author: 'James Clear', rating: 4.9, color: '#1D9E75', spine: '#0F6E56' },
  { id: 2, title: 'Sapiens', author: 'Yuval Harari', rating: 4.8, color: '#7F77DD', spine: '#534AB7' },
  { id: 3, title: 'El poder del ahora', author: 'Eckhart Tolle', rating: 4.7, color: '#3A6FA5', spine: '#1D3557' },
  { id: 4, title: 'Dune', author: 'Frank Herbert', rating: 4.9, color: '#BA7517', spine: '#854F0B' },
];

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState(1);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* HERO SECTION */}
        <LinearGradient
          colors={['#1D3557', '#2E5077', '#3A6FA5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.badge}>
            <Ionicons name="sparkles" size={12} color="#9FE1CB" />
            <Text style={styles.badgeText}>Tu próxima gran lectura te espera</Text>
          </View>

          <Text style={styles.heroTitle}>
            El mundo de los libros,{'\n'}
            <Text style={{ color: '#9FE1CB' }}>en la palma de tu mano</Text>
          </Text>

          <Text style={styles.heroSubtitle}>
            Encuentra, descubre y disfruta miles de libros de forma fácil, rápida y accesible.
          </Text>

          <View style={styles.ctaGroup}>
            <TouchableOpacity style={styles.btnPrimary}>
              <Text style={styles.btnPrimaryText}>Crear cuenta gratis</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnGhost}>
              <Text style={styles.btnGhostText}>Iniciar sesión</Text>
            </TouchableOpacity>
          </View>

          {/* STATS ROW */}
          <View style={styles.statsRow}>
            <StatItem num="50K+" label="Títulos" />
            <StatItem num="120K" label="Lectores" />
            <StatItem num="4.9 ★" label="Valoración" />
          </View>
        </LinearGradient>

        {/* EXPLORE SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explora por categoría</Text>
          <Text style={styles.sectionSub}>Más de 200 géneros para cada tipo de lector.</Text>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.categoriesRow}
          >
            {CATEGORIES.map((cat) => (
              <TouchableOpacity 
                key={cat.id} 
                onPress={() => setActiveCategory(cat.id)}
                style={[
                  styles.catChip,
                  activeCategory === cat.id && styles.catChipActive
                ]}
              >
                <Ionicons 
                  name={cat.icon as any} 
                  size={16} 
                  color={activeCategory === cat.id ? '#B5D4F4' : '#666'} 
                />
                <Text style={[
                  styles.catChipText,
                  activeCategory === cat.id && styles.catChipTextActive
                ]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <FlatList
            data={BOOKS}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.bookList}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.bookCard}>
                <View style={[styles.bookThumb, { backgroundColor: item.color }]}>
                  <View style={[styles.bookSpine, { backgroundColor: item.spine }]} />
                </View>
                <View style={styles.bookInfo}>
                  <Text style={styles.bookTitle} numberOfLines={2}>{item.title}</Text>
                  <Text style={styles.bookAuthor}>{item.author}</Text>
                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={12} color="#EF9F27" />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* FEATURES SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>¿Por qué Learning Books?</Text>
          <Text style={styles.sectionSub}>Todo lo que un lector necesita en una sola app.</Text>
          
          <View style={styles.featuresGrid}>
            <FeatureCard 
              icon="search" 
              title="Búsqueda inteligente" 
              desc="Encuentra cualquier libro por título o autor."
              color="#E1F5EE"
              iconColor="#0F6E56"
            />
            <FeatureCard 
              icon="star" 
              title="Recomendaciones" 
              desc="Descubrimientos que te sorprenderán."
              color="#EEEDFE"
              iconColor="#534AB7"
            />
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function StatItem({ num, label }: { num: string, label: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statNum}>{num}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function FeatureCard({ icon, title, desc, color, iconColor }: any) {
  return (
    <View style={styles.featCard}>
      <View style={[styles.featIcon, { backgroundColor: color }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      <Text style={styles.featTitle}>{title}</Text>
      <Text style={styles.featDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  hero: {
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'center',
    marginBottom: 20,
  },
  badgeText: {
    color: '#B5D4F4',
    fontSize: 12,
    marginLeft: 6,
    fontWeight: '500',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 36,
  },
  heroSubtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    marginTop: 15,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  ctaGroup: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
    gap: 12,
  },
  btnPrimary: {
    backgroundColor: '#1D9E75',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  btnPrimaryText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  btnGhost: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  btnGhostText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 40,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 20,
    fontWeight: '700',
    color: '#9FE1CB',
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 4,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1D3557',
  },
  sectionSub: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    marginBottom: 15,
  },
  categoriesRow: {
    gap: 8,
    paddingBottom: 15,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#eee',
    gap: 6,
  },
  catChipActive: {
    backgroundColor: '#1D3557',
    borderColor: '#1D3557',
  },
  catChipText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  catChipTextActive: {
    color: '#B5D4F4',
  },
  bookList: {
    gap: 15,
    paddingTop: 10,
  },
  bookCard: {
    width: 140,
  },
  bookThumb: {
    width: 140,
    height: 190,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  bookSpine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 8,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  bookInfo: {
    marginTop: 10,
  },
  bookTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    lineHeight: 18,
  },
  bookAuthor: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  featuresGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  featCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  featIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  featTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  featDesc: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
    lineHeight: 18,
  },
});
