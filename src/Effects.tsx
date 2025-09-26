import { useState, useEffect } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const [lastMessage, setLastMessage] = useState<number | null>(null);

    useEffect(() => {
        setLastMessage(-1);
        const callback = (message: number) => {
            setLastMessage(message);
        };
        subscribe(props.sourceId, callback);
        return () => {
            unsubscribe(props.sourceId, callback);
        };
    }, [props.sourceId]);
    const sourceName = props.sourceId;
    return (
        <div>
            {sourceName}: {lastMessage}
        </div>
    );
}
