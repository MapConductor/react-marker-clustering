import { ClusterIconProvider, ClusterIconProviderWithTurn, MarkerCluster } from '@mapconductor/js-marker-clustering';
export { ClusterIconProvider, ClusterIconProviderWithTurn, DEFAULT_CAMERA_DEBOUNCE_MILLIS, DEFAULT_CLUSTER_RADIUS_PX, DEFAULT_EXPAND_MARGIN, DEFAULT_ICON_PROVIDER, DEFAULT_MIN_CLUSTER_SIZE, DEFAULT_SPIDERFY_MARKER_MARGIN_PX, DEFAULT_SPIDERFY_MARKER_SIZE_PX, DEFAULT_TILE_SIZE, DEFAULT_ZOOM_ANIMATION_DURATION_MILLIS, MarkerCluster, MarkerClusterDebugInfo, MarkerClusterOptions, MarkerClusterStrategy, MutableStateFlow, SpiderfyLeg, StateFlow } from '@mapconductor/js-marker-clustering';
import { MarkerState } from '@mapconductor/js-sdk-core';
export { CollectorMarkerOverlayRenderer as ClusterMarkerOverlayRenderer } from '@mapconductor/js-sdk-core';
import React from 'react';

/** Leg polyline defaults, matching `MarkerClusterGroupState` on Android. */
declare const DEFAULT_SPIDERFY_LEG_COLOR = "#666666";
declare const DEFAULT_SPIDERFY_LEG_WIDTH = 1.5;
/**
 * Options of `MarkerClusterGroup`.
 *
 * The clustering options mirror `MarkerClusterGroupState` in the Android SDK
 * one-for-one — same names, same defaults, same meaning — the way Compose's
 * parameter overload of `MarkerClusterGroup` does.
 */
interface MarkerClusterGroupProps {
    /**
     * Markers to cluster. Combines with `children`-based markers rather than
     * replacing them: both feed the same collector, exactly as Android's
     * `markers` overload does with `Markers(markers)` inside the group.
     */
    markers?: MarkerState[];
    children?: React.ReactNode;
    /**
     * Re-cluster and re-render a marker when the app mutates its state
     * in place (`markerState.position = …`). Applies to both `markers` and
     * children-supplied markers.
     */
    trackMarkerUpdates?: boolean;
    clusterRadiusPx?: number;
    minClusterSize?: number;
    expandMargin?: number;
    clusterIconProvider?: ClusterIconProvider;
    /** Takes precedence over `clusterIconProvider`; `turn` increments on every zoom change. */
    clusterIconProviderWithTurn?: ClusterIconProviderWithTurn | null;
    onClusterClick?: ((cluster: MarkerCluster) => void) | null;
    /**
     * Called before newly appearing individual (non-cluster) markers are
     * rendered — e.g. when a cluster expands after a zoom. Rendering of the
     * new cluster state is deferred until the returned promise settles, so
     * the app can preload marker icon images (and show a loading indicator)
     * before the markers pop in. A newer recluster supersedes any pending
     * deferred apply.
     */
    prepareExpand?: (appearing: MarkerState[]) => Promise<void>;
    /**
     * At or above this zoom, clicking a cluster fans its members out around
     * the (kept) cluster marker, connected by leg polylines — useful when
     * multiple markers share the same location and can never be separated by
     * zooming. Clicking the same cluster again, or any recluster (camera
     * move / data change), collapses the fan. Below this zoom the click
     * falls through to `onClusterClick`. Undefined disables the feature.
     */
    spiderfyMinZoom?: number;
    /** Marker diameter in px used by the overlap-avoiding layout. */
    spiderfyMarkerSizePx?: number;
    /** Extra gap between fanned-out markers in px. */
    spiderfyMarkerMarginPx?: number;
    /** Leg polyline color. */
    spiderfyLegColor?: string;
    /** Leg polyline width. */
    spiderfyLegWidth?: number;
    /**
     * Called when a spiderfy fan opens (true) or collapses (false) — e.g. to
     * close an info bubble when the user clicks another cluster or the fan
     * is dismissed by a camera move.
     */
    onSpiderfyChange?: (open: boolean) => void;
    /** Animate cluster expand/shrink transitions on zoom change. */
    enableZoomAnimation?: boolean;
    /** Animate cluster transitions on camera pan. */
    enablePanAnimation?: boolean;
    /** Duration of the expand/shrink animation in milliseconds. */
    zoomAnimationDurationMillis?: number;
    /** Render convex-hull polygons for debug. */
    debugHullPolygons?: boolean;
    cameraIdleDebounceMillis?: number;
    tileSize?: number;
}
/**
 * Clusters markers using a grid-based greedy merge algorithm.
 *
 * Usage — provide markers via prop:
 * ```tsx
 * <MarkerClusterGroup markers={markerStates} clusterRadiusPx={80} />
 * ```
 *
 * Usage — use child `<Marker>` components:
 * ```tsx
 * <MarkerClusterGroup>
 *   {items.map(item => <Marker key={item.id} state={item.markerState} />)}
 * </MarkerClusterGroup>
 * ```
 *
 * Structurally this is the Android `MarkerClusterGroup` Composable: the
 * component owns no clustering logic of its own. It builds a
 * `MarkerClusterStrategy`, hands it a renderer and a `StrategyMarkerController`,
 * feeds it markers and camera events, and mirrors the strategy's
 * `debugInfoFlow` / `spiderfyLegsFlow` into the parent scope's polygon and
 * polyline collectors.
 */
declare function MarkerClusterGroup(props: MarkerClusterGroupProps): React.ReactElement | null;

export { DEFAULT_SPIDERFY_LEG_COLOR, DEFAULT_SPIDERFY_LEG_WIDTH, MarkerClusterGroup };
export type { MarkerClusterGroupProps };
