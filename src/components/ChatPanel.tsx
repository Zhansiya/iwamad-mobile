import { useState, useEffect } from 'react';
import { View, TextInput, Text, Pressable } from 'react-native';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';
import { useAuth } from '../context/AuthContext';
import { router } from 'expo-router';

type Props = {
    eventId: number;
    eventTitle: string;
};

export function ChatPanel({ eventId, eventTitle }: Props) {
    const { messages, status } = useChat(eventId, eventTitle);
    const [text, setText] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        askNotificationPermission().catch(console.error);
    }, []);

    return (
        <View style={{ padding: 10 }}>
            <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                marginBottom: 10
            }}>
                Live chat
            </Text>

            {user ? (
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 10
                }}>
                    <TextInput
                        style={{
                            flex: 1,
                            borderWidth: 1,
                            borderColor: '#ccc',
                            padding: 5,
                            marginRight: 5
                        }}
                        value={text}
                        onChangeText={setText}
                        placeholder="Write a message"
                        maxLength={200}
                    />

                    <Pressable
                        disabled={!text.trim()}
                        onPress={async () => {
                            if (text.trim()) {
                                try {
                                    await sendMessage(eventId, text.trim());
                                    setText('');
                                } catch (error) {
                                    console.error(error);
                                }
                            }
                        }}
                        style={{
                            backgroundColor: '#007bff',
                            padding: 10,
                            borderRadius: 5,
                            minHeight: 44,
                            justifyContent: 'center',
                            opacity: text.trim() ? 1 : 0.5
                        }}
                    >
                        <Text style={{ color: 'white' }}>Send</Text>
                    </Pressable>
                </View>
            ) : (
                <Pressable
                    onPress={() => router.push('/login')}
                    style={{
                        backgroundColor: '#007bff',
                        padding: 10,
                        borderRadius: 5,
                        minHeight: 44,
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginBottom: 10
                    }}>
                    <Text style={{ color: 'white' }}>Sign in to chat</Text>
                </Pressable>
            )}
            <View style={{ marginBottom: 10 }}>
                {status === 'connecting' && (
                    <Text>Connecting</Text>
                )}

                {status === 'error' && (
                    <Text style={{ color: 'red' }}>
                        Chat unavailable
                    </Text>
                )}

                {status === 'live' && messages.length === 0 && (
                    <Text>No messages yet</Text>
                )}

                {status === 'live' &&
                    [...messages].reverse().map((msg) => (
                        <View key={msg.id} style={{ marginBottom: 5 }}>
                            <Text>
                                <Text style={{ fontWeight: 'bold' }}>
                                    {msg.author}:
                                </Text>
                                {' '}{msg.text}
                            </Text>
                        </View>
                    ))
                }
            </View>
        </View>
    );
}