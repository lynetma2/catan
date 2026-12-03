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

export interface Player {
    id: string;
    name: string;
    color: string;
    resources: Resource[];
    devCards: DevelopmentCardInternal[]
    victoryPoints: number;
}

export interface DevelopmentCardId {
    type: DevelopmentCardType;
    uid: string;
    playableThisTurn: boolean;
}

export interface DevelopmentCardInternal {
    type: DevelopmentCardType;
    uid: string;
    purchasedOnTurn: number;
}

export type BuildTarget =
    | { kind: BuildTargetKind.Vertex; vertex: Vertex }
    | { kind: BuildTargetKind.Edge; edge: Edge }
    | { kind: BuildTargetKind.Hex; hex: Hex };

export interface PlacedPiece {
    playerId: string;
    pieceType: PieceType;
}

export interface PlacementState {
    vertices: { vertex: Vertex; piece: PlacedPiece }[];
    edges: { edge: Edge; piece: PlacedPiece }[];
}

export type PortResource = ResourceType | 'any';

interface BaseTile {
    hex: Hex;
    hasRobber: boolean;
}

export interface LandTile extends BaseTile {
    kind: TileKind.Land;
    type: LandTileType;
    number: number;
}

export interface DesertTile extends BaseTile {
    kind: TileKind.Desert;
    type: TileType.Desert;
}

export interface SeaTile extends BaseTile {
    kind: TileKind.Sea;
    type: TileType.Sea;
    isPort: boolean;
    portType: PortResource | null; // Prevents accidental 'desert' or 'sea' ports!
    portFacing: number | null;
}

export type Tile = LandTile | DesertTile | SeaTile;

export interface HexGridState {
    tiles: Tile[];
}

export interface TileSnapshot {
    hex: Hex;
    kind: TileKind;
    type: TileType;
    number: number | null;
    hasRobber: boolean;
    isPort: boolean;
    portType: PortResource | null;
    portFacing: number | null;
}

export interface PlacementSnapshot {
    roads: { edge: Edge; playerId: string }[];
    settlements: { vertex: Vertex; playerId: string }[];
    cities: { vertex: Vertex; playerId: string }[];
}

export interface PlayerSnapshot {
    id: string;
    name: string;
    color: string;
    resources: Resource[];
    devCards: DevCardSnapshot[];
    victoryPoints: number;
    resCardCount: number;
    devCardCount: number;
    hasLongestRoad: boolean;
    hasLargestArmy: boolean;
    knightsUsed: number;
    longestRoadLength: number;
}

export interface DevCardSnapshot {
    uid: string;
    type: DevelopmentCardType;
    purchasedOnTurn: number;
}

export interface GameSnapshot {
    players: PlayerSnapshot[];
    tiles: TileSnapshot[];
    placements: PlacementSnapshot;
    currentPhase: GamePhase;
    currentPlayerId: string;
    turnNumber: number;
    activeTradeOffers: TradeOfferDTO[];
    diceRoll?: { values: [number, number] };
    activeFlowState: FlowState | null;
}

export interface DiscardSession {
    mustDiscard: boolean;
    discardAmount: number;
}

export interface StealSession {
    isActive: boolean;
    retrievingPlayerId: string;
    candidates: string[];
}

export const TileToResourceMap: Record<LandTileType, ResourceType> = {
    [TileType.Forest]: ResourceType.Lumber,
    [TileType.Hills]: ResourceType.Brick,
    [TileType.Pasture]: ResourceType.Wool,
    [TileType.Fields]: ResourceType.Grain,
    [TileType.Mountains]: ResourceType.Ore,
};

export interface DiscardFlowState {
    type: "discard";
    requiredDiscards: Record<string, number>;
}

export interface StealFlowState {
    type: "steal";
    retrievingPlayerId: string;
    candidates: string[];
}

export interface RoadBuildingFlowState {
    type: "roadBuilding";
    roadsPlaced: number;
    roadsRequired: number;
}

export type FlowState = DiscardFlowState | StealFlowState | RoadBuildingFlowState;

export interface EndGamePlayerSummary {
    id: string;
    name: string;
    color: string;
    victoryPoints: number;
    hasLongestRoad: boolean;
    hasLargestArmy: boolean;
}

export interface EndGameSummary {
    winnerId: string;
    players: EndGamePlayerSummary[];
}