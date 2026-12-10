import { Printer } from '@bcyesil/capacitor-plugin-printer';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { NativeBiometric, BiometryType } from '@capgo/capacitor-native-biometric';

window.RanahPrinter = Printer;
window.RanahBackup = {
  async exportJson(filename, data) {
    // Write to app cache first: avoids scoped-storage/permission failures
    // on newer Android versions. The Android share sheet lets the user
    // save the exported JSON to Downloads, Drive, or another location.
    const result = await Filesystem.writeFile({
      path: filename,
      data,
      directory: Directory.Cache,
      encoding: 'utf8',
      recursive: true
    });
    await Share.share({
      title: 'Backup RANAH CCTV PROJECT SYSTEM',
      text: 'Simpan file backup data Ranah CCTV ini di tempat aman.',
      url: result.uri,
      dialogTitle: 'Simpan atau bagikan backup'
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
      subtitle: 'Gunakan sidik jari, wajah, atau kunci layar HP',
      description: 'Autentikasi diperlukan untuk mengakses data aplikasi.',
      maxAttempts: 3,
      allowedBiometryTypes: [
        BiometryType.FINGERPRINT,
        BiometryType.FACE_AUTHENTICATION,
        BiometryType.IRIS_AUTHENTICATION
      ]
    });
  },
  async authenticateDeviceCredential() {
    return NativeBiometric.verifyIdentity({
      title: 'Verifikasi Kunci Layar HP',
      subtitle: 'Gunakan pola, PIN, atau sandi perangkat',
      description: 'Verifikasi untuk membuka Ranah Project Management System',
      allowedBiometryTypes: [BiometryType.DEVICE_CREDENTIAL]
    });
  }
};
