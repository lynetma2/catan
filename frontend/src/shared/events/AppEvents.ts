import {LobbyActionEvents} from "@/events/lobby/LobbyActionEvents";

import {LobbyServerEvents} from "@/events/lobby/LobbyServerEvents";
import type {GameActionEventMap} from "@/game/events/action/GameActionEvents.ts";
import type {GameUiEventMap} from "@/game/events/intent/GameIntentEvents.ts";
import type {GameServerEventMap} from "@/game/events/server/GameServerEvents.ts";

export const AppEvents = {
    action: {
        lobby: LobbyActionEvents,
    },
    server: {
        lobby: LobbyServerEvents,
    },
} as const;

export type GameEventMap =
    & GameActionEventMap
    & GameUiEventMap
    & GameServerEventMap;