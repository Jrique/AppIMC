import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  const [peso, setPeso] = useState<string>('');
  const [altura, setAltura] = useState<string>('');
  const [imc, setImc] = useState<number | null>(null);
  const [classificacao, setClassificacao] = useState<string>('');

  const calcularIMC = () => {
    const pesoNum = parseFloat(peso.replace(',', '.'));
    const alturaNum = parseFloat(altura.replace(',', '.'));

    if (pesoNum && alturaNum) {
      const valorImc = pesoNum / (alturaNum * alturaNum);
      setImc(valorImc);
      definirClassificacao(valorImc);
      Keyboard.dismiss();
    } else {
      alert('Por favor, preencha o peso e a altura corretamente.');
    }
  };

  const definirClassificacao = (valor: number) => {
    if (valor < 18.5) {
      setClassificacao('MAGREZA');
    } else if (valor >= 18.5 && valor <= 24.9) {
      setClassificacao('NORMAL');
    } else if (valor >= 25.0 && valor <= 29.9) {
      setClassificacao('SOBREPESO');
    } else if (valor >= 30.0 && valor <= 39.9) {
      setClassificacao('OBESIDADE');
    } else {
      setClassificacao('OBESIDADE GRAVE');
    }
  };

  const getCorResultado = () => {
    switch (classificacao) {
      case 'MAGREZA': return '#F59E0B';
      case 'NORMAL': return '#10B981';
      case 'SOBREPESO': return '#F59E0B';
      case 'OBESIDADE': return '#EF4444';
      case 'OBESIDADE GRAVE': return '#991B1B';
      default: return '#009688';
    }
  };

  const limparCampos = () => {
    setPeso('');
    setAltura('');
    setImc(null);
    setClassificacao('');
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={estilos.safeArea}>
        <View style={estilos.container}>
          
          <View style={estilos.header}>
            <Text style={estilos.title}>Calculadora de IMC</Text>
            <Text style={estilos.subtitle}>Descubra o seu índice de massa corporal</Text>
          </View>

          <View style={estilos.card}>
            <Text style={estilos.label}>Peso (kg)</Text>
            <TextInput
              style={estilos.input}
              placeholder="Ex: 70.5"
              placeholderTextColor="#A0AEC0"
              keyboardType="numeric"
              value={peso}
              onChangeText={setPeso}
            />
            
            <Text style={estilos.label}>Altura (m)</Text>
            <TextInput
              style={estilos.input}
              placeholder="Ex: 1.75"
              placeholderTextColor="#A0AEC0"
              keyboardType="numeric"
              value={altura}
              onChangeText={setAltura}
            />

            <TouchableOpacity style={estilos.button} onPress={calcularIMC} activeOpacity={0.8}>
              <Text style={estilos.buttonText}>CALCULAR</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilos.buttonOutline} onPress={limparCampos} activeOpacity={0.8}>
              <Text style={estilos.buttonOutlineText}>LIMPAR</Text>
            </TouchableOpacity>
          </View>

          {imc && (
            <View style={[estilos.resultCard, { borderColor: getCorResultado() }]}>
              <Text style={estilos.resultTitle}>Seu IMC é</Text>
              <Text style={[estilos.resultValue, { color: getCorResultado() }]}>
                {imc.toFixed(1)}
              </Text>
              <View style={[estilos.badge, { backgroundColor: getCorResultado() }]}>
                <Text style={estilos.badgeText}>{classificacao}</Text>
              </View>
            </View>
          )}

        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#00796B',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#546E7A',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A5568',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#F7FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    color: '#2D3748',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#009688',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#009688',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  buttonOutline: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#CBD5E0',
  },
  buttonOutlineText: {
    color: '#718096',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderLeftWidth: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  resultTitle: {
    fontSize: 16,
    color: '#718096',
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
  resultValue: {
    fontSize: 56,
    fontWeight: '900',
    marginVertical: 8,
  },
  badge: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginTop: 8,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});