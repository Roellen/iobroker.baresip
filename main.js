\"use strict\";

const utils = require(\"@iobroker/adapter-core\");
const { spawn } = require(\"child_process\");
const path = require(\"path\");

class Baresip extends utils.Adapter {
    constructor(options = {}) {
        super({
            ...options,
            name: \"baresip\",
        });
        this.baresipProcess = null;
    }

    async onReady() {
        this.log.info(\"Baresip adapter gestartet\");

        // baresip starten (prüfen ob installiert)
        this.startBaresip();

        // State-Handler
        this.subscribeStates(\"control.*\");
    }

    onUnload(callback) {
        try {
            if (this.baresipProcess) {
                this.baresipProcess.kill(\"SIGTERM\");
                this.log.info(\"Baresip gestoppt\");
            }
            callback();
        } catch (e) {
            callback();
        }
    }

    onStateChange(id, state) {
        if (!state || state.ack) return;

        if (id.endsWith(\"control.dial\")) {
            this.log.info(`Rufe an: ${state.val}`);
            // TODO: baresip-Befehl zum Wählen
        }
        if (id.endsWith(\"control.accept\")) {
            this.log.info(\"Anruf annehmen\");
            // TODO: baresip-Befehl
        }
        if (id.endsWith(\"control.hangup\")) {
            this.log.info(\"Auflegen\");
            // TODO: baresip-Befehl
        }
    }

    startBaresip() {
        this.log.info(\"Starte baresip...\");
        this.baresipProcess = spawn(\"baresip\", [], {
            cwd: path.join(__dirname, \"..\"),
        });

        this.baresipProcess.stdout.on(\"data\", (data) => {
            this.log.debug(`baresip: ${data}`);
            // TODO: Status auswerten und in States schreiben
        });

        this.baresipProcess.stderr.on(\"data\", (data) => {
            this.log.error(`baresip error: ${data}`);
        });

        this.baresipProcess.on(\"close\", (code) => {
            this.log.warn(`baresip beendet: Code ${code}`);
        });
    }
}

if (module.parent) {
    module.exports = (options) => new Baresip(options);
} else {
    new Baresip();
}