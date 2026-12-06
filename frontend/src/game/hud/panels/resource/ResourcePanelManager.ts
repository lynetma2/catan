// hud/panels/resource/ResourcePanelManager.ts
import {
    type ResourcePanelManagerState,
    type ResourcePanelMode,
    ResourcePanelModeKind,
    type ResourcePanelModeState,
    TradePanelKind
} from "@/game/hud/panels/resource/types.ts";
import type {GameState} from "@/game/state/GameState.ts";
import type {ResolutionManager} from "@/game/core/ResolutionManager.ts";
import type {EventBus} from "@/shared/events/EventBus.ts";
import type {FrameQueue} from "@/shared/events/FrameQueue.ts";
import {BrowseMode} from "@/game/hud/panels/resource/modes/BrowseMode.ts";
import {type NormalizedInputEvent} from "@/game/core/Input/InputEvent.ts";
import {TradeMode} from "@/game/hud/panels/resource/modes/TradeMode.ts";
import {DiscardMode} from "@/game/hud/panels/resource/modes/DiscardMode.ts";
import {ResourceSelectionMode} from "@/game/hud/panels/resource/modes/ResourceSelectionMode.ts"; // <-- Added
import {type Rect, unionRects} from "@/game/utils/Rect.ts";
import type {GameEventMap} from "@/shared/events/AppEvents.ts";
import {GameServerEvents} from "@/game/events/server/GameServerEvents.ts";
import {GameIntentEvents} from "@/game/events/intent/GameIntentEvents.ts";
import {GamePhase} from "@/game/core/types";

export class ResourcePanelManager {
    private mode: ResourcePanelMode<ResourcePanelModeState>;

    constructor(
        public readonly shared: GameState,
        public readonly resolution: ResolutionManager,
        public readonly bus: EventBus<GameEventMap>,
        private readonly frameQueue: FrameQueue<GameEventMap>,
    ) {
        this.mode = new BrowseMode(frameQueue, resolution, shared);
        this.mode.onEnter();
        this.subscribeToEvents();
    }

    // ─── Events ───────────────────────────────────────────────────────────────
    private subscribeToEvents() {
        // Full state reload
        this.bus.on(GameServerEvents.state.full.success, () => {
            if (this.shared.currentPhase === GamePhase.Discard && this.shared.mustDiscard) {
                this.transitionTo(
                    new DiscardMode(this.frameQueue, this.resolution, this.shared)
                );
            } else {
                this.transitionTo(new BrowseMode(this.frameQueue, this.resolution, this.shared));
            }
        });

        // Trade UI events
        this.bus.on(GameIntentEvents.trade.start, (payload) => {
            this.transitionTo(
                new TradeMode(this.frameQueue, this.resolution, this.shared),
                payload.initialSelection,
            );
        });
        this.bus.on(GameIntentEvents.trade.end, () => {
            this.transitionTo(new BrowseMode(this.frameQueue, this.resolution, this.shared));
        });
        this.bus.on(GameIntentEvents.trade.cancel, () => {
            this.transitionTo(new BrowseMode(this.frameQueue, this.resolution, this.shared));
        });

        // ─── Resource Selection UI events (Monopoly / Year of Plenty) ─────────
        this.bus.on(GameIntentEvents.resourceSelection.start, (payload) => {
            this.transitionTo(
                new ResourceSelectionMode(this.frameQueue, this.resolution, this.shared),
                {requiredCount: payload.requiredCount, usedCardId: payload.usedCardId}
            );
        });
        this.bus.on(GameIntentEvents.resourceSelection.cancel, () => {
            this.transitionTo(new BrowseMode(this.frameQueue, this.resolution, this.shared));
        });

        // Discard required
        this.bus.on(GameServerEvents.resource.discardRequired.success, (payload) => {
            if (payload.playerId === this.shared.localPlayerId) {
                this.transitionTo(
                    new DiscardMode(this.frameQueue, this.resolution, this.shared)
                );
            }
        });

        this.bus.on(GameServerEvents.resource.discardComplete.success, (payload) => {
            if (payload.playerId === this.shared.localPlayerId) {
                this.transitionTo(new BrowseMode(this.frameQueue, this.resolution, this.shared));
            }
        });

        this.bus.on(GameServerEvents.trade.bank.success, () =>
            this.transitionTo(new BrowseMode(this.frameQueue, this.resolution, this.shared)),
        );

        this.bus.on(GameServerEvents.trade.public.start.success, (payload) => {
            if (payload.tradeOfferDTO.tradeOwnerId === this.shared.localPlayerId) {
                this.transitionTo(new BrowseMode(this.frameQueue, this.resolution, this.shared));
            }
        });

        this.bus.on(GameServerEvents.developmentCard.play.monopoly.success, () => this.cancelResourceSelection());
        this.bus.on(GameServerEvents.developmentCard.play.yearOfPlenty.success, () => this.cancelResourceSelection());
    }

    private transitionTo<TState extends ResourcePanelModeState>(
        nextMode: ResourcePanelMode<TState, void>
    ): void;
    private transitionTo<TState extends ResourcePanelModeState, TArg>(
        nextMode: ResourcePanelMode<TState, TArg>,
        arg: TArg,
    ): void;
    private transitionTo(nextMode: ResourcePanelMode<any, any>, arg?: any): void {
        this.mode.onExit();
        this.mode = nextMode;
        this.mode.onEnter(arg);
    }

    // ─── Input ────────────────────────────────────────────────────────────────
    handleInput(event: NormalizedInputEvent): boolean {
        return this.mode.handleInput(event);
    }

    // ─── State ────────────────────────────────────────────────────────────────
    getState(): ResourcePanelManagerState {
        return {
            modeState: this.mode.getState(),
            bounds: this.getBounds(),
        };
    }

    private getBounds(): Rect {
        const state = this.mode.getState();

        switch (state.kind) {
            case ResourcePanelModeKind.Browse:
                return state.hand.bounds;

            case ResourcePanelModeKind.Discard:
                return unionRects(state.hand.bounds, state.buttons.confirm, state.buttons.cancel);

            case ResourcePanelModeKind.Trade:
                return unionRects(
                    state[TradePanelKind.Hand].bounds,
                    state[TradePanelKind.Offered].bounds,
                    state[TradePanelKind.Wanted].bounds,
                    state[TradePanelKind.Selector].bounds,
                    state.buttons.cancel,
                    state.buttons.confirmGlobal,
                    state.buttons.confirmBank,
                );

            case ResourcePanelModeKind.ResourceSelection:
                return unionRects(
                    state[TradePanelKind.Selector].bounds,
                    state[TradePanelKind.Wanted].bounds,
                    state.buttons.cancel,
                    state.buttons.confirmBank,
                );
        }
    }

    private cancelResourceSelection(): void {
        if (this.mode.getState().kind === ResourcePanelModeKind.ResourceSelection) {
            this.transitionTo(new BrowseMode(this.frameQueue, this.resolution, this.shared));
        }
    }
}