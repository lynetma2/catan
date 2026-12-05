export interface Player {
    id: string;
    name: string;
    color: string;
    resources: Resource[];
    devCards: DevelopmentCardInternal[]
    victoryPoints: number;
}

export interface DevelopmentCardId {
    type: DevelopmentCardType;
    uid: string;
    playableThisTurn: boolean;
}

export interface DevelopmentCardInternal {
    type: DevelopmentCardType;
    uid: string;
    purchasedOnTurn: number;
}