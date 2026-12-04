import React, { lazy, Suspense, useEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import pageMetadata from "./data/pages.json";
import AudioDock from "./components/AudioDock.jsx";
import Backdrop from "./components/Backdrop.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import SvgSprite from "./components/SvgSprite.jsx";

const routeDefinitions = [
  { path: "/", loader: () => import("./pages/HomePage.jsx") },
  { path: "/breathing", loader: () => import("./pages/BreathingPage.jsx") },
  { path: "/yoga", loader: () => import("./pages/YogaPage.jsx") },
  { path: "/frequencies", loader: () => import("./pages/FrequenciesPage.jsx") },
  { path: "/nature", loader: () => import("./pages/NaturePage.jsx") },
  { path: "/chakras", loader: () => import("./pages/ChakrasPage.jsx") },
  { path: "/music", loader: () => import("./pages/MusicPage.jsx") },
  { path: "/journey", loader: () => import("./pages/JourneyPage.jsx") },
].map((route) => ({
  ...route,
  Component: lazy(route.loader),
  metadata: pageMetadata[route.path],
}));

const metadataByPath = new Map(
  routeDefinitions.map((route) => [route.path, route.metadata]),
);
const loadedScripts = new Map();
let routeInstance = 0;
const baseUrl = import.meta.env.BASE_URL;
window.SOMA_ASSET_BASE = baseUrl;
const MUSIC_PLAYBACK_KEY = "soma.music.playback.v1";

function hasSavedMusicPlayback() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(MUSIC_PLAYBACK_KEY) || "null",
    );
    return (
      (typeof saved?.id === "string" && saved.id.length > 0) ||
      localStorage.getItem("soma.music.offlineAudio.v1") === "true"
    );
  } catch (error) {
    console.error("Unable to read saved Sōma Music playback.", error);
    return false;
  }
}

function routePathFromUrl(url) {
  const basePath = new URL(baseUrl, window.location.origin).pathname;
  const pathname = url.pathname.startsWith(basePath)
    ? `/${url.pathname.slice(basePath.length)}`
    : url.pathname;
  const normalized =
    pathname === "//" || pathname === ""
      ? "/"
      : pathname.replace(/\/+$/, "") || "/";
  return metadataByPath.has(normalized) ? normalized : null;
}

function loadScript(file, instanceId) {
  const uniqueKey = `${file}:${instanceId}`;
  if (loadedScripts.has(uniqueKey)) return loadedScripts.get(uniqueKey);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = new URL(`${baseUrl}${file}`, window.location.origin).href;
    script.onload = () => resolve();
    script.onerror = () => {
      loadedScripts.delete(uniqueKey);
      reject(new Error(`Unable to load site behavior: ${file}`));
    };
    document.body.appendChild(script);
  });
  loadedScripts.set(uniqueKey, promise);
  return promise;
}

function loadSharedScript(file) {
  if (loadedScripts.has(file)) return loadedScripts.get(file);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = new URL(`${baseUrl}${file}`, window.location.origin).href;
    script.onload = () => resolve();
    script.onerror = () => {
      loadedScripts.delete(file);
      reject(new Error(`Unable to load shared site behavior: ${file}`));
    };
    document.body.appendChild(script);
  });
  loadedScripts.set(file, promise);
  return promise;
}

function RouteBehavior({ route }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.dataset.page = route.metadata.page;
    document.title = route.metadata.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = route.metadata.description;

    const handleInternalLinks = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor = event.target.closest("a[href]");
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const path = routePathFromUrl(url);
      if (!path) return;
      event.preventDefault();
      navigate(`${path}${url.search}${url.hash}`);
    };
    document.addEventListener("click", handleInternalLinks);

    return () => {
      document.removeEventListener("click", handleInternalLinks);
      window.SomaAudio?.stopPageAudio?.();
      window.dispatchEvent(new CustomEvent("soma:navigate"));
    };
  }, [navigate, route]);

  useEffect(() => {
    if (!location.hash) return;
    window.requestAnimationFrame(() => {
      document
        .getElementById(decodeURIComponent(location.hash.slice(1)))
        ?.scrollIntoView();
    });
  }, [location.pathname, location.hash]);

  return null;
}

function RouteScripts({ route }) {
  const [error, setError] = useState("");

  useEffect(() => {
    window.SOMA_UPNEXT = route.metadata.upNext;
    window.SOMA_CHAKRAS = route.metadata.chakras;
    const currentInstance = ++routeInstance;
    let active = true;
    setError("");
    (async () => {
      try {
        await loadSharedScript("assets/js/site.js");
        await Promise.all([
          loadSharedScript("assets/js/journey.js"),
          loadSharedScript("assets/js/ambient.js"),
        ]);
        if (!active) return;
        window.Soma?.refreshPage?.();
        window.SomaJourney?.refresh?.();
        await Promise.all(
          route.metadata.scripts.map((file) =>
            loadScript(file, currentInstance),
          ),
        );
        if (!active) return;
      } catch (loadError) {
        if (active) setError(loadError.message);
      }
    })();

    return () => {
      active = false;
    };
  }, [route]);

  return error ? (
    <p className="app-error" role="alert">
      {error}
    </p>
  ) : null;
}

function RoutedPage({ route }) {
  const { Component } = route;
  return (
    <>
      <RouteBehavior route={route} />
      <Suspense
        fallback={
          <main className="app-loading" role="status">
            Preparing your practice space…
          </main>
        }
      >
        <>
          <Component />
          <RouteScripts route={route} />
        </>
      </Suspense>
    </>
  );
}

function PersistentMusicPage({ route, active }) {
  const { Component } = route;
  return (
    <div
      id="musicPersistent"
      className={`music-persistent${active ? " is-active" : ""}`}
    >
      <Suspense
        fallback={
          active ? (
            <main className="app-loading" role="status">
              Preparing your music library…
            </main>
          ) : null
        }
      >
        <>
          <Component />
          <RouteScripts route={route} />
        </>
      </Suspense>
    </div>
  );
}

function ApplicationShell() {
  const location = useLocation();
  const page = metadataByPath.get(location.pathname.replace(/\/+$/, "") || "/");
  const musicRoute = routeDefinitions.find((route) => route.path === "/music");
  const isMusicPage = page?.page === "music";
  const [hasVisitedMusic, setHasVisitedMusic] = useState(
    () => isMusicPage || hasSavedMusicPlayback(),
  );

  useEffect(() => {
    if (isMusicPage) setHasVisitedMusic(true);
  }, [isMusicPage]);

  return (
    <>
      <SvgSprite />
      <Backdrop />
      <SiteHeader activePage={page?.page || "home"} />
      <Routes>
        {routeDefinitions.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={
              route.path === "/music" ? (
                <RouteBehavior route={route} />
              ) : (
                <RoutedPage route={route} />
              )
            }
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {musicRoute && hasVisitedMusic && (
        <PersistentMusicPage route={musicRoute} active={isMusicPage} />
      )}
      <AudioDock />
      {page?.hasFooter && <SiteFooter />}
    </>
  );
}

export default function App() {
  const basename = baseUrl === "/" ? undefined : baseUrl.replace(/\/$/, "");
  return (
    <BrowserRouter basename={basename}>
      <ApplicationShell />
    </BrowserRouter>
  );
}
