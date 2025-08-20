import { View, Text, StyleSheet } from "react-native";

export default function Card(props) {
    return (
        <View>
            <Image style={styles.img} source={require('../../assets/icon.png')}/>
            <Text style={styles.title}>{props.title}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 30

    }
})
