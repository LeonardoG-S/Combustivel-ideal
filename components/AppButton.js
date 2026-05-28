import { StyleSheet, Text, Button, View } from "react-native";

export default function AppButton({ onPress }) {
    return (
        <View style={styles.botao}>
            <Button
                title="VERIFICAR VANTAGEM"
                color={'#44cf38'}
                onPress={onPress}
            />
        </View>
    );
};

const styles = new StyleSheet.create({
    botao: {
        width: 270,
    }
});