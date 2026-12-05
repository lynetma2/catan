import type {Hex} from "@/game/domain/geometry/Hex.ts";
import type {Vertex} from "@/game/domain/geometry/Vertex.ts";
import type {Edge} from "@/game/domain/geometry/Edge.ts";
import type {TradeOfferDTO} from "../hud/panels/tradeOffer/types";
import { ResourceType } from "@/game/domain/vocabulary/ResourceType.ts";
export { ResourceType };
import { PieceType } from "@/game/domain/vocabulary/PieceType.ts";
export { PieceType };
import { BuildTargetKind } from "@/game/domain/vocabulary/BuildTargetKind.ts";
export { BuildTargetKind };
import { TileType, TileKind, type LandTileType } from "@/game/domain/vocabulary/TileType.ts";
export { TileType, TileKind, type LandTileType };
import { GamePhase } from "@/game/domain/vocabulary/GamePhase.ts";
export { GamePhase };
import { DevelopmentCardType } from "@/game/domain/vocabulary/DevelopmentCardType.ts";
export { DevelopmentCardType };
import type { Resource } from "@/game/domain/player/Resource.ts";
export type { Resource };
export type { GameSnapshotDTO as GameSnapshot } from "@/game/dto/snapshots/GameSnapshotDTO.ts";
export type { PlayerSnapshotDTO as PlayerSnapshot } from "@/game/dto/snapshots/PlayerSnapshotDTO.ts";
export type { TileSnapshotDTO as TileSnapshot } from "@/game/dto/snapshots/TileSnapshotDTO.ts";
export type { PlacementSnapshotDTO as PlacementSnapshot } from "@/game/dto/snapshots/PlacementSnapshotDTO.ts";
export type { DevCardSnapshotDTO as DevCardSnapshot } from "@/game/dto/snapshots/DevCardSnapshotDTO.ts";
export type { EndGameSummaryDTO as EndGameSummary } from "@/game/dto/snapshots/EndGameSummaryDTO.ts";
export type { EndGamePlayerSummaryDTO as EndGamePlayerSummary } from "@/game/dto/snapshots/EndGamePlayerSummaryDTO.ts";
export type { PortResource as PortResource } from "@/game/domain/tile/Tile.ts";
export type { BaseTile as BaseTile } from "@/game/domain/tile/Tile.ts";
export type { LandTile as LandTile } from "@/game/domain/tile/Tile.ts";
export type { DesertTile as DesertTile } from "@/game/domain/tile/Tile.ts";
export type { SeaTile as SeaTile } from "@/game/domain/tile/Tile.ts";
export type { Tile as Tile } from "@/game/domain/tile/Tile.ts";
export type { TileToResourceMap as TileToResourceMap } from "@/game/domain/tile/Tile.ts";
export type { Player as Player } from "@/game/domain/player/Player.ts";
export type { DevelopmentCardId as DevelopmentCardId } from "@/game/domain/player/Player.ts";
export type { DevelopmentCardInternal as DevelopmentCardInternal } from "@/game/domain/player/Player.ts";
export type { DiscardFlowState as DiscardFlowState } from "@/game/domain/flow/FlowState.ts";
export type { StealFlowState as StealFlowState } from "@/game/domain/flow/FlowState.ts";
export type { RoadBuildingFlowState as RoadBuildingFlowState } from "@/game/domain/flow/FlowState.ts";
export type { FlowState as FlowState } from "@/game/domain/flow/FlowState.ts";
export type { BuildTarget as BuildTarget } from "@/game/domain/board/types.ts";
export type { PlacedPiece as PlacedPiece } from "@/game/domain/board/types.ts";
export type { PlacementState as PlacementState } from "@/game/domain/board/types.ts";
export type { HexGridState as HexGridState } from "@/game/domain/board/types.ts";

export interface DiscardSession {
    mustDiscard: boolean;
    discardAmount: number;
}

export interface StealSession {
    isActive: boolean;
    retrievingPlayerId: string;
    candidates: string[];
}

