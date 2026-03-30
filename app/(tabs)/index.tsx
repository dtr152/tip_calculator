//Title: TipCalculator//
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

//export default function - cross platform component//
export default function TipCalculator() {
  //creating changeable state variables for bill amount, tip percentage, and number of people//
  const [billAmount, setBillAmount] = useState('');
  const [tipPercent, setTipPercent] = useState(10);
  const [numPeople, setNumPeople] = useState(1);
  const bill = parseFloat(billAmount) || 0;
  const tipAmount = (bill * tipPercent) / 100;
  const totalBill = bill + tipAmount;
  const perPerson = totalBill / numPeople;
  let str = '€';
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tip Calculator</Text>
      <TextInput style={styles.input}
        value={billAmount}
        onChangeText={setBillAmount}
        placeholder="Enter bill amount"
        keyboardType="numeric"
      />
      <Text style={styles.label}>Select Tip</Text>
      <View style={styles.buttonRow}>
        {/*tip buttons for 10%, 15%, 20%, and 25%*/}
        {/*TouchableOpacity is used to create buttons that can be pressed, and the style changes based on whether the tip percentage is selected or not*/}
        <TouchableOpacity 
          style={tipPercent === 10 ? styles.tipSelected : styles.tipButton}
          onPress={() => setTipPercent(10)}>
          <Text style={tipPercent === 10 ? styles.tipButtonText : styles.tipButtonText}>10%</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={tipPercent === 15 ? styles.tipSelected : styles.tipButton}
          onPress={() => setTipPercent(15)}>
          <Text style={tipPercent === 15 ? styles.tipButtonText : styles.tipButtonText}>15%</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={tipPercent === 20 ? styles.tipSelected : styles.tipButton}
          onPress={() => setTipPercent(20)}>
          <Text style={tipPercent === 20 ? styles.tipButtonText : styles.tipButtonText}>20%</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={tipPercent === 25 ? styles.tipSelected : styles.tipButton}
          onPress={() => setTipPercent(25)}>
          <Text style={tipPercent === 25 ? styles.tipButtonText : styles.tipButtonText}>25%</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Tip selected: {tipPercent}%</Text>
      </View>
      <Text style={styles.label}>Number of people</Text>
      <TextInput style={styles.input}
        value={String(numPeople)}
        onChangeText={(value) => setNumPeople(value)}
        placeholder="Enter number of people"
        keyboardType="numeric"
      />
      <Text style={styles.resultText}>Tip amount: {str} {tipAmount.toFixed(2)}</Text>
      <Text style={styles.resultText}>Total bill: {str} {totalBill.toFixed(2)}</Text>
      <Text style={styles.resultText}>Per person: {str} {perPerson.toFixed(2)}</Text>
    </View>
  );
}

//styling for the app//
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 24,
  },
  label: {
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    width: '20%',
  },
  tipButton: {
    color: '#ffffff',
    fontSize: 16,
    padding: 10,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  buttonRow: {
    flexDirection: 'row', //arranges the tip buttons in a row//
    gap: 10,
    marginTop: 8,
    marginBottom: 8,
},
  tipButtonText: {
  color: '#ffffff',
  fontSize: 16,
  fontWeight: 'bold',
  textAlign: 'center',
  },
  tipSelected: {
    color: '#e94560',
    fontSize: 16,
    fontWeight: 'bold',
    padding: 10,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
    backgroundColor: '#e94560',
    borderWidth: 1,
    borderColor: '#e94560',
  },
  resultText: {
    color: '#ffffff',
    fontSize: 18,
    marginTop: 12,
  },
});