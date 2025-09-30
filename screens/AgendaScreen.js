// screens/AgendaScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Modal, TextInput, Button } from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function AgendaScreen() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [appointments, setAppointments] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('');

  const onDayPress = (day) => {
    setSelectedDate(day.dateString);
  };

  const addAppointment = () => {
    if (!selectedDate || !newTitle || !newTime) {
      alert('Preencha todos os campos!');
      return;
    }

    const dayAppointments = appointments[selectedDate] || [];
    const updatedAppointments = {
      ...appointments,
      [selectedDate]: [...dayAppointments, { titulo: newTitle, hora: newTime }],
    };
    setAppointments(updatedAppointments);
    setModalVisible(false);
    setNewTitle('');
    setNewTime('');
  };

  const renderItem = ({ item }) => (
    <View style={styles.appointmentItem}>
      <Text style={styles.appointmentTime}>{item.hora}</Text>
      <Text style={styles.appointmentTitle}>{item.titulo}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Calendar
        onDayPress={onDayPress}
        markedDates={{
          ...Object.keys(appointments).reduce((acc, date) => {
            acc[date] = { marked: true, dotColor: '#2D6A9F' };
            return acc;
          }, {}),
          ...(selectedDate ? { [selectedDate]: { selected: true, selectedColor: '#2D6A9F' } } : {}),
        }}
      />

      <Text style={styles.selectedDateText}>
        {selectedDate ? `Compromissos de ${selectedDate}` : 'Selecione uma data'}
      </Text>

      <FlatList
        data={selectedDate && appointments[selectedDate] ? appointments[selectedDate] : []}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum compromisso</Text>}
      />

      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>Adicionar Compromisso</Text>
      </TouchableOpacity>

      {/* Modal para novo compromisso */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Novo Compromisso</Text>

            <TextInput
              placeholder="Título"
              placeholderTextColor="#888"
              style={styles.input}
              value={newTitle}
              onChangeText={setNewTitle}
            />
            <TextInput
              placeholder="Hora (ex: 14:00)"
              placeholderTextColor="#888"
              style={styles.input}
              value={newTime}
              onChangeText={setNewTime}
            />

            <View style={styles.modalButtons}>
              <Button title="Cancelar" onPress={() => setModalVisible(false)} color="#888" />
              <Button title="Salvar" onPress={addAppointment} color="#2D6A9F" />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 10 },
  selectedDateText: { color: '#fff', fontSize: 16, marginVertical: 10, textAlign: 'center' },
  appointmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1c1e',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  appointmentTime: { color: '#2D6A9F', fontWeight: 'bold', marginRight: 10 },
  appointmentTitle: { color: '#fff' },
  emptyText: { color: '#888', textAlign: 'center', marginTop: 20 },
  addButton: {
    backgroundColor: '#2D6A9F',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.6)' },
  modalContent: { backgroundColor: '#1c1c1e', margin: 20, padding: 20, borderRadius: 10 },
  modalTitle: { color: '#fff', fontSize: 18, marginBottom: 15, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 8,
    padding: 10,
    color: '#fff',
    backgroundColor: '#000',
    marginBottom: 10,
  },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
});
