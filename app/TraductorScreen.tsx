import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

function numeroALetras(num: number): string {
    if (num < 1 || num > 1000) return 'Número fuera de rango';

    const unidades = [
        '', 'uno', 'dos', 'tres', 'cuatro', 'cinco',
        'seis', 'siete', 'ocho', 'nueve'
    ];

    const especiales = [
        'diez', 'once', 'doce', 'trece', 'catorce',
        'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'
    ];

    const decenas = [
        '', '', 'veinte', 'treinta', 'cuarenta',
        'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'
    ];

    const centenas = [
        '', 'ciento', 'doscientos', 'trescientos',
        'cuatrocientos', 'quinientos', 'seiscientos',
        'setecientos', 'ochocientos', 'novecientos'
    ];

    if (num === 1000) return 'mil';
    if (num === 100) return 'cien';

    let letras = '';

    const c = Math.floor(num / 100);
    const d = Math.floor((num % 100) / 10);
    const u = num % 10;

    if (c > 0) letras += centenas[c] + ' ';

    if (d === 1) {
        letras += especiales[u];
    } else if (d === 2 && u > 0) {
        letras += 'veinti' + unidades[u];
    } else {
        if (d > 1) letras += decenas[d];
        if (u > 0) letras += (d > 1 ? ' y ' : '') + unidades[u];
    }

    return letras.trim();
}

export default function TraductorScreen() {
    const [numero, setNumero] = useState('');
    const [resultado, setResultado] = useState('');

    const traducir = () => {
        const n = Number(numero);

        if (isNaN(n) || n < 1 || n > 1000) {
            setResultado('Ingresa un número válido del 1 al 1000');
            return;
        }

        setResultado(numeroALetras(n));
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Traductor de Números</Text>

            <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="Ingresa un número (1 - 1000)"
                value={numero}
                onChangeText={setNumero}
            />

            <TouchableOpacity style={styles.button} onPress={traducir}>
                <Text style={styles.buttonText}>Traducir</Text>
            </TouchableOpacity>

            {resultado !== '' && (
                <Text style={styles.result}>{resultado}</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        fontSize: 18,
        marginBottom: 15,
    },
    button: {
        backgroundColor: '#6200ee',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    result: {
        marginTop: 20,
        fontSize: 20,
        textAlign: 'center',
        color: '#333',
        textTransform: 'capitalize'
    },
});
