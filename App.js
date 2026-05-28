import { StyleSheet, Text, View, Image, TextInput } from 'react-native';
import { useState } from 'react';
import AppButton from './components/AppButton';
import ResultCard from './components/ResultCard';

export default function App() {
    const [gas, setGas] = useState(0);
    const [eta, setEta] = useState(0);
    const [porcentagem, setPorcentagem] = useState(0);
    const [combustivel, setCombustivel] = useState(0);

    function Verificar(){
        const resultado = eta/gas

        if(resultado <= 0.7){
            setCombustivel('ETANOL');
        } else {
            setCombustivel('GASOLINA');
        }

        setPorcentagem((resultado * 100).toFixed(1));
    }

    return ( 
        <View style = { styles.container }>
            <View style = {styles.titulo}>
                <Text style = {styles.tituloTxt}>[ÁLCOOL OU GASOLINA]</Text>
            </View>
            <Image
                source={require('./assets/ipiranga.png')}
                style={styles.logo}
            />
            <View style={styles.preco}>
                <Text style={styles.precoTxt}>Preço do Etanol(R$):</Text>
                <TextInput
                    style={styles.precoInput}
                    placeholder='Digite o preço aqui'
                    onChangeText={setEta}
                    value={eta}
                />
            </View>
            <View style={styles.preco}>
                <Text style={styles.precoTxt}>Preço da Gasolina(R$):</Text>
                <TextInput
                    style={styles.precoInput}
                    placeholder='Digite o preço aqui'
                    onChangeText={setGas}
                    value={gas}
                />
            </View> 
            <AppButton onPress={Verificar}/>
            <ResultCard combustivel={combustivel} porcentagem={porcentagem}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    titulo: {
        backgroundColor: '#255bb3',
        width: '100%',
        height: 75,
        justifyContent: 'center',
    },
    tituloTxt: {
        color: 'white',
        fontSize: 17,
        fontWeight: 'bold',
        alignSelf: 'center',
    },
    logo: {
        height: 110,
        width: 110,
        borderRadius: 15,
        marginTop: 10,
        marginLeft: 10,
        marginBottom: 10,
        alignSelf: 'flex-start'
    },
    preco: {
        marginBottom: 10,
        backgroundColor: '#255bb3',
        width: 270,
        height: 85,
        borderRadius: 10,
        justifyContent: 'flex-start',
    },
    precoTxt: {
        color: 'white',
        fontSize: 17,
        fontWeight: 'bold',
        paddingLeft: 15,
        paddingTop: 8
    },
    precoInput: {
        width: 240,
        padding: 5,
        marginLeft: 15,
        marginTop: 5,
        borderWidth: 1,
        borderRadius: 5,
    }
});