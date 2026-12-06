export enum TileType {
    Forest = 'forest',
    Hills = 'hills',
    Pasture = 'pasture',
    Fields = 'fields',
    Mountains = 'mountains',
    Desert = 'desert',
    Sea = 'sea',
}

export enum TileKind {
    Land = 'land',
    Desert = 'desert',
    Sea = 'sea'
}

export type LandTileType = Exclude<TileType, TileType.Desert | TileType.Sea>;