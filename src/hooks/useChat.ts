import { useEffect, useState, useRef } from 'react';
import { ChatMessage, subscribeToChat, DEVICE_ID } from '../lib/chat';
import { notifyNewMessage } from '../lib/notifications';

export function useChat(eventId: number, eventTitle: string) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [status, setStatus] = useState<'connecting' | 'live' | 'error'>('connecting');
    const seenIds = useRef<Set<string> | null>(null);

    useEffect(() => {
        seenIds.current = null;
        setStatus('connecting');
        setMessages([]);

        const unsubscribe = subscribeToChat(
            eventId,
            (newMessages) => {
                if (!seenIds.current) {
                    seenIds.current = new Set(
                        newMessages.map((msg) => msg.id)
                    );
                }

                const unseenMessages = newMessages.filter(
                    (msg) => !seenIds.current!.has(msg.id)
                );

                unseenMessages.forEach((msg) => {
                    seenIds.current!.add(msg.id);

                    if (msg.deviceId !== DEVICE_ID) {
                        notifyNewMessage(eventTitle, msg).catch((error) => {
                            console.error('Failed to send notification:', error);
                        });
                    }
                });

                setMessages(newMessages);
                setStatus('live');
            },
            () => {
                setStatus('error');
            },
        );

        return unsubscribe;
    }, [eventId, eventTitle]);

    return { messages, status };
}