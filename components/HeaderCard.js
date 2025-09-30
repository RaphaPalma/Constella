import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function HeaderCard({ 
  date = '17 de Julho, Quinta',
  temperature = '24°C',
  weatherIcon = '☀️',
  appointmentsCount = 3,
  onPressViewAll
}) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.dateText}>{date}</Text>
        <View style={styles.tempRow}>
          <Text style={styles.weatherEmoji}>{weatherIcon}</Text>
          <Text style={styles.tempText}>{temperature}</Text>
        </View>
      </View>

      <View style={styles.right}>
        <Text style={styles.appointmentsText}>{appointmentsCount} compromissos</Text>
        <TouchableOpacity onPress={onPressViewAll}>
          <Text style={styles.viewAllText}>Ver todos</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    height: 120,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  left: {
    flex: 3,
    justifyContent: 'center',
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dateText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  weatherEmoji: {
    fontSize: 18,
    marginRight: 6,
    color: '#fff',
  },
  tempText: {
    color: '#fff',
    fontSize: 16,
  },
  right: {
    flex: 2,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  appointmentsText: {
    color: '#fff',
    fontSize: 16,
  },
  viewAllText: {
    color: '#1E90FF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
});
