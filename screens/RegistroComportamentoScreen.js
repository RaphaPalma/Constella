import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, StyleSheet, Alert, Linking } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';

export default function RegistroComportamentoScreen() {
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [respostas, setRespostas] = useState({
    sono: '',
    alimentacao: '',
    medicacao: '',
    humor: '',
    observacoes: '',
  });

  const opcoes = {
    sono: ['Dormiu pouco', 'Dormiu bem', 'Dormiu mais que o normal'],
    alimentacao: ['Comeu bem', 'Recusou comida', 'Alimentou-se parcialmente'],
    medicacao: ['Sim', 'Não', 'Parcialmente'],
    humor: ['Calmo', 'Agitado', 'Irritado', 'Feliz'],
  };

  const handleChange = (campo, valor) => {
    setRespostas({ ...respostas, [campo]: valor });
  };

  const enviarParaWhatsapp = () => {
    const dataFormatada = format(date, 'dd/MM/yyyy');
    const resumo = `
🧠 *Resumo do Comportamento - ${dataFormatada}*

🛏️ *Noite de sono:* ${respostas.sono || 'Não informado'}
🍽️ *Alimentação da manhã:* ${respostas.alimentacao || 'Não informado'}
💊 *Medicações:* ${respostas.medicacao || 'Não informado'}
🙂 *Humor:* ${respostas.humor || 'Não informado'}
📝 *Observações:* ${respostas.observacoes || 'Nenhuma'}

Enviado pelo app Constela.
    `;

    const mensagemCodificada = encodeURIComponent(resumo);
    const url = `https://wa.me/?text=${mensagemCodificada}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Erro', 'Não foi possível abrir o WhatsApp.');
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Registro de Comportamento</Text>

      {/* Data */}
      <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.dateButton}>
        <Text style={styles.dateText}>📅 {format(date, 'dd/MM/yyyy')}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}

      {/* Perguntas com opções */}
      {Object.entries(opcoes).map(([campo, valores]) => (
        <View key={campo} style={styles.perguntaContainer}>
          <Text style={styles.pergunta}>{perguntaTexto(campo)}</Text>
          <View style={styles.opcoesContainer}>
            {valores.map((opcao) => (
              <TouchableOpacity
                key={opcao}
                style={[
                  styles.botaoOpcao,
                  respostas[campo] === opcao && styles.opcaoSelecionada,
                ]}
                onPress={() => handleChange(campo, opcao)}
              >
                <Text style={styles.textoOpcao}>{opcao}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      {/* Campo de texto livre */}
      <Text style={styles.pergunta}>📝 Informações adicionais:</Text>
      <TextInput
        style={styles.textInput}
        multiline
        placeholder="Escreva aqui..."
        value={respostas.observacoes}
        onChangeText={(texto) => handleChange('observacoes', texto)}
      />

      {/* Botão enviar */}
      <TouchableOpacity style={styles.enviarButton} onPress={enviarParaWhatsapp}>
        <Text style={styles.enviarButtonText}>Enviar via WhatsApp</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function perguntaTexto(campo) {
  switch (campo) {
    case 'sono': return '🛏️ Como foi a noite de sono?';
    case 'alimentacao': return '🍽️ Como foi a alimentação da manhã?';
    case 'medicacao': return '💊 Tomou as medicações do dia?';
    case 'humor': return '🙂 Como está o humor?';
    default: return '';
  }
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 60,
    backgroundColor: '#F8F9FA',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#0D47A1',
  },
  dateButton: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  dateText: {
    fontSize: 16,
    color: '#0D47A1',
  },
  perguntaContainer: {
    marginBottom: 20,
  },
  pergunta: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  opcoesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  botaoOpcao: {
    backgroundColor: '#E0E0E0',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginRight: 10,
    marginBottom: 10,
  },
  opcaoSelecionada: {
    backgroundColor: '#64B5F6',
  },
  textoOpcao: {
    fontSize: 14,
    color: '#000',
  },
  textInput: {
    backgroundColor: '#FFF',
    borderColor: '#CCC',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  enviarButton: {
    backgroundColor: '#43A047',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  enviarButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
