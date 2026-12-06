import type { ResourceType } from "@/game/domain/vocabulary/ResourceType.ts";

export interface Resource {
    resourceType: ResourceType;
    uid: string;
}