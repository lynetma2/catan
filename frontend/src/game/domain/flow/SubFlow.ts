export interface DiscardFlow {
    type: "discard";
    requiredDiscards: Record<string, number>;
}

export interface StealFlow {
    type: "steal";
    retrievingPlayerId: string;
    candidates: string[];
}

export interface RoadBuildingFlow {
    type: "roadBuilding";
    roadsPlaced: number;
    roadsRequired: number;
}

export type SubFlow = DiscardFlow | StealFlow | RoadBuildingFlow;