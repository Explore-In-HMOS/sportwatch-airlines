import file from '@system.file';
import { Builder, Message, P2pClient } from './wearengine';
const TAG = 'WatchWearEngine';
const LOG_DOMAIN = 0x0059;

class WatchWearEngineService {
    constructor() {
        this.mobileBundleName = 'mobile-bundle-name';
        this.mobileFingerprint = 'mobile-fingerprint';
        this.p2pClient = new P2pClient();
        this.targetDevice = null;
        this.isInitialized = false;
        this.fileReceiverCallback = null;
        this.onDataReceivedCallback = null;
        this.flightDataCache = null;
    }

    initialize(onDataReceived) {
        try {
            this.onDataReceivedCallback = onDataReceived;
            this.setPeerAppInfo();
            this.checkMobileApp();
            this.registerFileReceiver();
            this.loadFlightDataFromLocal();
            this.isInitialized = true;
            return true;
        } catch (error) {
            console.error(`${TAG}: Initialize error: ${JSON.stringify(error)}`);
            return false;
        }
    }

    setPeerAppInfo() {

        this.p2pClient.setPeerPkgName(this.mobileBundleName);
        console.info(`${TAG}: Peer package name set: ${this.mobileBundleName}`);

        const result = this.p2pClient.setPeerFingerPrint(this.mobileFingerprint);
        if (result?.code) {
            console.error(`${TAG}: setPeerFingerPrint error: ${result.code}`);
        }
    }

    checkMobileApp() {
        const self = this;
        this.p2pClient.ping({
            onSuccess: function() {
                console.info(`${TAG}: Mobile app ping success`);
            },
            onFailure: function() {
                console.warn(`${TAG}: Mobile app ping failed`);
            },
            onPingResult: function(resultCode) {
                console.info(`${TAG}: Ping result code: ${resultCode.code}, data: ${resultCode.data}`);

                if (resultCode.code === 204) {
                    console.warn(`${TAG}: Mobile app not installed on phone`);
                } else if (resultCode.code === 205) {
                    console.info(`${TAG}: Mobile app is installed on phone`);
                }
            }
        });
    }

    registerFileReceiver() {
        const self = this;

        console.info(`${TAG}: Registering file receiver...`);

        this.p2pClient.registerReceiver({
            onSuccess: function() {
                console.info(`${TAG}: File receiver registered successfully`);
            },
            onFailure: function() {
                console.error(`${TAG}: Failed to register file receiver`);
            },
            onReceiveMessage: function(data) {
                if (data?.isFileType) {
                    console.info(`${TAG}: File received: ${data.name}`);
                    self.handleReceivedFile(data);
                } else {
                    console.info(`${TAG}: Message received: ${JSON.stringify(data)}`);
                    self.handleReceivedMessage(data);
                }
            }
        });
    }

    handleReceivedFile(fileData) {
        const self = this;

        console.info(`${TAG}: Processing received file: ${fileData.name}`);
        const filePath = fileData.name;
        file.readText({
            uri: filePath,
            success: function(data) {
                console.info(`${TAG}: File content read successfully, length: ${data.text.length}`);
                try {
                    const flightDataPayload = JSON.parse(data.text);
                    console.info(`${TAG}: Parsed ${flightDataPayload.flights.length} flights, ${flightDataPayload.tickets.length} tickets`);
                    self.flightDataCache = flightDataPayload;
                    self.saveFlightDataToLocal(flightDataPayload);
                    if (self.onDataReceivedCallback) {
                        self.onDataReceivedCallback(flightDataPayload);
                    }
                } catch (parseError) {
                    console.error(`${TAG}: Failed to parse flight data: ${parseError}`);
                }
            },
            fail: function(data, code) {
                console.error(`${TAG}: Failed to read file, code: ${code}, data: ${JSON.stringify(data)}`);
            }
        });
    }

    handleReceivedMessage(message) {
        console.info(`${TAG}: Processing message: ${message}`);
    }

    saveFlightDataToLocal(flightData) {
        const self = this;
        const localPath = 'internal://cache/flight_data_local.json';
        try {
            const jsonString = JSON.stringify(flightData);
            file.writeText({
                uri: localPath,
                text: jsonString,
                success: function() {
                    console.info(`${TAG}: Flight data saved to local storage: ${localPath}`);
                },
                fail: function(data, code) {
                    console.error(`${TAG}: Failed to save local data, code: ${code}`);
                }
            });
        } catch (error) {
            console.error(`${TAG}: Save local error: ${error}`);
        }
    }

    loadFlightDataFromLocal() {
        const self = this;
        const localPath = 'internal://cache/flight_data_local.json';
        file.access({
            uri: localPath,
            success: function() {
                console.info(`${TAG}: Local data file exists, reading...`);
                file.readText({
                    uri: localPath,
                    success: function(data) {
                        try {
                            const flightDataPayload = JSON.parse(data.text);
                            console.info(`${TAG}: Loaded ${flightDataPayload.flights.length} flights from local storage`);
                            self.flightDataCache = flightDataPayload;
                            if (self.onDataReceivedCallback) {
                                self.onDataReceivedCallback(flightDataPayload);
                            }
                        } catch (parseError) {
                            console.error(`${TAG}: Failed to parse local data: ${parseError}`);
                        }
                    },
                    fail: function(data, code) {
                        console.error(`${TAG}: Failed to read local file, code: ${code}`);
                    }
                });
            },
            fail: function() {
                console.info(`${TAG}: No local data file found`);
            }
        });
    }

    sendMessageToPhone(messageText, callbacks) {
        const self = this;
        console.info(`${TAG}: Sending message to phone: ${messageText}`);
        const builder = new Builder();
        builder.setDescription(messageText);
        const message = new Message();
        message.builder = builder;
        this.p2pClient.send(message, {
            onSuccess: function() {
                console.info(`${TAG}: Message sent successfully`);
                callbacks?.onSuccess?.();

            },
            onFailure: function() {
                console.error(`${TAG}: Failed to send message`);
                callbacks?.onFailure?.();

            },
            onSendResult: function(resultCode) {
                console.info(`${TAG}: Send result - code: ${resultCode.code}, data: ${resultCode.data}`);
                callbacks?.onSendResult(resultCode);

            },
            onSendProgress: function(progress) {
                console.info(`${TAG}: Send progress: ${progress}`);
                callbacks?.onSendProgress(progress);

            }
        });
    }

    getCachedFlightData() {
        return this.flightDataCache;
    }

    cleanup() {
        const self = this;
        console.info(`${TAG}: Cleaning up...`);
        this.p2pClient.unregisterReceiver({
            onSuccess: function() {
                console.info(`${TAG}: Receiver unregistered successfully`);
                self.isInitialized = false;
            }
        });
    }

    getIsInitialized() {
        return this.isInitialized;
    }
}
export default new WatchWearEngineService();