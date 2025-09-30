import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  Modal,
  Alert,
  SafeAreaView,
  Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import DraggableFlatList from "react-native-draggable-flatlist";
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function VisualRoutineScreen() {
  const [cards, setCards] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [activityName, setActivityName] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    loadCards();
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permissão negada',
        'Você precisa permitir acesso à galeria para selecionar imagens.'
      );
    }
  };

  const loadCards = async () => {
    try {
      const data = await AsyncStorage.getItem('@cards');
      if (data) setCards(JSON.parse(data));
    } catch (error) {
      Alert.alert('Erro ao carregar dados.');
    }
  };

  const saveCards = async (newCards) => {
    try {
      setCards(newCards);
      await AsyncStorage.setItem('@cards', JSON.stringify(newCards));
    } catch (error) {
      Alert.alert('Erro ao salvar dados.');
    }
  };

  const resetForm = () => {
    setActivityName('');
    setImageUri(null);
    setEditIndex(null);
  };

  const openModal = (index = null) => {
    if (index !== null) {
      setActivityName(cards[index].title);
      setImageUri(cards[index].image);
      setEditIndex(index);
    } else {
      resetForm();
    }
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!activityName) {
      Alert.alert('Por favor, informe o nome da atividade.');
      return;
    }

    const newCard = { title: activityName, image: imageUri };
    const updatedCards =
      editIndex !== null
        ? [...cards.slice(0, editIndex), newCard, ...cards.slice(editIndex + 1)]
        : [...cards, newCard];

    saveCards(updatedCards);
    setModalVisible(false);
    resetForm();
  };

  const handleDelete = (index) => {
    const updatedCards = cards.filter((_, i) => i !== index);
    saveCards(updatedCards);
  };

  const moveCardUp = (index) => {
    if (index === 0) return;
    const updated = [...cards];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    saveCards(updated);
  };

  const moveCardDown = (index) => {
    if (index === cards.length - 1) return;
    const updated = [...cards];
    [updated[index + 1], updated[index]] = [updated[index], updated[index + 1]];
    saveCards(updated);
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== 'granted') {
      Alert.alert('Permissão necessária para acessar a galeria.');
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Erro ao acessar a galeria.');
    }
  };

  return (

    <View style={styles.container}>
      <Text style={styles.title}>Minha Rotina</Text>

      <ScrollView contentContainerStyle={styles.cardContainer}>
        {cards.map((card, index) => (
          <View key={index} style={styles.card}>
            {card.image ? (
              <Image source={{ uri: card.image }} style={styles.cardImage} />
            ) : (
              <View style={[styles.cardImage, styles.placeholder]}>
                <Text style={styles.placeholderText}>Sem imagem</Text>
              </View>
            )}
            <Text style={styles.cardText}>{card.title}</Text>

            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.actionButton} onPress={() => openModal(index)}>
                <Text style={styles.editText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={() => handleDelete(index)}>
                <Text style={styles.editText}>Excluir</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.moveActions}>
              <TouchableOpacity style={styles.moveButton} onPress={() => moveCardUp(index)}>
                <Text style={styles.moveText}>🔼 Subir</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.moveButton} onPress={() => moveCardDown(index)}>
                <Text style={styles.moveText}>🔽 Descer</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.addButton} onPress={() => openModal()}>
        <Text style={styles.addButtonText}>+ Nova Atividade</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editIndex !== null ? 'Editar Atividade' : 'Nova Atividade'}
            </Text>

            <Text style={styles.label}>Nome da atividade</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Banho, Café da manhã..."
              value={activityName}
              onChangeText={setActivityName}
            />

            <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
              <Text style={styles.imageButtonText}>Selecionar Imagem</Text>
            </TouchableOpacity>

            {imageUri && <Image source={{ uri: imageUri }} style={styles.previewImage} />}

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.buttonText}>Salvar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setModalVisible(false);
                  resetForm();
                }}
              >
                <Text style={styles.buttonText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#222',
  },
  cardContainer: {
    paddingBottom: 100,
  },
  card: {
    backgroundColor: '#d2cfcfff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    resizeMode: 'contain',
    backgroundColor: '#fff',
  },
  placeholder: {
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#555',
    fontSize: 16,
  },
  cardText: {
    fontSize: 20,
    fontStyle: "bold",
    marginTop: 10,
    color: '#333',
    textAlign: `center`
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  actionButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#007bff',
  },

  editText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',

  },
  deleteText: {
    color: '#dc3545',
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#007bff',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 30,
    elevation: 5,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#000000aa',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#222',
  },
  label: {
    marginBottom: 5,
    fontSize: 14,
    color: '#444',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  imageButton: {
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  imageButtonText: {
    color: '#fff',
    textAlign: 'center',
  },
  previewImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 10,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  saveButton: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    padding: 12,
    borderRadius: 8,
    flex: 1,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
  },

  moveActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },

  moveButton: {
    borderWidth: 1,
    borderColor: '#007bff',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  moveText: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: '600',
  },

});



