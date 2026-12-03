import type {Resource} from "@/game/domain/player/Resource.ts";
import type {ResourceType} from "@/game/domain/vocabulary/ResourceType.ts";

export interface TradeOfferDTO {
    tradeOfferId: string;
    tradeOwnerId: string;
    wantedResources: ResourceType[];
    offeredResources: Resource[];
    playerResponses: TradePlayerResponse[];
}

export interface TradePlayerResponse {
    playerId: string;
    response: TradeOfferResponseKind;
}

export enum TradeOfferResponseKind {
    Accept = "accept",
    Decline = "decline",
    NoAnswer = "noAnswer"
}