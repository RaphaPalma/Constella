import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Telas internas
import HomeScreen from '../screens/HomeScreen';
import VisualRoutineScreen from '../screens/VisualRoutineScreen';
import RegistroComportamentoScreen from '../screens/RegistroComportamentoScreen';
import AgendaScreen from '../screens/AgendaScreen';
import MedicationScreen from '../screens/MedicationScreen';

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="VisualRoutine" component={VisualRoutineScreen} />
      <Stack.Screen name="RegistroComportamento" component={RegistroComportamentoScreen} />
      <Stack.Screen name="AgendaScreen" component={AgendaScreen} />
      <Stack.Screen name="MedicationScreen" component={MedicationScreen} />
    </Stack.Navigator>
  );
}
