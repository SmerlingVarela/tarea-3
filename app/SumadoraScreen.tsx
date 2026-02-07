import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SumadoraScreen() {
    const [numero1, setNumero1] = useState('');
    const [numero2, setNumero2] = useState('');
    const [resultado, setResultado] = useState<number | null>(null);

    const sumarNumeros = () => {
        const num1 = parseFloat(numero1);
        const num2 = parseFloat(numero2);

        if (isNaN(num1) || isNaN(num2)) {
            alert('Por favor ingresa números válidos');
            return;
        }

        const suma = num1 + num2;
        setResultado(suma);
    };

    const limpiar = () => {
        setNumero1('');
        setNumero2('');
        setResultado(null);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Sumadora de Números</Text>
                <Text style={styles.subtitle}>Ingresa dos números para sumarlos</Text>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Primer número:</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ingresa el primer número"
                        keyboardType="numeric"
                        value={numero1}
                        onChangeText={setNumero1}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Segundo número:</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ingresa el segundo número"
                        keyboardType="numeric"
                        value={numero2}
                        onChangeText={setNumero2}
                    />
                </View>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={[styles.button, styles.calculateButton]}
                        onPress={sumarNumeros}
                    >
                        <Text style={styles.buttonText}>Sumar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, styles.clearButton]}
                        onPress={limpiar}
                    >
                        <Text style={styles.buttonText}>Limpiar</Text>
                    </TouchableOpacity>
                </View>

                {resultado !== null && (
                    <View style={styles.resultContainer}>
                        <Text style={styles.resultLabel}>Resultado:</Text>
                        <Text style={styles.resultValue}>{resultado}</Text>
                        <View style={styles.operationContainer}>
                            <Text style={styles.operationText}>
                                {numero1} + {numero2} = {resultado}
                            </Text>
                        </View>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#4CAF50',
        borderRadius: 10,
        padding: 15,
        fontSize: 18,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    button: {
        flex: 1,
        padding: 15,
        borderRadius: 10,
        marginHorizontal: 5,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    calculateButton: {
        backgroundColor: '#4CAF50',
    },
    clearButton: {
        backgroundColor: '#f44336',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    resultContainer: {
        marginTop: 30,
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 15,
        borderWidth: 3,
        borderColor: '#4CAF50',
        alignItems: 'center',
    },
    resultLabel: {
        fontSize: 18,
        color: '#666',
        marginBottom: 10,
    },
    resultValue: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    operationContainer: {
        marginTop: 15,
        padding: 10,
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
    },
    operationText: {
        fontSize: 20,
        color: '#333',
        fontWeight: '600',
    },
});