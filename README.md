# ioBroker Baresip Adapter

Dieser Adapter integriert **baresip** (SIP-Client) in ioBroker.  
Damit kannst du SIP-Anrufe direkt aus ioBroker steuern, z. B. für Türsprechstellen oder Telefonanlagen.

Aber Vorsicht! Besser nicht installieren. Ich habe das hier mit ChatGPT zusammengebastelt! :-)

---

## ✨ Features
- Startet und überwacht `baresip`
- Verwaltung von SIP-Accounts über die Admin-UI
- Steuerung per States:
  - `baresip.0.control.dial` → Anruf starten
  - `baresip.0.control.accept` → Anruf annehmen
  - `baresip.0.control.hangup` → Auflegen
- Status-Rückmeldungen:
  - `baresip.0.status.state` → Gesprächsstatus (idle, ringing, in call)
  - `baresip.0.status.lastIncoming` → letzte eingehende Nummer
- Beispielprojekt für VIS (Buttons + Anzeigen)

---

## 📦 Installation

### 1. baresip installieren
Auf deinem ioBroker-Server:
```bash
sudo apt update
sudo apt install baresip
```

### 2. Adapter installieren
Falls dein Repository auf GitHub liegt:
```bash
cd /opt/iobroker
iobroker url https://github.com/Roellen/iobroker.baresip
```

---

## ⚙️ Konfiguration
Im ioBroker-Admin unter **Adapter → Baresip → Einstellungen** kannst du deine SIP-Accounts eintragen (JSON-Format).  
Beispiel:
```json
[
  {
    "uri": "sip:user@domain.de",
    "auth_user": "user",
    "password": "pass",
    "displayname": "Wohnungstür"
  }
]
```

---

## 🎨 VIS-Beispiel
Importiere das JSON aus `visProject.json` (siehe Repository) in dein VIS.  
Du erhältst Buttons für:
- **Anrufen**
- **Annehmen**
- **Auflegen**

sowie Textfelder für:
- **Status**
- **letzte eingehende Nummer**

---

## 🚧 TODO / Ideen
- Auswertung der baresip-Ausgaben und Mapping auf States
- WebRTC-Integration für Audio/Video im Browser
- Erweiterte Admin-UI (statt JSON-Feld)

---

## 📝 Lizenz
MIT License
