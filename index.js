import { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [result, setResult] = useState(null);
  const [gate, setGate] = useState('AND');

  const settings = {
    AND: { w1: 1.5, w2: 1.5, b: -2.5, color: '#FF5733' },
    OR:  { w1: 2.0, w2: 2.0, b: -1.0, color: '#33FF57' },
    NOT: { w1: -2.0, b: 1.0, color: '#3357FF' }
  };

  const predict = (a, b = 0) => {
    const s = settings[gate];
    const z = (s.w1 * a) + (gate === 'NOT' ? 0 : s.w2 * b) + s.b;
    const activation = 1 / (1 + Math.exp(-z));
    setResult(activation > 0.5 ? 1 : 0);
  };

  const renderInputButtons = () => {
    const inputs = gate === 'NOT' ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
    
    return (
      <View style={styles.inputGrid}>
        {inputs.map((vals, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.inputButton} 
            onPress={() => predict(...vals)}
          >
            <Text style={styles.inputButtonText}>
              {vals.length > 1 ? `${vals[0]} & ${vals[1]}` : vals[0]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.mainTitle}>AI Logic Simulator</Text>
      
      {/* Gate Selector */}
      <View style={styles.selectorContainer}>
        {Object.keys(settings).map((g) => (
          <TouchableOpacity 
            key={g} 
            onPress={() => {setGate(g); setResult(null);}}
            style={[styles.gateTab, gate === g && { backgroundColor: settings[g].color }]}
          >
            <Text style={[styles.gateTabText, gate === g && { color: '#000' }]}>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Logic Card */}
      <View style={styles.card}>
        <Text style={[styles.cardTitle, { color: settings[gate].color }]}>{gate} GATE</Text>
        <Text style={styles.cardSub}>Select inputs to see the AI prediction</Text>
        
        {renderInputButtons()}

        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>OUTPUT</Text>
          <Text style={[styles.resultValue, { color: settings[gate].color }]}>
            {result !== null ? result : '?'}
          </Text>
        </View>
      </View>

      <View style={styles.mathNote}>
        <Text style={styles.mathText}>W1: {settings[gate].w1} | Bias: {settings[gate].b}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', alignItems: 'center', padding: 20 },
  mainTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginTop: 40, marginBottom: 20 },
  selectorContainer: { flexDirection: 'row', backgroundColor: '#1E1E1E', borderRadius: 12, padding: 5, marginBottom: 30 },
  gateTab: { paddingVertical: 10, paddingHorizontal: 25, borderRadius: 8 },
  gateTabText: { color: '#888', fontWeight: 'bold' },
  card: { width: '100%', backgroundColor: '#1E1E1E', borderRadius: 20, padding: 20, alignItems: 'center', elevation: 10 },
  cardTitle: { fontSize: 24, fontWeight: 'bold', letterSpacing: 2 },
  cardSub: { color: '#666', marginBottom: 20, fontSize: 14 },
  inputGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  inputButton: { backgroundColor: '#333', paddingVertical: 15, paddingHorizontal: 20, borderRadius: 10, minWidth: '40%', alignItems: 'center' },
  inputButtonText: { color: '#fff', fontSize: 18, fontWeight: '500' },
  resultContainer: { marginTop: 30, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#333', width: '100%', paddingTop: 20 },
  resultLabel: { color: '#666', fontSize: 12, letterSpacing: 2 },
  resultValue: { fontSize: 72, fontWeight: 'bold' },
  mathNote: { marginTop: 20 },
  mathText: { color: '#444', fontSize: 12, fontStyle: 'italic' }
});