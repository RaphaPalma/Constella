// screens/CadastroCriancaScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function CadastroCriancaScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [dataNascimento, setDataNascimento] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const calcularIdade = (data) => {
    if (!data) return null;
    const hoje = new Date();
    let idade = hoje.getFullYear() - data.getFullYear();
    const m = hoje.getMonth() - data.getMonth();
    if (m < 0 || (m === 0 && hoje.getDate() < data.getDate())) {
      idade--;
    }
    return idade;
  };

const handleSubmit = () => {
  if (!nome || !dataNascimento) {
    alert("Por favor, preencha o nome e a data de nascimento.");
    return;
  }

  const idade = calcularIdade(dataNascimento);
  const dadosCrianca = { nome, apelido, dataNascimento, idade };
  console.log("Criança cadastrada:", dadosCrianca);

  // Navega para a Tab Home e reseta a pilha
  navigation.reset({
    index: 0,
    routes: [{ name: "MainTabs" }],
  });
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao Constela ✨</Text>
      <Text style={styles.subtitle}>Vamos começar cadastrando sua criança</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome completo"
        placeholderTextColor="#888"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Apelido (opcional)"
        placeholderTextColor="#888"
        value={apelido}
        onChangeText={setApelido}
      />

      <TouchableOpacity
        style={styles.input}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={{ color: dataNascimento ? "#fff" : "#888" }}>
          {dataNascimento
            ? dataNascimento.toLocaleDateString("pt-BR")
            : "Data de nascimento"}
        </Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={dataNascimento || new Date()}
          mode="date"
          display="spinner"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDataNascimento(selectedDate);
          }}
        />
      )}

      {dataNascimento && (
        <Text style={styles.ageText}>
          Idade: {calcularIdade(dataNascimento)} anos
        </Text>
      )}

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Continuar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 26,
    marginBottom: 10,
    fontFamily: "Roboto_400Regular",
    textAlign: "center",
  },
  subtitle: {
    color: "#aaa",
    fontSize: 16,
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#444",
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    color: "#fff",
    backgroundColor: "#1c1c1e",
  },
  ageText: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#2D6A9F",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
