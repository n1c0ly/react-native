import { Modal, Text, TouchableOpacity, StyleSheet, View } from "react-native";

export default function BasicModal ({visible, onClose}){
    return(
        
        <Modal visible ={visible} animationType="slide">
            <Text>Teste</Text>
            <TouchableOpacity style={style.btn} onPress={onClose}>
                <Text>
                    Fechar
                </Text>
            </TouchableOpacity>
        </Modal>
      
    )
}

const style = StyleSheet.create({

  btn: {
    flex: 1,
    backgroundColor: "#afa6f6",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },

})
