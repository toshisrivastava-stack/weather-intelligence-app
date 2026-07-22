export type ThemeId = 'frosted' | 'sunset' | 'cyberpunk' | 'aurora' | 'azure';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  previewColors: string[]; // tailwind color classes for preview dots
  orb1: string; // Tailwind class for background orb 1
  orb2: string; // Tailwind class for background orb 2
  orb3: string; // Tailwind class for background orb 3
  canvasBg: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'frosted',
    name: 'Frosted Glass',
    description: 'Deep cosmic slate with blue, emerald, and purple mesh gradient orbs',
    previewColors: ['bg-blue-500', 'bg-emerald-400', 'bg-purple-500'],
    orb1: 'bg-blue-600/30 blur-[130px]',
    orb2: 'bg-emerald-500/25 blur-[150px]',
    orb3: 'bg-purple-600/25 blur-[110px]',
    canvasBg: 'bg-slate-950 text-slate-100',
  },
  {
    id: 'sunset',
    name: 'Sunset Twilight',
    description: 'Warm twilight gradient with glowing amber, coral, and magenta lights',
    previewColors: ['bg-amber-500', 'bg-rose-500', 'bg-indigo-600'],
    orb1: 'bg-amber-500/35 blur-[130px]',
    orb2: 'bg-rose-600/35 blur-[140px]',
    orb3: 'bg-indigo-700/30 blur-[120px]',
    canvasBg: 'bg-stone-950 text-stone-100',
  },
  {
    id: 'cyberpunk',
    name: 'Cyber Neon',
    description: 'Pitch black backdrop with ultra-vibrant electric cyan and magenta orbs',
    previewColors: ['bg-cyan-400', 'bg-fuchsia-500', 'bg-violet-600'],
    orb1: 'bg-cyan-500/35 blur-[120px]',
    orb2: 'bg-fuchsia-600/35 blur-[140px]',
    orb3: 'bg-violet-600/35 blur-[110px]',
    canvasBg: 'bg-black text-cyan-50',
  },
  {
    id: 'aurora',
    name: 'Northern Aurora',
    description: 'Shimmering mint green, teal, and deep blue polar lights',
    previewColors: ['bg-emerald-400', 'bg-teal-300', 'bg-sky-500'],
    orb1: 'bg-emerald-500/30 blur-[130px]',
    orb2: 'bg-teal-400/30 blur-[140px]',
    orb3: 'bg-sky-600/30 blur-[120px]',
    canvasBg: 'bg-zinc-950 text-emerald-50',
  },
  {
    id: 'azure',
    name: 'Azure Daybreak',
    description: 'Deep ocean midnight canvas with vibrant cyan, sky blue, and gold orbs',
    previewColors: ['bg-sky-400', 'bg-cyan-300', 'bg-amber-400'],
    orb1: 'bg-sky-500/35 blur-[120px]',
    orb2: 'bg-cyan-400/30 blur-[140px]',
    orb3: 'bg-amber-400/25 blur-[110px]',
    canvasBg: 'bg-blue-950 text-sky-50',
  },
];
