import { useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function TablaMultiplicarScreen() {
    const [numero, setNumero] = useState('');
    const [tabla, setTabla] = useState<number[]>([]);

    const generarTabla = () => {
        const n = Number(numero);

        if (isNaN(n)) {
            setTabla([]);
            return;
        }

        const resultados = Array.from({ length: 13 }, (_, i) => n * (i + 1));
        setTabla(resultados);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tabla de Multiplicar</Text>

            <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="Ingresa un número"
                value={numero}
                onChangeText={() => {
                    setNumero(numero);
                }}
            />

            <TouchableOpacity style={styles.button} onPress={generarTabla}>
                <Text style={styles.buttonText}>Generar tabla</Text>
            </TouchableOpacity>

            <FlatList
                data={tabla}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <View style={styles.row}>
                        <Text style={styles.rowText}>
                            {numero} × {index + 1} = {item}
                        </Text>
                    </View>
                )}
                style={{ marginTop: 20 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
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
    row: {
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderColor: '#eee',
    },
    rowText: {
        fontSize: 18,
        textAlign: 'center',
    },
});
function useEffect(arg0: () => void, arg1: string[]) {
    throw new Error('Function not implemented.');
}

