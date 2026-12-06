import type {Resource} from "@/game/domain/player/Resource.ts";
import type {DevCardSnapshotDTO} from "./DevCardSnapshotDTO.ts";

export interface PlayerSnapshotDTO {
    id: string;
    name: string;
    color: string;
    resources: Resource[];
    devCards: DevCardSnapshotDTO[];
    victoryPoints: number;
    resCardCount: number;
    devCardCount: number;
    hasLongestRoad: boolean;
    hasLargestArmy: boolean;
    knightsUsed: number;
    longestRoadLength: number;
}