// world/types.ts
import type {HexGridState, PlacementState} from "@/game/core/types.ts";
import type {BuildHoverState} from "@/game/core/hover/BuildHoverSystem.ts";
import type {RobberHoverState} from "@/game/core/hover/RobberHoverSystem.ts";

export interface WorldState {
    buildHover: BuildHoverState;
    robberHover: RobberHoverState;
    placements: PlacementState;
    tiles:      HexGridState;
}