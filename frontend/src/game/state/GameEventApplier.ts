// core/GameEventApplier.ts
import type {GameState} from "@/game/state/GameState.ts";
import {EventBus} from "@/shared/events/EventBus.ts";
import type {GameEventMap} from "@/shared/events/AppEvents.ts";
import {GameServerEvents} from "@/game/events/server/GameServerEvents.ts";
import {GameIntentEvents} from "@/game/events/intent/GameIntentEvents.ts";
import {GamePhase, type Resource, type StealFlow} from "@/game/core/types.ts";

export class GameEventApplier {
    constructor(
        private readonly bus: EventBus<GameEventMap>,
        private readonly shared: GameState,
    ) {
        this.subscribeToEvents();
    }

    private subscribeToEvents() {
        // Server → shared state
        this.bus.on(GameServerEvents.state.full.success, (payload) => this.onGameStateLoaded(payload));
        this.bus.on(GameServerEvents.resource.grant.success, (payload) => this.onResourcesGranted(payload));
        this.bus.on(GameServerEvents.resource.spent.success, (payload) => this.onResourcesSpent(payload));
        this.bus.on(GameServerEvents.turn.start.success, (payload) => this.onTurnStarted(payload));
        this.bus.on(GameServerEvents.robber.stealTargetRequired.success, (payload) => this.onStealTargetRequired(payload));
        this.bus.on(GameServerEvents.robber.placed.success, (payload) => this.onRobberPlaced(payload));
        this.bus.on(GameServerEvents.resource.discardComplete.success, (payload) => this.onDiscardComplete(payload));
        this.bus.on(GameServerEvents.resource.discardRequired.success, (payload) => this.onDiscardRequired(payload));
        this.bus.on(GameServerEvents.state.phase.change.success, (payload) => this.onPhaseChanged(payload));
        this.bus.on(GameServerEvents.trade.bank.success, (payload) => this.onBankTrade(payload));
        this.bus.on(GameServerEvents.developmentCard.draw.success, (payload) => this.onDevCardDrawn(payload));
        this.bus.on(GameServerEvents.developmentCard.spent.success, (payload) => this.onDevCardSpent(payload));

        this.bus.on(GameServerEvents.build.settlement.success, (payload) => this.onSettlementBuilt(payload));
        this.bus.on(GameServerEvents.build.city.success, (payload) => this.onCityBuilt(payload));
        this.bus.on(GameServerEvents.build.road.success, (payload) => this.onRoadBuilt(payload));

        // UI → shared state
        this.bus.on(GameIntentEvents.build.enter, (payload) => this.shared.setBuildMode(payload.pieceType));
        this.bus.on(GameIntentEvents.build.exit, () => this.shared.setBuildMode(null));
    }

    private onGameStateLoaded(payload: GameEventMap[typeof GameServerEvents.state.full.success]) {
        this.shared.loadFromSnapshot(payload.snapshot, payload.localPlayerId);
    }

    private onResourcesGranted(payload: GameEventMap[typeof GameServerEvents.resource.grant.success]) {
        if (payload.playerId !== this.shared.localPlayerId) return;
        const current = this.shared.localPlayer?.resources ?? [];
        this.shared.updateLocalPlayerResources([...current, ...payload.resources]);
    }

    private onResourcesSpent(payload: GameEventMap[typeof GameServerEvents.resource.spent.success]) {
        console.log("Resources spent event inside shared state manager: ", payload);
        if (payload.playerId !== this.shared.localPlayerId) return;
        const current = this.shared.localPlayer?.resources ?? [];
        this.shared.updateLocalPlayerResources(removeResources(current, payload.resources));
    }

    private onTurnStarted(payload: GameEventMap[typeof GameServerEvents.turn.start.success]) {
        this.shared.setCurrentPlayer(payload.playerId);
        this.shared.setTurnNumber(payload.turnNumber);
    }

    private onStealTargetRequired(payload: GameEventMap[typeof GameServerEvents.robber.stealTargetRequired.success]) {
        const state: StealFlow = {
            type: "steal",
            retrievingPlayerId: payload.retrievingPlayerId,
            candidates: payload.candidates
        }
        this.shared.setActiveFlowState(state);
    }

    private onRobberPlaced(payload: GameEventMap[typeof GameServerEvents.robber.placed.success]) {
        this.shared.setRobberHex(payload.hex);
    }

    private onSettlementBuilt(payload: GameEventMap[typeof GameServerEvents.build.settlement.success]) {
        this.shared.placeSettlement(payload.vertex, payload.playerId);
    }

    private onCityBuilt(payload: GameEventMap[typeof GameServerEvents.build.city.success]) {
        this.shared.placeCity(payload.vertex, payload.playerId);
    }

    private onRoadBuilt(payload: GameEventMap[typeof GameServerEvents.build.road.success]) {
        this.shared.placeRoad(payload.edge, payload.playerId);
    }

    private onDiscardComplete(payload: GameEventMap[typeof GameServerEvents.resource.discardComplete.success]) {
        this.shared.markDiscardComplete(payload.playerId);
    }
    
    private onDiscardRequired(payload: GameEventMap[typeof GameServerEvents.resource.discardRequired.success]) {
        this.shared.addRequiredDiscard(payload.playerId, payload.amount);
    }

    private onPhaseChanged(payload: GameEventMap[typeof GameServerEvents.state.phase.change.success]) {
        this.shared.setCurrentPhase(payload.phase);
        const nonSubflowPhases = [GamePhase.PostRoll, GamePhase.PreRoll, GamePhase.End];
        if (nonSubflowPhases.includes(payload.phase)) {
            this.shared.clearFlowState();
        }
    }

    private onBankTrade(payload: GameEventMap[typeof GameServerEvents.trade.bank.success]) {
        this.shared.applyBankTrade(payload.playerId, payload.given, payload.received);
    }

    private onDevCardDrawn(payload: GameEventMap[typeof GameServerEvents.developmentCard.draw.success]) {
        this.shared.addDevCard(payload.card);
    }

    private onDevCardSpent(payload: GameEventMap[typeof GameServerEvents.developmentCard.spent.success]) {
        if (payload.playerId !== this.shared.localPlayerId) return;
        this.shared.removeDevCard(payload.cardId);
    }
}

function removeResources(current: Resource[], spent: Resource[]): Resource[] {
    const remaining = [];
    for (const resource of current) {
        let used: boolean = false;
        for (const spentResource of spent) {
            if (resource.uid === spentResource.uid) {
                used = true;
                console.log("Spent resource " + resource.uid);
            }
        }
        if (!used) {
            remaining.push(resource);
        }
    }
    return remaining;
}