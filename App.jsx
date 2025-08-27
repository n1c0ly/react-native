import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Image, SafeAreaView, Pressable, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import BasicModal from './src/components/BasicModal';
export default function App() {
  const[open, setOpen] = useState(false)

  

  return (
    <SafeAreaView style={style.container}>

      <StatusBar hidden />
      <Text>Utilizando hooks e modal</Text>
      <TouchableOpacity onPress={() => setOpen (!open)}>
        <Text>Handle</Text>
      </TouchableOpacity>
      <BasicModal visible={open} onClose={()=> setOpen(false)}></BasicModal>
      {/* {
      open ? <Text>True</Text> : <Text>False</Text>
        // open && <Text>True</Text> 
     
      } */}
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



