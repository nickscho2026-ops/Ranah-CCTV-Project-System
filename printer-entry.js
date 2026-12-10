import { Printer } from '@bcyesil/capacitor-plugin-printer';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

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
