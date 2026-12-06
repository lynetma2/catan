import { useEffect, useRef } from "react";
import { Game } from "@/game/core/Game.ts";
import { useWebSocket } from "@/shared/ws/WebSocketContext.ts";
import { GameServerEvents } from "@/game/events/server/GameServerEvents.ts";
import { GameActionEvents } from "@/game/events/action/GameActionEvents.ts";
import { GamePhase, type GameSnapshot, type EndGameSummary } from "@/game/core/types.ts";
import type { GameEventMap } from "@/shared/events/AppEvents.ts";

interface Props {
    gameId: string;
    localPlayerId: string;
    onEndGame: (summary: EndGameSummary) => void;
}

export function GameCanvas({ gameId, localPlayerId, onEndGame }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const ws = useWebSocket();
    const requestedRef = useRef(false);
    const onEndRef = useRef(onEndGame);
    onEndRef.current = onEndGame;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const game = new Game(canvas, ws, gameId, localPlayerId);
        game.start();
        const bus = game.getEventBus();

        const requestEnd = () => {
            if (requestedRef.current) return;
            requestedRef.current = true;
            bus.emit({ type: GameActionEvents.endSummary, payload: {} });
        };
        const onPhase = (p: { phase: GamePhase }) => { if (p.phase === GamePhase.End) requestEnd(); };
        const onFull = (p: { snapshot: GameSnapshot }) => { if (p.snapshot.currentPhase === GamePhase.End) requestEnd(); };
        const onEnd = (p: GameEventMap[typeof GameServerEvents.state.end.success]) => onEndRef.current(p.endSummary);

        bus.on(GameServerEvents.state.phase.change.success, onPhase);
        bus.on(GameServerEvents.state.full.success, onFull);
        bus.on(GameServerEvents.state.end.success, onEnd);
        return () => {
            bus.off(GameServerEvents.state.phase.change.success, onPhase);
            bus.off(GameServerEvents.state.full.success, onFull);
            bus.off(GameServerEvents.state.end.success, onEnd);
            game.destroy();
        };
    }, [gameId, localPlayerId, ws]);

    return <canvas tabIndex={0} ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />;
}