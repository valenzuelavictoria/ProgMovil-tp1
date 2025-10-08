import React, { useState } from 'react';
import { Pressable, SafeAreaView, Text, View } from 'react-native';
import CounterScreen from './src/screens/CounterScreen';
import TodoScreen from './src/screens/TodoScreen';

export default function App() {
  const [screen, setScreen] = useState('counter');

  return (
    <SafeAreaView style={{flex:1}}>
      <View style={{flexDirection:'row', justifyContent:'space-around', padding:10}}>
        <Pressable onPress={() => setScreen('counter')}><Text>Contador</Text></Pressable>
        <Pressable onPress={() => setScreen('todo')}><Text>To-Do</Text></Pressable>
      </View>
      {screen === 'counter' ? <CounterScreen/> : <TodoScreen/>}
    </SafeAreaView>
  );
}
