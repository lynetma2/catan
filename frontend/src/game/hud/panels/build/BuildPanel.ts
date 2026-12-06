// hud/panels/build/BuildPanel.ts
import {ButtonType} from "@/game/hud/types.ts";
import type {FrameQueue} from "@/shared/events/FrameQueue.ts";
import type {GameState} from "@/game/state/GameState.ts";
import type {ResolutionManager} from "@/game/core/ResolutionManager.ts";
import {GameKey, InputType, type NormalizedInputEvent} from "@/game/core/Input/InputEvent.ts";
import type {BuildPanelState} from "@/game/hud/panels/build/types.ts";
import {BUTTON_CONFIGS, derivePanelBounds, hudLayout} from "@/game/hud/HudLayout.ts";
import type {Vec2} from "@/game/utils/Vec2.ts";
import {containsPoint} from "@/game/utils/Rect.ts";
import {GamePhase, PieceType} from "@/game/core/types.ts";
import type {EventBus} from "@/shared/events/EventBus";
import type {GameEventMap} from "@/shared/events/AppEvents.ts";
import {GameIntentEvents} from "@/game/events/intent/GameIntentEvents.ts";
import {GameServerEvents} from "@/game/events/server/GameServerEvents.ts";
import {GameActionEventCreators, GameActionEvents} from "@/game/events/action/GameActionEvents.ts";

const ALL_BUTTONS: ButtonType[] = [
    ButtonType.putRoad,
    ButtonType.putSettlement,
    ButtonType.putCity,
    ButtonType.drawDevelopmentCard,
    ButtonType.endTurn,
    ButtonType.waiting
];

export class BuildPanel {
    private hoveredButton:  ButtonType | null = null;
    private selectedButton: ButtonType | null = null;

    constructor(
        private readonly frameQueue: FrameQueue<GameEventMap>,
        private readonly sharedState: GameState,
        private readonly resolution: ResolutionManager,
        private readonly bus: EventBus<GameEventMap>,
    ) {
        this.subscribeToEvents();
    }

    private subscribeToEvents() {
        // Exit build mode (regardless of source) → clear selection
        this.bus.on(GameIntentEvents.build.exit, () => this.clearSelection());
        // Piece placed on board (server confirms) → clear selection
        this.bus.on(GameServerEvents.build.settlement.success, () => this.clearSelection());
        this.bus.on(GameServerEvents.build.road.success, () => this.clearSelection());
        this.bus.on(GameServerEvents.build.city.success, () => this.clearSelection());
        this.bus.on(GameServerEvents.developmentCard.draw.success, () => this.clearSelection());
    }

    // ─── Input ────────────────────────────────────────────────────────

    handleInput(event: NormalizedInputEvent): boolean {
        if (event.type === InputType.MouseMove) {
            this.hoveredButton = this.buttonAtPos(event.screenPos);
            return this.hoveredButton !== null;
        }

        if (event.type === InputType.MouseClick) {
            const button = this.buttonAtPos(event.screenPos);
            if (!button) return false;

            const isMyTurn = this.sharedState.isLocalPlayersTurn;
            if (this.isButtonHidden(button, isMyTurn))   return false;
            if (this.isButtonDisabled(button, isMyTurn)) return false;

            this.handleButtonClick(button);
            return true;
        }

        if (event.type === InputType.KeyDown && event.key === GameKey.Escape) {
            if (this.selectedButton) {
                this.clearSelection();
                this.exitBuildMode();
                return true;
            }
        }

        if (event.type === InputType.MouseLeave) {
            this.hoveredButton = null;
            return false;
        }

        return false;
    }

    private handleButtonClick(button: ButtonType) {
        switch (button) {
            case ButtonType.putRoad:
                this.handleBuildMode(button, PieceType.Road);
                break;
            case ButtonType.putSettlement:
                this.handleBuildMode(button, PieceType.Settlement);
                break;
            case ButtonType.putCity:
                this.handleBuildMode(button, PieceType.City);
                break;

            case ButtonType.drawDevelopmentCard:
                this.selectedButton = button;
                this.frameQueue.push(GameActionEventCreators.drawDevelopmentCard());
                break;

            case ButtonType.endTurn:
                this.frameQueue.push({
                    type: GameActionEvents.turn.end,
                    payload: {},
                });
                break;
        }
    }

    clearSelection() {
        this.selectedButton = null;
    }

    // ─── State ────────────────────────────────────────────────────────

    getState(): BuildPanelState {
        const isMyTurn = this.sharedState.isLocalPlayersTurn;
        const r        = this.resolution.get();

        const buttons = ALL_BUTTONS
            .map(type => ({
                type,
                bounds:     hudLayout.resolveFixed(BUTTON_CONFIGS[type], r),
                isHovered:  this.hoveredButton  === type,
                isSelected: this.selectedButton === type,
                isDisabled: this.isButtonDisabled(type, isMyTurn),
                isHidden:   this.isButtonHidden(type, isMyTurn),
            }))
            .filter(b => !b.isHidden);

        return {
            buttons,
            bounds: derivePanelBounds(buttons),
            playerColor: this.sharedState.localPlayer?.color ?? '#888888',
            isMyTurn,
        };
    }

    private isButtonHidden(type: ButtonType, isMyTurn: boolean): boolean {
        switch (type) {
            case ButtonType.waiting:
                return isMyTurn;
            case ButtonType.endTurn:
                return !isMyTurn;
            default:                 return false;
        }
    }

    private isButtonDisabled(type: ButtonType, isMyTurn: boolean): boolean {
        if (!isMyTurn) return true;

        const phase = this.sharedState.currentPhase;

        switch (type) {
            case ButtonType.putRoad:
                if (phase === GamePhase.SetupPlaceRoad) return false;
                if (phase === GamePhase.RoadBuilding) return false;
                if (phase === GamePhase.PostRoll) return !this.sharedState.canAfford(PieceType.Road);
                return true;

            case ButtonType.putSettlement:
                if (phase === GamePhase.SetupPlaceSettlement) return false;
                if (phase === GamePhase.PostRoll) return !this.sharedState.canAfford(PieceType.Settlement);
                return true;

            case ButtonType.putCity:
                if (phase === GamePhase.PostRoll) return !this.sharedState.canAfford(PieceType.City);
                return true;

            case ButtonType.drawDevelopmentCard:
                if (phase === GamePhase.PostRoll) return !this.sharedState.canAffordDevCard();
                return true;

            case ButtonType.endTurn:
                return phase !== GamePhase.PostRoll;

            case ButtonType.waiting:
                return true;

            default:
                return false;
        }
    }

    private buttonAtPos(pos: Vec2): ButtonType | null {
        const r = this.resolution.get();
        return ALL_BUTTONS.find(type => {
            if (this.isButtonHidden(type, this.sharedState.isLocalPlayersTurn)) return false;
            return containsPoint(hudLayout.resolveFixed(BUTTON_CONFIGS[type], r), pos);
        }) ?? null;
    }

    private handleBuildMode(button: ButtonType, pieceType: PieceType) {
        if (this.selectedButton === button) {
            this.clearSelection();
            this.exitBuildMode();
        } else {
            if (!this.sharedState.canAfford(pieceType)) return;
            this.selectedButton = button;
            this.enterBuildMode(pieceType);
        }
    }

    private enterBuildMode(pieceType: PieceType) {
        this.frameQueue.push({
            type: GameIntentEvents.build.enter,
            payload: {pieceType},
        });
    }

    private exitBuildMode() {
        this.frameQueue.push({
            type: GameIntentEvents.build.exit,
            payload: {},
        });
    }
}