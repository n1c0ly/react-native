import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,  Image,} from 'react-native';

export default function App() {
  return (
    <View style={{
      flex: 1,
      display: 'flex',
      justifyContent:'center',
      alignItems: 'center'
    }}>
      <Text>
        <Image source={{uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/132.png'}}/>

        Não sei o que colocar aqui 
      </Text>
    </View>
  );
}
