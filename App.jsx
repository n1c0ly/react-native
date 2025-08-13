import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Image, SafeAreaView, Pressable, TouchableOpacity, View} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={style.container}>
  
        <StatusBar hidden/>
        <Image style={style.img} source={require('./assets/daisy2.jpg')}/>
        <Text style={style.title}>Hello, world!</Text>
          <View  style={style.line}>
        <Pressable style={({pressed}) => [style.btn, pressed && style.pressed]}>
          <Text>
            Cadastro
          </Text>
        </Pressable>

        <TouchableOpacity style={style.btn} activeOpacity={0.1}>
            <Text>
            Login
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: "#ffe6a7",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',

  }, title: {
    fontSize: 50,
    color: '#e09f3e',
    paddingTop: 20,
     paddingBottom: 20
  },
  img: {
    width: 200,
    borderRadius: 12,
    height: 200
  },
  btn: {
    width: '45%',
    height: 50,
    borderRadius: 12,
    borderWidth: 2,
   margin:5,
   borderColor: '#e09f3e',
display: 'flex',
alignItems: 'center',
justifyContent: 'center' 
 },

 pressed:{
  backgroundColor: '#fff3b0'
 },
  line: {
    display: 'flex',
    flexDirection: 'row'
  }
})