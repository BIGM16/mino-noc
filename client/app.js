const socket = io();

// DOM Elements
const globalStatusEl = document.getElementById("global-status");
const statusTextEl = globalStatusEl.querySelector(".status-text");
const trafficEl = document.getElementById("traffic");
const latencyEl = document.getElementById("latence");
const tauxErreurEl = document.getElementById("tauxErreur");
const disponibiliteEl = document.getElementById("disponibilite");

// Helper to flash value when it updates
function updateValueWithFlash(element, newValue) {
  if (element.textContent !== String(newValue)) {
    element.textContent = newValue;
    // Trigger animation by removing passing and re-adding class
    element.parentElement.classList.remove("value-flash");
    void element.parentElement.offsetWidth; // trigger reflow
    element.parentElement.classList.add("value-flash");
  }
}

// Écoute des données envoyées par le serveur
socket.on("networkData", (data) => {
  // Update texts with flash animations
  updateValueWithFlash(trafficEl, data.traffic);
  updateValueWithFlash(latencyEl, data.latence);
  updateValueWithFlash(tauxErreurEl, data.tauxErreur);
  updateValueWithFlash(disponibiliteEl, data.disponibilite);

  statusTextEl.textContent = data.status;

  // Mise à jour des classes CSS pour le statut
  globalStatusEl.classList.remove("up", "degraded", "down");

  if (data.status === "UP") {
    globalStatusEl.classList.add("up");
  } else if (data.status === "DEGRADED") {
    globalStatusEl.classList.add("degraded");
  } else {
    globalStatusEl.classList.add("down");
  }
});
