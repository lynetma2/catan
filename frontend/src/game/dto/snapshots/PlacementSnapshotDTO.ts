import type {Edge} from "@/game/domain/geometry/Edge.ts";
import type {Vertex} from "@/game/domain/geometry/Vertex.ts";

export interface PlacementSnapshotDTO {
    roads: { edge: Edge; playerId: string }[];
    settlements: { vertex: Vertex; playerId: string }[];
    cities: { vertex: Vertex; playerId: string }[];
}