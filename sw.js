// === AUFRÄUMEN: HIER MUSS NICHTS GEÄNDERT WERDEN ===
// Früher konnte man die Seite als App speichern. Das gibt es nicht mehr.
// Wer die Seite damals besucht hat, hat noch alte Fassungen auf dem Gerät.
// Diese Datei löscht sie beim nächsten Besuch und schaltet sich dann selbst ab.
//
// Bitte nicht löschen: Ohne diese Datei bleiben die alten Fassungen liegen.
// Neue Seiten müssen hier nicht eingetragen werden.

// Unter diesen Namen wurden die alten Fassungen gespeichert
const ALTE_SPEICHER = ["kirchentagebuch", "strandbegleiter-v1", "strandbegleiter-v2", "strandbegleiter-v3"];

async function aufraeumen() {
    for (const name of ALTE_SPEICHER) {
        await caches.delete(name);
    }
    await self.registration.unregister();
}

// Sofort übernehmen, nicht erst warten, bis alle Seiten geschlossen sind
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (ereignis) => ereignis.waitUntil(aufraeumen()));
