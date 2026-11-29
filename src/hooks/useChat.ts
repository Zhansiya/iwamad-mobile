import { useEffect, useState } from 'react';
import { ChatMessage, subscribeToChat } from '../lib/chat';

export function useChat(eventId: number, eventTitle: string) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [status, setStatus] = useState<'connecting' | 'live' | 'error'>('connecting');

    useEffect(() => {
        setStatus('connecting');
        setMessages([]);

        const unsubscribe = subscribeToChat(
            eventId,
            (newMessages) => {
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