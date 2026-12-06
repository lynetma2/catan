import {HexGrid} from './HexGrid.ts';
import {PlacementMap} from './PlacementMap.ts';
import type {Hex} from "@/game/domain/geometry/Hex.ts";
import {type PlacementState, PieceType, TileKind} from "@/game/domain/index.ts";

export class Board {
    readonly hexGrid: HexGrid;
    readonly placementMap: PlacementMap;

    constructor() {
        this.hexGrid = new HexGrid();
        this.placementMap = new PlacementMap();
    }

    loadFromSnapshot(placements: PlacementState) {
        this.placementMap.clear();
        placements.vertices.forEach(({vertex, piece}) => {
            if (piece.pieceType === PieceType.City) this.placementMap.placeCity(vertex, piece.playerId);
            else this.placementMap.placeSettlement(vertex, piece.playerId);
        });
        placements.edges.forEach(({edge, piece}) => this.placementMap.placeRoad(edge, piece.playerId));
    }

    getValidRobberHexes(): Hex[] {
        return this.hexGrid
            .getAllTiles()
            .filter((tile) =>
                tile.kind !== TileKind.Sea &&
                !tile.hasRobber
            )
            .map(tile => tile.hex);
    }
}