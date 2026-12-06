import {useCallback, useState} from "react";
import {useNavigate, useParams} from "react-router";
import {GameCanvas} from "@/features/game/GameCanvas.tsx";
import {EndScreen} from "@/features/game/EndScreen.tsx";
import {ChatPanel} from "@/features/chat/ChatPanel.tsx";
import type {EndGameSummary} from "@/game/core/types.ts";

export default function GamePage() {
    const {gameId} = useParams<{ gameId: string }>();
    const localPlayerId = sessionStorage.getItem("playerId");
    const navigate = useNavigate();
    const [end, setEnd] = useState<EndGameSummary | null>(null);
    const handleEnd = useCallback((s: EndGameSummary) => setEnd(s), []);
    const handleClose = () => {
        sessionStorage.removeItem("playerId");
        sessionStorage.removeItem("lobbyState");
        localStorage.removeItem("username");
        navigate("/");
    };
    if (!gameId || !localPlayerId) return null;

    return (
        <div style={{display: "flex", gap: 12}}>
            <div style={{width: 1000, height: 1000, position: "relative"}}>
                <GameCanvas gameId={gameId} localPlayerId={localPlayerId} onEndGame={handleEnd}/>
                {end && <EndScreen data={end} localPlayerId={localPlayerId} onClose={handleClose}/>}
            </div>
            <aside style={{width: 320}}>
                <ChatPanel roomId={gameId}/>
            </aside>
        </div>
    );
}