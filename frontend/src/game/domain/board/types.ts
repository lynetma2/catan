export type BuildTarget =
    | { kind: BuildTargetKind.Vertex; vertex: Vertex }
    | { kind: BuildTargetKind.Edge; edge: Edge }
    | { kind: BuildTargetKind.Hex; hex: Hex };

export interface PlacedPiece {
    playerId: string;
    pieceType: PieceType;
}

export interface PlacementState {
    vertices: { vertex: Vertex; piece: PlacedPiece }[];
    edges: { edge: Edge; piece: PlacedPiece }[];
}

export interface HexGridState {
    tiles: Tile[];
}