import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function MedicationsScreen() {
  const [medications, setMedications] = useState([]);
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadMedications();
  }, []);

  const loadMedications = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('@medications');
      if (jsonValue != null) {
        setMedications(JSON.parse(jsonValue));
      }
    } catch (e) {
      console.log('Erro ao carregar medicações', e);
    }
  };

  const saveMedications = async (newMeds) => {
    try {
      await AsyncStorage.setItem('@medications', JSON.stringify(newMeds));
      setMedications(newMeds);
    } catch (e) {
      console.log('Erro ao salvar medicações', e);
    }
  };

  const scheduleNotification = async (medicationName, date) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Hora da medicação',
        body: `Tomar ${medicationName}`,
      },
      trigger: date,
    });
  };

  const handleSave = async () => {
    if (!name || !dosage) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    if (editingId) {
      // Editando medicação existente
      const updatedMeds = medications.map((med) =>
        med.id === editingId ? { ...med, name, dosage, time: time.toISOString(), status: 'pendente' } : med
      );
      await saveMedications(updatedMeds);
      scheduleNotification(name, time);
      setEditingId(null);
    } else {
      // Adicionando nova medicação
      const newMedication = {
        id: Date.now().toString(),
        name,
        dosage,
        time: time.toISOString(),
        status: 'pendente',
      };
      const updatedMeds = [...medications, newMedication];
      await saveMedications(updatedMeds);
      scheduleNotification(name, time);
    }

    setName('');
    setDosage('');
    setTime(new Date());
  };

  const handleEdit = (med) => {
    setName(med.name);
    setDosage(med.dosage);
    setTime(new Date(med.time));
    setEditingId(med.id);
  };

  const handleDelete = async (id) => {
    Alert.alert('Confirmar', 'Deseja realmente excluir?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          const updatedMeds = medications.filter((med) => med.id !== id);
          await saveMedications(updatedMeds);
        },
      },
    ]);
  };

  const markTaken = async (id) => {
    const updatedMeds = medications.map((med) =>
      med.id === id ? { ...med, status: '✅ Tomada' } : med
    );
    await saveMedications(updatedMeds);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Medicações</Text>

      {/* Formulário */}
      <View style={styles.form}>
        <TextInput
          placeholder="Nome do medicamento"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <TextInput
          placeholder="Dosagem (ex: 5 ml, 1 comprimido)"
          value={dosage}
          onChangeText={setDosage}
          style={styles.input}
        />

        <TouchableOpacity onPress={() => setShowPicker(true)} style={styles.button}>
          <Text style={styles.buttonText}>Escolher horário</Text>
        </TouchableOpacity>
        {showPicker && (
          <DateTimePicker
            value={time}
            mode="time"
            display="default"
            onChange={(event, selectedTime) => {
              setShowPicker(false);
              if (selectedTime) setTime(selectedTime);
            }}
          />
        )}

        <TouchableOpacity style={[styles.button, { backgroundColor: '#000000' }]} onPress={handleSave}>
          <Text style={styles.buttonText}>{editingId ? 'Salvar alterações' : 'Adicionar Medicação'}</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de medicações */}
      <FlatList
        data={medications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.medItem}>
            <Text style={styles.medText}>{item.name} - {item.dosage}</Text>
            <Text>Horário: {new Date(item.time).toLocaleTimeString()}</Text>
            <Text>Status: {item.status}</Text>

            <View style={{ flexDirection: 'row', marginTop: 8, flexWrap: 'wrap' }}>
              {item.status === 'pendente' && (
                <TouchableOpacity style={[styles.smallButton, { backgroundColor: '#000000' }]} onPress={() => markTaken(item.id)}>
                  <Text style={styles.smallButtonText}>Tomada</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity style={[styles.smallButton, { backgroundColor: '#000000' }]} onPress={() => handleEdit(item)}>
                <Text style={styles.smallButtonText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.smallButton, { backgroundColor: '#dc3545' }]} onPress={() => handleDelete(item.id)}>
                <Text style={styles.smallButtonText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  form: { marginBottom: 24 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8, borderRadius: 4 },
  button: { backgroundColor: '#007AFF', padding: 12, borderRadius: 6, marginBottom: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  medItem: { padding: 12, backgroundColor: '#fff', marginBottom: 12, borderRadius: 6 },
  medText: { fontWeight: 'bold', fontSize: 16 },
  smallButton: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 4, marginRight: 8, marginBottom: 4 },
  smallButtonText: { color: '#fff', fontWeight: 'bold' },
});
