/*
 * Denyflix Dynamic Collections — 0.1.0 prototype
 * Client-side script for Jellyfin Web. Not a server .NET plugin.
 * Requires a Jellyfin Web client exposing ApiClient.
 * Native apps may not allow custom JavaScript injection.
 */
(() => {
    "use strict";

    const CONFIG = Object.freeze({
        intervalMs: 5000,
        maxItems: 60,
        imageType: "Backdrop",
        debug: false
    });

    const state = {
        root: null,
        layers: [],
        activeLayer: 0,
        timer: null,
        observer: null,
        currentCollectionId: null,
        generation: 0,
        lastRoute: ""
    };

    const log = (...args) => {
        if (CONFIG.debug) console.info("[Denyflix Dynamic Collections]", ...args);
    };

    function getApiClient() {
        return window.ApiClient || window.Dashboard?.getApiClient?.() || null;
    }

    function getRoute() {
        const hash = window.location.hash || "";
        const query = hash.includes("?") ? hash.split("?").slice(1).join("?") : "";
        const params = new URLSearchParams(query);
        return {
            id: params.get("id"),
            parentId: params.get("parentId") || params.get("topParentId"),
            route: hash
        };
    }

    function baseUrl(api) {
        try { return api.serverAddress().replace(/\/$/, ""); }
        catch (_) { return window.location.origin; }
    }

    function headers(api) {
        const token = api.accessToken?.();
        const result = { Accept: "application/json" };
        if (token) result["X-Emby-Token"] = token;
        return result;
    }

    async function apiGet(api, path) {
        const response = await fetch(baseUrl(api) + path, {
            headers: headers(api),
            credentials: "same-origin"
        });
        if (!response.ok) throw new Error("Jellyfin API HTTP " + response.status);
        return response.json();
    }

    function imageUrl(api, itemId) {
        const token = api.accessToken?.();
        const query = new URLSearchParams({ maxWidth: "1920", quality: "85" });
        if (token) query.set("api_key", token);
        return baseUrl(api) + "/Items/" + encodeURIComponent(itemId) +
            "/Images/" + CONFIG.imageType + "/0?" + query.toString();
    }

    function ensureBackground() {
        if (state.root?.isConnected) return;
        const root = document.createElement("div");
        root.className = "denyflix-dynamic-background";
        root.setAttribute("aria-hidden", "true");

        const a = document.createElement("div");
        const b = document.createElement("div");
        a.className = b.className = "denyflix-dynamic-background__image";

        const shade = document.createElement("div");
        shade.className = "denyflix-dynamic-background__shade";
        root.append(a, b, shade);
        document.body.prepend(root);

        state.root = root;
        state.layers = [a, b];
        state.activeLayer = 0;
    }

    function clearBackground() {
        state.generation++;
        if (state.timer) clearInterval(state.timer);
        state.timer = null;
        state.currentCollectionId = null;
        state.root?.remove();
        state.root = null;
        state.layers = [];
    }

    function showImage(url) {
        ensureBackground();
        const nextIndex = state.activeLayer === 0 ? 1 : 0;
        const next = state.layers[nextIndex];
        const current = state.layers[state.activeLayer];
        next.style.backgroundImage = 'url("' + url.replace(/"/g, "%22") + '")';
        next.classList.add("is-visible");
        current.classList.remove("is-visible");
        state.activeLayer = nextIndex;
    }

    async function loadCollection(api, collectionId) {
        const collection = await apiGet(api, "/Items/" + encodeURIComponent(collectionId));
        const type = String(collection.Type || "").toLowerCase();

        // Only collection-like items; do not turn movie detail pages into collections.
        if (!["boxset", "collectionfolder"].includes(type)) return [];

        const userId = api.getCurrentUserId?.() || api.getUserId?.();
        const params = new URLSearchParams({
            ParentId: collectionId,
            Recursive: "true",
            IncludeItemTypes: "Movie,Series,Episode",
            Fields: "ImageTags,BackdropImageTags",
            Limit: String(CONFIG.maxItems),
            EnableImages: "true"
        });
        if (userId) params.set("UserId", userId);

        const result = await apiGet(api, "/Items?" + params.toString());
        return (result.Items || []).filter(item =>
            item.Id && item.BackdropImageTags?.length
        );
    }

    async function activateCollection(api, collectionId, generation) {
        try {
            const items = await loadCollection(api, collectionId);
            if (generation !== state.generation) return;
            if (!items.length) {
                clearBackground();
                return;
            }

            state.currentCollectionId = collectionId;
            const urls = items.map(item => imageUrl(api, item.Id));
            let index = 0;

            const next = () => {
                if (generation !== state.generation || !state.root?.isConnected) return;
                showImage(urls[index % urls.length]);
                index++;
            };

            next();
            if (state.timer) clearInterval(state.timer);
            state.timer = setInterval(next, CONFIG.intervalMs);
            log("Coleção ativada", collectionId, "backdrops:", urls.length);
        } catch (error) {
            log("Falha ao carregar coleção:", error);
            clearBackground();
        }
    }

    async function refresh() {
        const api = getApiClient();
        if (!api) {
            log("ApiClient não encontrado; script deve ser carregado após iniciar Jellyfin Web.");
            return;
        }

        const route = getRoute();
        if (route.route === state.lastRoute) return;
        state.lastRoute = route.route;

        const candidateId = route.id || route.parentId;
        if (!candidateId) {
            clearBackground();
            return;
        }

        if (candidateId === state.currentCollectionId) return;
        const generation = ++state.generation;
        await activateCollection(api, candidateId, generation);
    }

    function start() {
        if (state.observer) return;
        window.addEventListener("hashchange", refresh);
        window.addEventListener("popstate", refresh);

        state.observer = new MutationObserver(() => {
            if ((window.location.hash || "") !== state.lastRoute) refresh();
        });
        state.observer.observe(document.documentElement, { childList: true, subtree: true });
        refresh();
        log("Inicializado.");
    }

    function stop() {
        window.removeEventListener("hashchange", refresh);
        window.removeEventListener("popstate", refresh);
        state.observer?.disconnect();
        state.observer = null;
        clearBackground();
    }

    window.DenyflixDynamicCollections = Object.freeze({
        version: "0.1.0-prototype",
        refresh,
        stop,
        config: CONFIG
    });

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }
})();
