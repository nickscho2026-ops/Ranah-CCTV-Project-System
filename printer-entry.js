import { Printer } from '@bcyesil/capacitor-plugin-printer';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.RanahPrinter = Printer;
window.RanahBackup = {
  async exportJson(filename, data) {
    const result = await Filesystem.writeFile({
      path: filename,
      data,
      directory: Directory.Documents,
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
