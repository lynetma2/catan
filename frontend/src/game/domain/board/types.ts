import { BuildTargetKind } from "@/game/domain/vocabulary/BuildTargetKind.ts";
import { PieceType } from "@/game/domain/vocabulary/PieceType.ts";
export type { Tile as Tile } from "@/game/domain/tile/Tile.ts";
import type { Vertex } from "@/game/domain/geometry/Vertex.ts";
import type { Edge } from "@/game/domain/geometry/Edge.ts";
import type { Hex } from "@/game/domain/geometry/Hex.ts";
import type { Tile } from "@/game/domain/tile/Tile.ts";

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

export interface HexGridState {
    tiles: Tile[];
}