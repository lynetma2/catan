// events/GameEventTypes.ts

import {
    type BuildTarget,
    GamePhase,
    type GameSnapshot,
    type PieceType,
    type PlayerSnapshot,
    type Resource
} from "@/game/core/types.ts";
import type {Hex} from "@/game/domain/geometry/Hex.ts";
import type {TradeOfferPanelData} from "@/game/hud/panels/tradeOffer/types.ts";
import type {EventBus} from "@/shared/events/EventBus.ts"; // Adjust path as needed

export enum BuildRejectionReason {
    NOT_YOUR_TURN = 'NOT_YOUR_TURN',
    WRONG_PHASE = 'WRONG_PHASE',
    INSUFFICIENT_RESOURCES = 'INSUFFICIENT_RESOURCES',
    SPOT_OCCUPIED = 'SPOT_OCCUPIED',
    NO_ADJACENT_ROAD = 'NO_ADJACENT_ROAD',
    DISTANCE_RULE_VIOLATED = 'DISTANCE_RULE_VIOLATED',
    NO_SETTLEMENT_TO_UPGRADE = 'NO_SETTLEMENT_TO_UPGRADE',
    INVALID_LOCATION = 'INVALID_LOCATION',
}