import React, { useState } from 'react';
import {View,Text, TextInput,Button,Image,Alert,StyleSheet} from 'react-native';

export default function App() {
  const [gasolina, setGasolina] = useState('');
  const [alcool, setAlcool] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    // Validação de campos vazios
    if (!gasolina.trim() || !alcool.trim()) { /* trim remove os espaços em branco no inicio e no fim*/
      Alert.alert(
        'Erro',
        'Preencha todos os campos.',
        [{ text: 'OK' }],
        { cancelable: true }
      );
      return;
    }

    // Conversão (suporte a vírgula)
    const valorGasolina = parseFloat(gasolina.replace(',', '.')); //parcefloat converte srting em decimal
    const valorAlcool = parseFloat(alcool.replace(',', '.'));

    // Validação numérica
    if (isNaN(valorGasolina) || isNaN(valorAlcool)) {
      Alert.alert(
        'Erro',
        'Digite valores numéricos válidos.',
        [{ text: 'OK' }],
        { cancelable: true }
      );
      return;
    }

    // Evitar divisão por zero
    if (valorGasolina === 0) {
      Alert.alert(
        'Erro',
        'O preço da gasolina não pode ser zero.',
        [{ text: 'OK' }],
        { cancelable: true }
      );
      return;
    }

    // Regra dos 70%
    const relacao = valorAlcool / valorGasolina;

    if (relacao < 0.7) {
      setResultado('Abasteça com Álcool');
    } else {
      setResultado('Abasteça com Gasolina');
    }
  };

  return (
    <View style={styles.container}>

      {/* Logo */}
      <Image
        source={require('./assets/logo.png')} style={styles.logo} resizeMode="contain"
      />

      {/* Entrada Gasolina */}
      <TextInput
        style={styles.input}
        placeholder="Preço da Gasolina (R$)"
        keyboardType="numeric"
        value={gasolina}
        onChangeText={setGasolina}
      />

      {/* Entrada Álcool */}
      <TextInput
        style={styles.input}
        placeholder="Preço do Álcool (R$)"
        keyboardType="numeric"
        value={alcool}
        onChangeText={setAlcool}
      />

      {/* Botão */}
      <View style={styles.button}>
        <Button title="Calcular" onPress={calcular} />
      </View>

      {/* Resultado */}
      {resultado !== '' && (
        <Text style={styles.resultado}>{resultado}</Text>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  button: {
    width: '100%',
    marginBottom: 20,
  },
  resultado: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});