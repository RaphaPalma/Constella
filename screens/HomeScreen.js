import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import HeaderCard from '../components/HeaderCard';

const HEADER_HEIGHT = 60;
const STATUSBAR_HEIGHT = Platform.OS === 'android' ? StatusBar.currentHeight : 0;
const TOTAL_HEADER_HEIGHT = HEADER_HEIGHT + STATUSBAR_HEIGHT;

export default function HomeScreen() {
  const navigation = useNavigation();

  const cards = [
    { title: 'Agenda', icon: 'calendar-outline' },
    { title: 'Rotina Visual', icon: 'images-outline' },
    { title: 'Medicação', icon: 'school-outline' },
    { title: 'Registro de Comportamento', icon: 'document-text-outline' },
  ];

  const date = '06 de Setembro, Sábado';
  const temperature = '19°C';
  const weatherIcon = '☀️';
  const appointmentsCount = 3;

  function handleViewAll() {
    console.log('Ver todos os compromissos clicado');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Constela</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={[styles.scrollContent, { marginTop: TOTAL_HEADER_HEIGHT }]}>
        <View style={{ marginTop: 10 }}>
          <HeaderCard
            date={date}
            temperature={temperature}
            weatherIcon={weatherIcon}
            appointmentsCount={appointmentsCount}
            onPressViewAll={handleViewAll}
          />
        </View>

        <View style={styles.cardGrid}>
          {cards.map((card, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              onPress={() => {
                if (card.title === 'Rotina Visual') {
                  navigation.navigate('VisualRoutine');
                } else if (card.title === 'Registro de Comportamento') {
                  navigation.navigate('RegistroComportamento');
                   } else if (card.title === 'Agenda') {
          navigation.navigate('AgendaScreen');
            } else if (card.title === 'Medicação') {
          navigation.navigate('MedicationScreen');
                }
              }}
            >
              <Ionicons name={card.icon} size={28} color="white" />
              <Text style={styles.cardText}>{card.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: TOTAL_HEADER_HEIGHT,
    backgroundColor: '#000',
    zIndex: 10,
  },
  headerContent: {
    height: HEADER_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#fff',
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    height: 160,
    backgroundColor: '#1c1c1e',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    justifyContent: 'space-between',
  },
  cardText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Roboto_400Regular',
  },
});
