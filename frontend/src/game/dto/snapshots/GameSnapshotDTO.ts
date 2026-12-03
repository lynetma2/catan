import type {PlayerSnapshotDTO} from "./PlayerSnapshotDTO.ts";
import type {TileSnapshotDTO} from "./TileSnapshotDTO.ts";
import type {PlacementSnapshotDTO} from "./PlacementSnapshotDTO.ts";
import type {TradeOfferDTO} from "@/game/dto/trade/TradeOfferDTO.ts";
import type {GamePhase, FlowState} from "@/game/core/types.ts";

export interface GameSnapshotDTO {
    players: PlayerSnapshotDTO[];
    tiles: TileSnapshotDTO[];
    placements: PlacementSnapshotDTO;
    currentPhase: GamePhase;
    currentPlayerId: string;
    turnNumber: number;
    activeTradeOffers: TradeOfferDTO[];
    diceRoll?: { values: [number, number] };
    activeFlowState: FlowState | null;
}