// src/screens/HomeScreen.js
// ─────────────────────────────────────────────
// Main screen — shows contact list, search bar,
// favorites filter, and FAB to add new contact.
// ─────────────────────────────────────────────

import React, { useState, useCallback, useEffect } from 'react';
import {
  View, Text, FlatList, TextInput,
  StyleSheet, Pressable, ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown, useSharedValue, useAnimatedStyle, withSpring,
} from 'react-native-reanimated';

import { loadContacts, toggleFavorite } from '../storage/contactStorage';
import ContactCard from '../components/ContactCard';
import EmptyState   from '../components/EmptyState';
import { COLORS, FONTS, SPACING, RADIUS } from '../styles/theme';

const HomeScreen = ({ navigation }) => {
  const [contacts,      setContacts]      = useState([]);
  const [query,         setQuery]         = useState('');
  const [showFavOnly,   setShowFavOnly]   = useState(false);
  const [loading,       setLoading]       = useState(true);

  // FAB animation
  const fabScale = useSharedValue(1);
  const fabStyle = useAnimatedStyle(() => ({ transform: [{ scale: fabScale.value }] }));

  // ── Load contacts every time the screen gains focus ──
  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        const data = await loadContacts();
        if (active) { setContacts(data); setLoading(false); }
      })();
      return () => { active = false; };
    }, [])
  );

  // ── Filter contacts based on search + favorites ──
  const filtered = contacts
    .filter((c) => !showFavOnly || c.isFavorite)
    .filter((c) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        c.name.toLowerCase().includes(q)  ||
        c.phone.toLowerCase().includes(q) ||
        (c.email || '').toLowerCase().includes(q)
      );
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  // ── Toggle favorite inline ──
  const handleToggleFav = async (id) => {
    const updated = await toggleFavorite(id);
    setContacts(updated);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.green} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appTitle}>ContactVault</Text>
          <Text style={styles.appSub}>{contacts.length} contacts saved</Text>
        </View>
        <Pressable
          style={styles.favFilter}
          onPress={() => setShowFavOnly((v) => !v)}
        >
          <Ionicons
            name={showFavOnly ? 'star' : 'star-outline'}
            size={22}
            color={showFavOnly ? COLORS.green : COLORS.textSecondary}
          />
          <Text style={[styles.favLabel, showFavOnly && { color: COLORS.green }]}>
            Favorites
          </Text>
        </Pressable>
      </View>

      {/* ── Search Bar ── */}
      <View style={styles.searchRow}>
        <Ionicons name="search-outline" size={18} color={COLORS.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Search contacts…"
          placeholderTextColor={COLORS.textMuted}
          selectionColor={COLORS.green}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
          </Pressable>
        )}
      </View>

      {/* ── List ── */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={filtered.length === 0 ? styles.emptyList : styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(index * 40).springify()}>
            <ContactCard
              contact={item}
              onPress={() => navigation.navigate('Detail', { contact: item })}
              onToggleFavorite={handleToggleFav}
            />
          </Animated.View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon={showFavOnly ? 'star-outline' : 'person-add-outline'}
            title={
              query
                ? 'No results found'
                : showFavOnly
                ? 'No favorite contacts'
                : 'No contacts yet'
            }
            subtitle={
              query
                ? `No contacts match "${query}"`
                : showFavOnly
                ? 'Tap the star on a contact to add it here.'
                : 'Tap the + button below to add your first contact.'
            }
          />
        }
      />

      {/* ── Floating Action Button ── */}
      <Animated.View style={[styles.fab, fabStyle]}>
        <Pressable
          style={styles.fabInner}
          onPress={() => navigation.navigate('AddEdit', {})}
          onPressIn={() => { fabScale.value = withSpring(0.92); }}
          onPressOut={() => { fabScale.value = withSpring(1); }}
        >
          <Ionicons name="add" size={30} color="#000000" />
        </Pressable>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: SPACING.md,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.bg,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  appTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.xxl,
    fontWeight: FONTS.bold,
    letterSpacing: -0.5,
  },
  appSub: {
    color: COLORS.textMuted,
    fontSize: FONTS.sm,
    marginTop: 2,
  },
  favFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.bgCard,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  favLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sm,
    fontWeight: FONTS.medium,
  },

  // Search
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgInput,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 46,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: FONTS.md,
    height: '100%',
  },

  // List
  list: {
    paddingBottom: 100, // space for FAB
  },
  emptyList: {
    flex: 1,
  },

  // FAB
  fab: {
    position: 'absolute',
    bottom: SPACING.xl,
    right: SPACING.md,
  },
  fabInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.green,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.green,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default HomeScreen;
