module.exports = {
    forbidden: [
        { name: "domain-stays-inner", severity: "error",
            from: { path: "^src/game/domain" },
            to:   { path: "^src/game/(dto|mapper|state|network|rendering|rules|core|events)|^src/(app|pages|features|components|lobby|shared)" } },
        { name: "contract-no-outward", severity: "error",
            from: { path: "^src/game/(dto|events/(server|action)|events/GameNamespace)" },
            to:   { path: "^src/game/(mapper|state|network|rendering|rules|core|events/intent)|^src/(app|pages|features|components|lobby)" } },
        { name: "mapper-only-contract-domain", severity: "error",
            from: { path: "^src/game/mapper" },
            to:   { path: "^src/game/(state|network|rendering|rules|core|events)|^src/(app|pages|features|components|lobby)" } },
        { name: "intent-no-wire", severity: "error",
            from: { path: "^src/game/events/intent" },
            to:   { path: "^src/game/(dto|events/(server|action)|state|network|rendering)" } },
        { name: "features-engine-only-via-bridge", severity: "error",
            from: { path: "^src/features", pathNot: "^src/features/game/GameCanvas" },
            to:   { path: "^src/game/(core/Game|state|network|rendering|hud|world|mapper)" } },
    ],
    options: {
        doNotFollow: { path: "node_modules" },
        tsPreCompilationDeps: true,
        enhancedResolveOptions: { extensions: [".ts", ".tsx"] },
    },
};