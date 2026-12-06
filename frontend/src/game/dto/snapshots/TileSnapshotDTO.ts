import type {Hex} from "@/game/domain/geometry/Hex.ts";
import type {TileKind, TileType, PortResource} from "@/game/core/types.ts";

export interface TileSnapshotDTO {
    hex: Hex;
    kind: TileKind;
    type: TileType;
    number: number | null;
    hasRobber: boolean;
    isPort: boolean;
    portType: PortResource | null;
    portFacing: number | null;
}