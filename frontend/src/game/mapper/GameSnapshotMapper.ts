import {TileKind, TileType, type LandTileType} from "@/game/domain/vocabulary/TileType.ts";
import type {Tile} from "@/game/domain/tile/Tile.ts";
import type {TileSnapshotDTO} from "@/game/dto/snapshots/TileSnapshotDTO.ts";
import type {PlacementSnapshotDTO} from "@/game/dto/snapshots/PlacementSnapshotDTO.ts";
import { PieceType } from "@/game/domain/vocabulary/PieceType.ts";
import type { PlacementState } from "@/game/domain/board/types.ts";

export function tileFromSnapshot(s: TileSnapshotDTO): Tile {
    const base = {hex: s.hex, hasRobber: s.hasRobber};
    switch (s.kind) {
        case TileKind.Land:
            return {...base, kind: TileKind.Land, type: s.type as LandTileType, number: s.number!};
        case TileKind.Desert:
            return {...base, kind: TileKind.Desert, type: TileType.Desert};
        case TileKind.Sea:
            return {
                ...base,
                kind: TileKind.Sea,
                type: TileType.Sea,
                isPort: s.isPort,
                portType: s.portType,
                portFacing: s.portFacing
            };
    }
}

export const tilesFromSnapshot = (l: TileSnapshotDTO[]): Tile[] => l.map(tileFromSnapshot);

export function placementsFromSnapshot(p: PlacementSnapshotDTO): PlacementState {
    return {
        vertices: [
            ...p.settlements.map(s => ({
                vertex: s.vertex,
                piece: {playerId: s.playerId, pieceType: PieceType.Settlement}
            })),
            ...p.cities.map(c => ({vertex: c.vertex, piece: {playerId: c.playerId, pieceType: PieceType.City}})),
        ],
        edges: p.roads.map(r => ({edge: r.edge, piece: {playerId: r.playerId, pieceType: PieceType.Road}})),
    };
}