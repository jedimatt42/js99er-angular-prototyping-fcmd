import {Injectable} from '@angular/core';
import {RAMType, Setting, Settings, PSGType, TIPIType, VDPType, DiskType, RAMDiskType} from '../classes/settings';
import {CommandDispatcherService} from './command-dispatcher.service';
import {EventDispatcherService} from './event-dispatcher.service';

@Injectable()
export class SettingsService {

    private readonly settings: Settings;
    private persistent = true;
    private storage: Storage;

    constructor(
        private commandDispatcherService: CommandDispatcherService,
        private eventDispatcherService: EventDispatcherService
    ) {
        this.settings = new Settings();
        this.loadState();
    }

    loadState() {
        if (this.persistent && window.localStorage) {
            const storage = window.localStorage;
            if (storage.getItem('psg') != null) {
                this.settings.setPSG(storage.getItem('psg') as PSGType);
            }
            if (storage.getItem('ram') != null) {
                this.settings.setRAM(storage.getItem('ram') as RAMType);
            }
            if (storage.getItem('vdp') != null) {
                this.settings.setVDP(storage.getItem('vdp') as VDPType);
            }
            if (storage.getItem('enableSound') != null) {
                this.settings.setSoundEnabled(storage.getItem('enableSound') === 'true');
            }
            if (storage.getItem('enableSpeech') != null) {
                this.settings.setSpeechEnabled(storage.getItem('enableSpeech') === 'true');
            }
            if (storage.getItem('enablePCKeyboard') != null) {
                this.settings.setPCKeyboardEnabled(storage.getItem('enablePCKeyboard') === 'true');
            }
            if (storage.getItem('enableMapArrowKeysToFctnSDEX') != null) {
                this.settings.setMapArrowKeysEnabled(storage.getItem('enableMapArrowKeysToFctnSDEX') === 'true');
            }
            if (storage.getItem('enableGoogleDrive') != null) {
                this.settings.setGoogleDriveEnabled(storage.getItem('enableGoogleDrive') === 'true');
            }
            if (storage.getItem('enableGRAM') != null) {
                this.settings.setGRAMEnabled(storage.getItem('enableGRAM') === 'true');
            }
            if (storage.getItem('enablePixelated') != null) {
                this.settings.setPixelatedEnabled(storage.getItem('enablePixelated') === 'true');
            }
            if (storage.getItem('enablePauseOnFocusLost') != null) {
                this.settings.setPauseOnFocusLostEnabled(storage.getItem('enablePauseOnFocusLost') === 'true');
            }
            if (storage.getItem('tipi') != null) {
                this.settings.setTIPI(storage.getItem('tipi') as TIPIType);
            }
            if (storage.getItem('TIPIWebsocketURI') != null) {
                this.settings.setTIPIWebsocketURI(storage.getItem('TIPIWebsocketURI'));
            }
            if (storage.getItem('enableDebugReset') != null) {
                this.settings.setDebugResetEnabled(storage.getItem('enableDebugReset') === 'true');
            }
            if (storage.getItem('enableH264Codec') != null) {
                this.settings.setH264CodecEnabled(storage.getItem('enableH264Codec') === 'true');
            }
            if (storage.getItem('disk') != null) {
                this.settings.setDisk(storage.getItem('disk') as DiskType);
            }
            if (storage.getItem('enablePCode') != null) {
                this.settings.setPCodeEnabled(storage.getItem('enablePCode') === 'true');
            }
            if (storage.getItem('ramDisk') != null) {
                this.settings.setRAMDisk(storage.getItem('ramDisk') as RAMDiskType);
            }
            if (storage.getItem('enableSIDMaster') != null) {
                this.settings.setSIDMasterEnabled(storage.getItem('enableSIDMaster') === 'true');
            }
            if (storage.getItem('enableConsoleBanking') != null) {
                this.settings.setConsoleBankingEnabled(storage.getItem('enableConsoleBanking') === 'true');
            }
            if (storage.getItem('consoleRomData') != null) {
                const arr = JSON.parse(storage.getItem('consoleRomData')!);
                this.settings.setConsoleRomData(new Uint8Array(arr));
            }
            if (storage.getItem('enableSamsZeroWaitState') != null) {
                this.settings.setSamsZeroWaitStateEnabled(storage.getItem('enableSamsZeroWaitState') === 'true');
            }
            const enableCustomGroms = storage.getItem('enableCustomGroms');
            if (enableCustomGroms != null) {
                this.settings.setCustomGromsEnabled(enableCustomGroms === 'true');
            } else if (storage.getItem('grom1Data') != null) {
                // Preserve GROM 1 replacements saved before the custom GROM toggle existed.
                this.settings.setCustomGromsEnabled(true);
            }
            for (let grom = 0; grom < 3; grom++) {
                const value = storage.getItem(`grom${grom}Data`);
                if (value != null) {
                    const arr = JSON.parse(value);
                    this.settings.setGromData(grom, new Uint8Array(arr));
                }
            }
            this.storage = storage;
        }
    }

    getSettings(): Settings {
        return this.settings;
    }

    setSettings(otherSettings: any) {
        this.settings.copyFrom(otherSettings);
    }

    getPSG(): PSGType {
        return this.settings.getPSG();
    }

    setPSG(psg: PSGType) {
        if (psg !== this.settings.getPSG()) {
            this.settings.setPSG(psg);
            if (this.persistent && this.storage) {
                this.storage.setItem('psg', psg);
            }
            this.commandDispatcherService.changeSetting(Setting.PSG, psg);
        }
    }

    isSIDMasterEnabled() {
        return this.settings.isSIDMasterEnabled();
    }

    setSIDMasterEnabled(enabled: boolean) {
        if (enabled !== this.settings.isSIDMasterEnabled()) {
            this.settings.setSIDMasterEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableSIDMaster', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.SID_MASTER, enabled);
        }
    }

    isSoundEnabled() {
        return this.settings.isSoundEnabled();
    }

    setSoundEnabled(enabled: boolean) {
        if (enabled !== this.settings.isSoundEnabled()) {
            this.settings.setSoundEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableSound', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.SOUND, enabled);
        }
    }

    isSpeechEnabled() {
        return this.settings.isSpeechEnabled();
    }

    setSpeechEnabled(enabled: boolean) {
        if (enabled !== this.settings.isSpeechEnabled()) {
            this.settings.setSpeechEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableSpeech', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.SPEECH, enabled);
        }
    }

    getRAM(): RAMType {
        return this.settings.getRAM();
    }

    setRAM(ram: RAMType) {
        if (ram !== this.settings.getRAM()) {
            this.settings.setRAM(ram);
            if (this.persistent && this.storage) {
                this.storage.setItem('ram', ram);
            }
            this.commandDispatcherService.changeSetting(Setting.RAM, ram);
        }
    }

    isSamsZeroWaitStateEnabled(): boolean {
        return this.settings.isSamsZeroWaitStateEnabled();
    }

    setSamsZeroWaitStateEnabled(enabled: boolean) {
        if (enabled !== this.settings.isSamsZeroWaitStateEnabled()) {
            this.settings.setSamsZeroWaitStateEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableSamsZeroWaitState', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.SAMS_WAIT_STATE, enabled);
        }
    }

    getVDP(): VDPType {
        return this.settings.getVDP();
    }

    setVDP(vdp: VDPType) {
        if (vdp !== this.settings.getVDP()) {
            this.settings.setVDP(vdp);
            if (this.persistent && this.storage) {
                this.storage.setItem('vdp', vdp);
            }
            this.commandDispatcherService.changeSetting(Setting.VDP, vdp);
        }
    }

    isPCKeyboardEnabled() {
        return this.settings.isPCKeyboardEnabled();
    }

    setPCKeyboardEnabled(enabled: boolean) {
        if (enabled !== this.settings.isPCKeyboardEnabled()) {
            this.settings.setPCKeyboardEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enablePCKeyboard', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.PC_KEYBOARD, enabled);
        }
    }

    isMapArrowKeysToFctnSDEXEnabled() {
        return this.settings.isMapArrowKeysEnabled();
    }

    setMapArrowKeysEnabled(enabled: boolean) {
        if (enabled !== this.settings.isMapArrowKeysEnabled()) {
            this.settings.setMapArrowKeysEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableMapArrowKeysToFctnSDEX', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.MAP_ARROW_KEYS, enabled);
        }
    }

    isGoogleDriveEnabled() {
        return this.settings.isGoogleDriveEnabled();
    }

    setGoogleDriveEnabled(enabled: boolean) {
        if (enabled !== this.settings.isGoogleDriveEnabled()) {
            this.settings.setGoogleDriveEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableGoogleDrive', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.GOOGLE_DRIVE, enabled);
        }
    }

    isGRAMEnabled() {
        return this.settings.isGRAMEnabled();
    }

    setGRAMEnabled(enabled: boolean) {
        if (enabled !== this.settings.isGRAMEnabled()) {
            this.settings.setGRAMEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableGRAM', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.GRAM, enabled);
        }
    }

    isPixelatedEnabled() {
        return this.settings.isPixelatedEnabled();
    }

    setPixelatedEnabled(enabled: boolean) {
        if (enabled !== this.settings.isPixelatedEnabled()) {
            this.settings.setPixelatedEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enablePixelated', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.PIXELATED, enabled);
        }
    }

    isPauseOnFocusLostEnabled() {
        return this.settings.isPauseOnFocusLostEnabled();
    }

    setPauseOnFocusLostEnabled(enabled: boolean) {
        if (enabled !== this.settings.isPauseOnFocusLostEnabled()) {
            this.settings.setPauseOnFocusLostEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enablePauseOnFocusLost', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.PAUSE_ON_FOCUS_LOST, enabled);
        }
    }

    getTIPI(): TIPIType {
        return this.settings.getTIPI();
    }

    setTIPI(tipi: TIPIType) {
        if (tipi !== this.settings.getTIPI()) {
            this.settings.setTIPI(tipi);
            if (this.persistent && this.storage) {
                this.storage.setItem('tipi', tipi);
            }
            this.commandDispatcherService.changeSetting(Setting.TIPI, tipi);
        }
    }

    getTIPIWebsocketURI() {
        return this.settings.getTIPIWebsocketURI();
    }

    setTIPIWebsocketURI(value: string) {
        this.settings.setTIPIWebsocketURI(value);
        if (this.persistent && this.storage) {
            this.storage.setItem('TIPIWebsocketURI', value);
        }
        this.commandDispatcherService.changeSetting(Setting.TIPI_WEBSOCKET_URI, value);
    }

    restoreSettings(settings: Settings) {
        this.settings.copyFrom(settings);
        this.commandDispatcherService.changeSettings(settings);
        this.eventDispatcherService.settingsRestored();
    }

    isDebugResetEnabled() {
        return this.settings.isDebugResetEnabled();
    }

    setDebugResetEnabled(enabled: boolean) {
        if (enabled !== this.settings.isDebugResetEnabled()) {
            this.settings.setDebugResetEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableDebugReset', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.DEBUG_RESET, enabled);
        }
    }

    isH264CodecEnabled() {
        return this.settings.isH264CodexEnabled();
    }

    setH264CodecEnabled(enabled: boolean) {
        if (enabled !== this.settings.isH264CodexEnabled()) {
            this.settings.setH264CodecEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableH264Codec', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.H264_CODEC, enabled);
        }
    }

    getDisk() {
        return this.settings.getDisk();
    }

    setDisk(disk: DiskType) {
        if (disk !== this.settings.getDisk()) {
            this.settings.setDisk(disk);
            if (this.persistent && this.storage) {
                this.storage.setItem('disk', disk);
                this.commandDispatcherService.changeSetting(Setting.DISK, disk);
            }
        }
    }

    isPCodeEnabled() {
        return this.settings.isPCodeEnabled();
    }

    setPCodeEnabled(enabled: boolean) {
        if (enabled !== this.settings.isPCodeEnabled()) {
            this.settings.setPCodeEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enablePCode', enabled ? 'true' : 'false');
                this.commandDispatcherService.changeSetting(Setting.PCODE, enabled);
            }
        }
    }

    getRAMDisk() {
        return this.settings.getRAMDisk();
    }

    setRAMDisk(ramDisk: RAMDiskType) {
        if (ramDisk !== this.settings.getRAMDisk()) {
            this.settings.setRAMDisk(ramDisk);
            if (this.persistent && this.storage) {
                this.storage.setItem('ramDisk', ramDisk);
                this.commandDispatcherService.changeSetting(Setting.RAM_DISK, ramDisk);
            }
        }
    }

    isConsoleBankingEnabled(): boolean {
        return this.settings.isConsoleBankingEnabled();
    }

    setConsoleBankingEnabled(enabled: boolean) {
        if (enabled !== this.settings.isConsoleBankingEnabled()) {
            this.settings.setConsoleBankingEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableConsoleBanking', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.CONSOLE_BANK, enabled);
        }
    }

    isCustomGromsEnabled(): boolean {
        return this.settings.isCustomGromsEnabled();
    }

    setCustomGromsEnabled(enabled: boolean) {
        if (enabled !== this.settings.isCustomGromsEnabled()) {
            this.settings.setCustomGromsEnabled(enabled);
            if (this.persistent && this.storage) {
                this.storage.setItem('enableCustomGroms', enabled ? 'true' : 'false');
            }
            this.commandDispatcherService.changeSetting(Setting.CUSTOM_GROM, enabled);
        }
    }

    getGromData(grom: number): Uint8Array | null {
        return this.settings.getGromData(grom);
    }

    setGromData(grom: number, data: Uint8Array | null) {
        this.settings.setGromData(grom, data);
        if (this.persistent && this.storage) {
            const key = `grom${grom}Data`;
            if (data) {
                this.storage.setItem(key, JSON.stringify(Array.from(data)));
            } else {
                this.storage.removeItem(key);
            }
        }
    }

    getConsoleRomData(): Uint8Array | null {
        return this.settings.getConsoleRomData();
    }

    setConsoleRomData(data: Uint8Array | null) {
        this.settings.setConsoleRomData(data);
        if (this.persistent && this.storage) {
            if (data) {
                this.storage.setItem('consoleRomData', JSON.stringify(Array.from(data)));
            } else {
                this.storage.removeItem('consoleRomData');
            }
        }
    }

}
