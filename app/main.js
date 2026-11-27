// NusaData — hash router and control wiring. No network, no framework.

import { viewOverview, viewEconomy, viewPeople, viewRegions, viewSources, setEconomyMode, setRegionSort, setRegionQuery } from "./views.js";

const ROUTES = {
  "/": { render: viewOverview, title: "Ringkasan" },
  "/economy": { render: viewEconomy, title: "Ekonomi" },
  "/people": { render: viewPeople, title: "Penduduk" },
  "/regions": { render: viewRegions, title: "Daerah" },
  "/sources": { render: viewSources, title: "Sumber" },
};

const app = document.getElementById("app");

function currentRoute() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1) || "/";
  return ROUTES[path] || ROUTES["/"];
}

function wireControls() {
  document.querySelectorAll(".toggle button").forEach((btn) => {
    btn.addEventListener("click", () => {
      setEconomyMode(btn.getAttribute("data-mode"));
      render();
    });
  });
  const sort = document.getElementById("region-sort");
  if (sort) {
    sort.addEventListener("change", () => {
      setRegionSort(sort.value);
      render();
      const again = document.getElementById("region-search");
      if (again) again.focus();
    });
  }
  const search = document.getElementById("region-search");
  if (search) {
    search.addEventListener("input", () => {
      setRegionQuery(search.value);
      render();
      const again = document.getElementById("region-search");
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
}

function render() {
  const route = currentRoute();
  app.innerHTML = route.render();
  document.querySelectorAll("nav a").forEach((a) => {
    const href = a.getAttribute("href") || "";
    a.classList.toggle("active", href === "#" + (window.location.hash.slice(1) || "/"));
  });
  document.title = "NusaData — " + route.title + " · Statistik Indonesia";
  wireControls();
}

window.addEventListener("hashchange", render);
render();
