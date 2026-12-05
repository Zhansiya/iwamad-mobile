import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';

export default function AccountScreen() {
    const { user, status } = useAuth();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    async function handleLogOut() {
        setError('');
        setBusy(true);
        try {
            await signOutUser();
        } catch {
            setError('Could not sign out. Try again');
        } finally {
            setBusy(false);
        }
    }

    if (status === 'loading') {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" />
                <Text style={styles.text}>Checking sign-in</Text>
                <StatusBar style="auto" />
            </View>
        );
    }

    if (!user) {
        return <Redirect href="/login" />;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Account</Text>

            <Text style={styles.label}>Signed in as {user.email}</Text>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable
                onPress={handleLogOut}
                disabled={busy}
                style={[styles.button, busy && styles.disabled]}
            >
                <Text style={styles.buttonText}>Sign out</Text>
            </Pressable>

            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },

    text: {
        fontSize: 32,
    },

    label: {
        fontSize: 20,
        marginTop: 10,
    },

    error: {
        marginTop: 10,
        fontSize: 16,
        color: 'red',
    },

    button: {
        minHeight: 44,
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },

    buttonText: {
        fontSize: 20,
    },

    disabled: {
        opacity: 0.5,
    },
});