import React, { useState } from 'react';
import { SafeAreaView } from 'react-native';
import Counter from '../components/Counter';

export default function CounterScreen() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));

  return (
    <SafeAreaView style={{flex:1}}>
      <Counter count={count} setCount={setCount} theme={theme} toggleTheme={toggleTheme} />
    </SafeAreaView>
  );
}
