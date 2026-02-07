import { useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

const YOUTUBE_URL = 'https://www.youtube.com/embed/dQw4w9WgXcQ';

export default function ExperienciaScreen() {
    const [loading, setLoading] = useState(true);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mi Experiencia</Text>

            <View style={styles.videoContainer}>
                {Platform.OS === 'web' ? (

                    <iframe
                        src={YOUTUBE_URL}
                        style={{
                            width: '100%',
                            height: '100%',
                            border: 'none',
                            aspectRatio: 16 / 9
                        }}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                ) : (

                    <>
                        {loading && (
                            <View style={styles.placeholder}>
                                <ActivityIndicator size="large" color="#6200ee" />
                                <Text style={styles.placeholderText}>Cargando video...</Text>
                            </View>
                        )}

                        <WebView
                            source={{ uri: YOUTUBE_URL }}
                            onLoadEnd={() => setLoading(false)}
                            javaScriptEnabled
                            style={styles.webview}
                        />
                    </>
                )}
            </View>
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
    videoContainer: {
        height: 220,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#000',
    },
    webview: {
        flex: 1,
    },
    placeholder: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
        zIndex: 1,
    },
    placeholderText: {
        marginTop: 10,
        color: '#fff',
        fontSize: 16,
    },
});
