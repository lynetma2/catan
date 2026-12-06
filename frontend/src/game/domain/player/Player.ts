import type { Resource } from "@/game/domain/player/Resource.ts";
import type { DevelopmentCardType } from "@/game/domain/vocabulary/DevelopmentCardType.ts";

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