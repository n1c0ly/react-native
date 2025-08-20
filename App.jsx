import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Image, SafeAreaView, Pressable, TouchableOpacity, View } from 'react-native';
import Card from './src/components/Card.jsx';
import Button from './src/components/Button.jsx';
// import Login from './src/pages/login';

export default function App() {
  return (
    <SafeAreaView style={style.container}>

      <StatusBar hidden />
      {/* <Login /> */}
      {/* <Card /> */}
      <Button label="Cadastro"/>
      <Button label="Login"/>
    </SafeAreaView>
  );
}
const style = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#ffe6a7",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }
})



