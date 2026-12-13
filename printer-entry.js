import { Printer } from '@bcyesil/capacitor-plugin-printer';
import { registerPlugin } from '@capacitor/core';
import { NativeBiometric, BiometryType } from '@capgo/capacitor-native-biometric';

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
