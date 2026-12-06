import {DOT_SEPARATOR, UI} from "@/shared/events/RootEventNamespaces.ts";
import type {EventUnion} from "@/shared/events/EventTypes.ts";
import {GAME_NAMESPACE} from "@/game/events/GameNamespace.ts";
import type {PieceType} from "@/game/core/types.ts";

export const GAME_UI = `${UI}${DOT_SEPARATOR}${GAME_NAMESPACE}${DOT_SEPARATOR}` as const;
export const BUILD_GAME_UI = `${GAME_UI}build` as const;
export const PANEL_GAME_UI = `${GAME_UI}panel` as const;
export const TRADE_GAME_UI = `${GAME_UI}trade` as const;
export const RESOURCE_SELECTION_GAME_UI = `${GAME_UI}resourceSelection` as const;

export const GameIntentEvents = {
    state: `${GAME_UI}state`,
    toast: `${GAME_UI}toast`,
    panel: {
        open: `${PANEL_GAME_UI}open`,
        close: `${PANEL_GAME_UI}close`,
    },
    build: {
        enter: `${BUILD_GAME_UI}enter`,
        exit: `${BUILD_GAME_UI}exit`,
        place: `${BUILD_GAME_UI}place`,
    },
    trade: {
        start: `${TRADE_GAME_UI}start`,
        end: `${TRADE_GAME_UI}end`,
        cancel: `${TRADE_GAME_UI}cancel`,
    },
    resourceSelection: {
        start: `${RESOURCE_SELECTION_GAME_UI}start`,
        end: `${RESOURCE_SELECTION_GAME_UI}end`,
        cancel: `${RESOURCE_SELECTION_GAME_UI}cancel`,
    }
} as const;

// Flat event map – each leaf event name maps to its payload type
export interface GameUiEventMap {
    [GameIntentEvents.state]: Record<never, never>;
    [GameIntentEvents.toast]: { message: string, kind: 'error' | 'info' | 'success' };
    [GameIntentEvents.panel.open]: { panel: 'trade' | 'build' | 'dev-cards'};
    [GameIntentEvents.panel.close]: { panel: 'trade' | 'build' | 'dev-cards'};
    [GameIntentEvents.build.enter]: { pieceType: PieceType};
    [GameIntentEvents.build.exit]: Record<never, never>;
    [GameIntentEvents.trade.start]: { initialSelection: string };
    [GameIntentEvents.trade.end]: Record<never, never>;
    [GameIntentEvents.trade.cancel]: Record<never, never>;
    [GameIntentEvents.resourceSelection.start]: { requiredCount: number, usedCardId: string };
    [GameIntentEvents.resourceSelection.end]: Record<never, never>;
    [GameIntentEvents.resourceSelection.cancel]: Record<never, never>;
}

export type GameUiEvent = EventUnion<GameUiEventMap>;

export const GameUiEventCreators = {
    state() {
        return {
            type: GameIntentEvents.state,
            payload: undefined,
        }
    },
    tradeStart(initialSelection: string) {
        return {
            type: GameIntentEvents.trade.start,
            payload: {
                initialSelection: initialSelection
            },
        }
    },
    tradeCancel() {
        return {
            type: GameIntentEvents.trade.cancel,
            payload: {},
        }
    },
    resourceSelectionStart(requiredCount: number, usedCardId: string) {
        return {
            type: GameIntentEvents.resourceSelection.start,
            payload: {
                requiredCount: requiredCount,
                usedCardId: usedCardId
            }
        }
    },
    resourceSelectionCancel() {
        return {
            type: GameIntentEvents.resourceSelection.cancel,
            payload: {}
        }
    }
} as const;