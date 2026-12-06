import type {DevelopmentCardType} from "@/game/domain/vocabulary/DevelopmentCardType.ts";

export interface DevCardSnapshotDTO {
    uid: string;
    type: DevelopmentCardType;
    purchasedOnTurn: number;
}