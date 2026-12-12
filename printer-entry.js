import { Printer } from '@bcyesil/capacitor-plugin-printer';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { NativeBiometric, BiometryType } from '@capgo/capacitor-native-biometric';

window.RanahPrinter = Printer;
window.RanahBackup = {
  async exportJson(filename, data) {
    // Simpan langsung ke folder Documents perangkat, tanpa membuka menu berbagi.
    const result = await Filesystem.writeFile({
      path: filename,
      data,
      directory: Directory.Documents,
      encoding: 'utf8',
      recursive: true
    });
    return result;
  }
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
