import type {EndGamePlayerSummaryDTO} from "./EndGamePlayerSummaryDTO.ts";

export interface EndGameSummaryDTO {
    winnerId: string;
    players: EndGamePlayerSummaryDTO[];
}