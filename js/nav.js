import {interactiveMap, analyticsMap} from './mapsinit.js';
import {homeMap} from './mapsinit.js';
import {runAnalyticsQuery} from './bigahhanalytics.js';
//nav
    const pagePaths = {
      home: '/',
      map: '/map',
      blog: '/blog',
      analytics: '/analytics'
    };

    function pageIdFromPath(pathname) {
      const path = pathname.replace(/\/+$/, '') || '/';
      return Object.keys(pagePaths).find(pageId => pagePaths[pageId] === path) || 'home';
    }

    export function navigateTo(pageId, { updateHistory = true, replaceHistory = false } = {}) {
      const target = document.getElementById(`page-${pageId}`);
      if (!target) return;

      if (updateHistory && pagePaths[pageId] && window.location.pathname !== pagePaths[pageId]) {
        const method = replaceHistory ? 'replaceState' : 'pushState';
        window.history[method]({ pageId }, '', pagePaths[pageId]);
      }

      document.querySelectorAll('.page-content').forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('active');
      });

      target.classList.remove('hidden');
      target.classList.add('active');

      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('text-forest-400');
        btn.classList.add('text-slate-400');
      });
      const activeNav = document.getElementById(`nav-${pageId}`);
      if (activeNav) {
        activeNav.classList.remove('text-slate-400');
        activeNav.classList.add('text-forest-400');
      }

      setTimeout(() => {
        if (pageId === 'home' && homeMap) homeMap.invalidateSize();
        if (pageId === 'map' && interactiveMap) {
          interactiveMap.invalidateSize();
          interactiveMap.setView(interactiveMap.getCenter(), interactiveMap.getZoom());
        }
        if (pageId === 'analytics' && analyticsMap) {
          analyticsMap.invalidateSize();
          runAnalyticsQuery();
        }
      }, 250);
    }

    export function initializeNavigation() {
      const fallbackPath = new URLSearchParams(window.location.search).get('route');
      const requestedPath = fallbackPath || window.location.pathname;
      const pageId = pageIdFromPath(requestedPath);
      const routePath = pagePaths[pageId];

      if (window.location.pathname !== routePath || window.location.search) {
        window.history.replaceState({ pageId }, '', routePath);
      }

      navigateTo(pageId, { updateHistory: false });
    }

    window.addEventListener('popstate', () => {
      navigateTo(pageIdFromPath(window.location.pathname), { updateHistory: false });
    });