import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import MyButton from './components/MyButton';

export default function App() {
  const [counter, setCounter] = useState(0);
  const aumentar = () => {
    setCounter(counter + 1);
  }
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.numeroPrincipal}>{counter}</Text>
      <MyButton
        label='reiniciar'
        position='left'
        onPress={aumentar}
        onLongPress={() => setCounter(0)}

      />
      <MyButton
        label='reiniciar'
        position='left'
        onLongPress={()=> setCounter(0)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5706daff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numeroPrincipal: {
    color: '#2ea50d',
    fontSize: 140,
    fontWeight: '300',
    marginBottom: 80,
  },
});
