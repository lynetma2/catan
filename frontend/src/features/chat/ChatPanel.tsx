import { useEffect, useState } from "react";
import { useWebSocket } from "@/shared/ws/WebSocketContext.ts";

interface ChatMessage { id: string; sender: string; text: string; }

export function ChatPanel({ roomId }: { roomId: string }) {
    const ws = useWebSocket();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [draft, setDraft] = useState("");

    useEffect(() => {
        const sub = ws.subscribe(`/topic/game/${roomId}/chat`, (m) => {
            setMessages(prev => [...prev, JSON.parse(m.body) as ChatMessage]);
        });
        return () => { sub?.unsubscribe(); };
    }, [ws, roomId]);

    const send = () => {
        if (!draft.trim()) return;
        ws.sendMessage(`/app/game/${roomId}/chat`, { text: draft });
        setDraft("");
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <div style={{ flex: 1, overflowY: "auto" }}>
                {messages.map(m => <div key={m.id}><b>{m.sender}:</b> {m.text}</div>)}
            </div>
            <div style={{ display: "flex" }}>
                <input value={draft} onChange={e => setDraft(e.target.value)}
                       onKeyDown={e => e.key === "Enter" && send()} />
                <button onClick={send}>Send</button>
            </div>
        </div>
    );
}