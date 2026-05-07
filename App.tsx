import { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function App() {

  const [agua, setAgua] = useState<number>(0);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [meta] = useState<number>(2500);

  function adicionarAgua(): void {
    setAgua(agua + 250);
  }

  function removerAgua(): void {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }
  function resetarAgua(): void {
    setAgua(0);
  }

  return (

    <View style={[styles.container,
    darkMode ? styles.darkContainer : styles.lightContainer]}>

      <View>
          <Text style= {[styles.titulo1]}>Hidratação App</Text>
      </View>

      <Text style={[styles.titulo, darkMode ? styles.darkText : styles.lightText]}>Controle de Água</Text>
      <Text style={[styles.valor, darkMode ? styles.darkText : styles.lightText, agua >= meta ? styles.metaCumprida : null]}>  {agua} ml/{meta} ml</Text>
      <Button  
        title="Beber Água"
        onPress={adicionarAgua}
        color = {darkMode ? "#f50000" :"#58a3ff"}
      />
      <Button
        title="Remover Água"
        onPress={removerAgua}
        color = {darkMode ? "#f50000" : "#58a3ff"}
      />
      <Button
        title="Resetar Água"
        onPress={resetarAgua}
        color = {darkMode ? "#f50000" : "#58a3ff"}
      />
      <Button
        title="Trocar Modo"
        onPress={() => setDarkMode(!darkMode)}
        color = {darkMode ? "#f50000" : "#58a3ff"}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "#618bff",
    gap: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  titulo1: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  valor: {
    fontSize: 25,
  },
  darkContainer: {
    backgroundColor: '#121212ef',
  },
  lightContainer: {
    backgroundColor: '#6ceefd47',
  },
  darkText: {
    color: '#FFFFFF',
  },
  lightText: {
    color: '#000000',
  },
  metaCumprida: {
    color: "#00ff00",
  },
  darkButton: {
    backgroundColor: "#f50000"
  },
  lightButton: {
    backgroundColor: "#58a3ff",
  },
  darkButtonText: {
    color: "#fff",
  },
  lightButtonText: {
    color: "#ffffff",
  }
});