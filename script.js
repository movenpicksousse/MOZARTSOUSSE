/*
  PERSONNALISATION DU CAFÉ
  1) Remplace cafeName par le nom de ton établissement.
  2) Renseigne le nom du réseau Wi-Fi (SSID) et son mot de passe.
  3) Place ton fichier menu.pdf à côté de index.html.
  4) Pour un réseau ouvert, laisse wifiPassword vide et adapte wifiSecurity à "nopass".
*/
const CONFIG = {
  cafeName: "Mozart Café Resto",
  wifiName: "Tunisie_Telecom-2.4G-5EEF",
  wifiPassword: "W2e6dd313b",
  wifiSecurity: "WPA", // "WPA" pour WPA/WPA2/WPA3, "WEP" pour WEP, "nopass" pour réseau ouvert
  hiddenNetwork: false
};

document.addEventListener("DOMContentLoaded", () => {
  document.title = `${CONFIG.cafeName} — Coffee, Moments & Elegance`;
  document.getElementById("cafeName").textContent = CONFIG.cafeName;
  document.getElementById("footerCafeName").textContent = CONFIG.cafeName;
  document.getElementById("wifiNetworkLabel").textContent =
    CONFIG.wifiName === "NOM_DU_WIFI" ? "Réseau : à configurer" : `Réseau : ${CONFIG.wifiName}`;

  const qrContainer = document.getElementById("wifiQr");
  if (CONFIG.wifiName === "NOM_DU_WIFI" || !window.QRCode) return;

  // Format standard Wi-Fi reconnu par la plupart des appareils photo.
  const escapeWifi = (value) => String(value).replace(/([\\;,:"])/g, "\\$1");
  const security = CONFIG.wifiSecurity === "nopass" ? "nopass" : CONFIG.wifiSecurity;
  const passwordPart = security === "nopass" ? "" : `P:${escapeWifi(CONFIG.wifiPassword)};`;
  const wifiPayload = `WIFI:T:${security};S:${escapeWifi(CONFIG.wifiName)};${passwordPart}H:${CONFIG.hiddenNetwork ? "true" : "false"};;`;

  qrContainer.innerHTML = "";
  new QRCode(qrContainer, {
    text: wifiPayload,
    width: 165,
    height: 165,
    colorDark: "#51463d",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M
  });
});
