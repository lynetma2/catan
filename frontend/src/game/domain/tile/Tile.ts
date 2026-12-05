import type {Hex} from "@/game/domain/geometry/Hex.ts";
import { TileType, TileKind, type LandTileType } from "@/game/domain/vocabulary/TileType.ts";
import { ResourceType } from "@/game/domain/vocabulary/ResourceType.ts";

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

export const TileToResourceMap: Record<LandTileType, ResourceType> = {
    [TileType.Forest]: ResourceType.Lumber,
    [TileType.Hills]: ResourceType.Brick,
    [TileType.Pasture]: ResourceType.Wool,
    [TileType.Fields]: ResourceType.Grain,
    [TileType.Mountains]: ResourceType.Ore,
};