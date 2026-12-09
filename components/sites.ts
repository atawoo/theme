import download from '../icons/download.png';
import ink from '../icons/ink.png';
import studio from '../icons/studio.png';

export interface Site {
  key: string;
  name: string;
  url: string;
  icon: string;
}

export const SITES: Site[] = [
  { key: 'studio', name: 'awoo.studio', url: 'https://awoo.studio', icon: studio },
  { key: 'ink', name: 'awoo.ink', url: 'https://awoo.ink', icon: ink },
  { key: 'download', name: 'awoo.download', url: 'https://awoo.download', icon: download },
];
