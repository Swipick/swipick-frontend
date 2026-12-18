import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesome, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTranslation } from 'react-i18next';

const { height: screenHeight } = Dimensions.get('window');
const isSmallScreen = screenHeight < 750;

/** Altezza delle schede, senza il margine di sistema sotto (con un po' di scorta). */
const ALTEZZA_SCHEDE = isSmallScreen ? 56 : 72;

/**
 * Quanto spazio lasciare in fondo a una schermata che scorre sotto la barra.
 * La barra è sovrapposta al contenuto e su Android, con i tasti di sistema
 * (indietro/home/recenti), si alza di quasi 50 punti: un valore fisso lasciava
 * l'ultimo pulsante del profilo coperto e irraggiungibile.
 */
export function useSpazioSottoBarra(): number {
  const insets = useSafeAreaInsets();
  return ALTEZZA_SCHEDE + Math.max(insets.bottom, 8) + 16;
}

interface BottomNavProps {
  currentMode?: 'live' | 'test';
  selectedWeek?: number | null;
  onNavigateToResults: () => void;
  onNavigateToGioca?: () => void;
  onNavigateToLeghe?: () => void;
  onNavigateToProfile: () => void;
  activeTab?: 'gioca' | 'risultati' | 'leghe' | 'profilo';
}

export default function BottomNav({
  currentMode = 'live',
  selectedWeek,
  onNavigateToResults,
  onNavigateToGioca,
  onNavigateToLeghe,
  onNavigateToProfile,
  activeTab = 'gioca',
}: BottomNavProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <View style={styles.tabsContainer}>
        {/* Risultati Tab */}
        <TouchableOpacity
          style={styles.tab}
          onPress={async () => {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onNavigateToResults();
          }}
          activeOpacity={0.7}
        >
          {activeTab === 'risultati' && <View style={styles.activeIndicator} />}
          <View style={styles.iconContainer}>
            <FontAwesome
              name="trophy"
              size={isSmallScreen ? 20 : 24}
              color={activeTab === 'risultati' ? '#6f49ff' : '#6B7280'}
            />
          </View>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
            maxFontSizeMultiplier={1.3}
            style={[styles.label, activeTab === 'risultati' && styles.labelActive]}
          >
            {t('schede.risultati')}
          </Text>
        </TouchableOpacity>

        {/* Gioca Tab */}
        <TouchableOpacity
          style={styles.tab}
          onPress={async () => {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onNavigateToGioca?.();
          }}
          activeOpacity={0.7}
          disabled={!onNavigateToGioca}
        >
          {activeTab === 'gioca' && <View style={styles.activeIndicator} />}
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons
              name="soccer"
              size={isSmallScreen ? 20 : 24}
              color={activeTab === 'gioca' ? '#6f49ff' : '#6B7280'}
            />
          </View>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
            maxFontSizeMultiplier={1.3}
            style={[styles.label, activeTab === 'gioca' && styles.labelActive]}
          >
            {t('schede.gioca')}
          </Text>
        </TouchableOpacity>

        {/* Leghe Tab */}
        <TouchableOpacity
          style={styles.tab}
          onPress={async () => {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onNavigateToLeghe?.();
          }}
          activeOpacity={0.7}
          disabled={!onNavigateToLeghe}
        >
          {activeTab === 'leghe' && <View style={styles.activeIndicator} />}
          <View style={styles.iconContainer}>
            <Ionicons
              name="people"
              size={isSmallScreen ? 20 : 24}
              color={activeTab === 'leghe' ? '#6f49ff' : '#6B7280'}
            />
          </View>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
            maxFontSizeMultiplier={1.3}
            style={[styles.label, activeTab === 'leghe' && styles.labelActive]}
          >
            {t('schede.leghe')}
          </Text>
        </TouchableOpacity>

        {/* Profilo Tab */}
        <TouchableOpacity
          style={styles.tab}
          onPress={async () => {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onNavigateToProfile();
          }}
          activeOpacity={0.7}
        >
          {activeTab === 'profilo' && <View style={styles.activeIndicator} />}
          <View style={styles.iconContainer}>
            <Ionicons
              name="person"
              size={isSmallScreen ? 20 : 24}
              color={activeTab === 'profilo' ? '#6f49ff' : '#6B7280'}
            />
          </View>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
            maxFontSizeMultiplier={1.3}
            style={[styles.label, activeTab === 'profilo' && styles.labelActive]}
          >
            {t('schede.profilo')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
    zIndex: 100,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: isSmallScreen ? 8 : 12,
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#6f49ff',
  },
  iconContainer: {
    marginBottom: isSmallScreen ? 2 : 4,
  },
  // Con il testo di sistema ingrandito "Risultati" e "Profilo" si tagliavano
  // (feedback dei tester, 25/11): una riga sola che si rimpicciolisce se non
  // ci sta, e un tetto all'ingrandimento.
  label: {
    fontSize: isSmallScreen ? 11 : 12,
    color: '#000000',
    paddingHorizontal: 2,
  },
  labelActive: {
    color: '#6f49ff',
    fontWeight: '500',
  },
});
