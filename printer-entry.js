import { Printer } from '@bcyesil/capacitor-plugin-printer';
import { registerPlugin } from '@capacitor/core';
import { NativeBiometric, BiometryType } from '@capgo/capacitor-native-biometric';
import { LocalNotifications } from '@capacitor/local-notifications';

window.RanahPrinter = Printer;
const RanahSaveFile = registerPlugin('RanahSaveFile');
window.RanahBackup = {
  async exportJson(filename, data) { return await RanahSaveFile.saveFile({ filename, data }); },
  async autoSaveJson(filename, data) { return await RanahSaveFile.autoSaveFile({ filename, data }); }
};

// Native authentication using the Android biometric prompt and device lock screen.
window.RanahSecurity = {
  async check() {
    const result = await NativeBiometric.isAvailable({ useFallback: true });
    // Plugin returns isAvailable; normalize it for the app's settings check.
    return { ...result, deviceIsSecure: !!result.isAvailable };
  },
  async authenticate() {
    return NativeBiometric.verifyIdentity({
      reason: 'Verifikasi untuk membuka RANAH CCTV PROJECT SYSTEM',
      title: 'Keamanan RANAH CCTV',
      subtitle: 'Gunakan sidik jari atau wajah',
      description: 'Autentikasi diperlukan untuk mengakses data aplikasi.',
      maxAttempts: 3,
      allowedBiometryTypes: [
        BiometryType.FINGERPRINT,
        BiometryType.FACE_AUTHENTICATION,
        BiometryType.IRIS_AUTHENTICATION
      ]
    });
  }
};


// Local reminders for installation and maintenance schedules.
window.RanahNotifications = {
  async checkPermissions() { return await LocalNotifications.checkPermissions(); },
  async requestPermissions() { return await LocalNotifications.requestPermissions(); },
  async schedule(id, title, body, at) {
    return await LocalNotifications.schedule({ notifications: [{
      id, title, body, schedule: { at }, smallIcon: 'ic_launcher'
    }] });
  },
  async cancel(id) {
    try { await LocalNotifications.cancel({ notifications: [{ id }] }); } catch (_) {}
  },
  async cancelAll() { return await LocalNotifications.cancelAll(); }
};
