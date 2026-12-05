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