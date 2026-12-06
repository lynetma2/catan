export interface EndGamePlayerSummaryDTO {
    id: string;
    name: string;
    color: string;
    victoryPoints: number;
    hasLongestRoad: boolean;
    hasLargestArmy: boolean;
}