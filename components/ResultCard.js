import { StyleSheet, Text, View } from "react-native";

export default function ResultCard({ combustivel, porcentagem }) {

    return (
        <View style={styles.card}>
            <Text style={styles.text1}>Abasteça com: {combustivel}</Text>
            <Text style={styles.text2}>O etanol está custando {porcentagem}% da gasolina</Text>
        </View>
    );
};

const styles = new StyleSheet.create({
    card: {
        marginTop: 30,
        width: 270,
        height: 140,
        backgroundColor: '#255bb3',
        borderRadius: 8,
    },
    text1: {
        color: 'white',
        paddingTop: 10,
        paddingLeft: 10,
        fontSize: 19,
        marginBottom: 30,
    },
    text2: {
        color: 'white',
        paddingTop: 10,
        paddingLeft: 10,
        fontSize: 19,
    }
});