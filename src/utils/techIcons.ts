import * as si from 'simple-icons';

const slugMap: Record<string, string> = {
  'TypeScript': 'typescript',
  'Node.js': 'nodedotjs',
  'Go': 'go',
  'Gin': 'gin',
  'C#': 'dotnet',
  'C# / .NET': 'dotnet',
  '.NET': 'dotnet',
  'ASP.NET': 'dotnet',
  'Python': 'python',
  'React': 'react',
  'React Native': 'react',
  'Astro': 'astro',
  'HTML & CSS': 'html5',
  'HTML': 'html5',
  'CSS': 'css',
  'Bootstrap': 'bootstrap',
  'MySQL': 'mysql',
  'MongoDB': 'mongodb',
  'SQLite': 'sqlite',
  'Git': 'git',
  'Linux': 'linux',
  'Firebase': 'firebase',
  'Express': 'express',
  'Express.js': 'express',
  'NestJS': 'nestjs',
  'Expo': 'expo',
  'Vite': 'vite',
  'React Router': 'reactrouter',
  'JWT': 'jsonwebtokens',
  'MinIO': 'minio',
  'Tauri': 'tauri',
  'Redux Toolkit': 'redux',
  'FastAPI': 'fastapi',
  'Bun': 'bun',
  'Tailwind CSS': 'tailwindcss',
  'Jira': 'jira',
  'REST APIs': 'openapiinitiative',
  'Docker': 'docker',
};

// Generic "</>" glyph for techs Simple Icons doesn't have
// (Entity Framework, MVC, SQL Server, GORM, Clean Architecture...).
const FALLBACK_PATH =
  'M8.7 16.3 4.4 12l4.3-4.3-1.4-1.4L1.6 12l5.7 5.7zm6.6 0 4.3-4.3-4.3-4.3 1.4-1.4 5.7 5.7-5.7 5.7zM13.6 4l1.9.5-5.1 15.5-1.9-.5z';

// Relative luminance (0 = black, 1 = white) of a brand color.
function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Icon for a tech name. `hex` is the brand color, or null when that color
 * would disappear on a dark or light background (black Bun/Express/JWT,
 * navy SQLite...). Callers then use currentColor so it follows the theme.
 */
export function getTechIcon(name: string): { path: string; hex: string | null } {
  const slug = slugMap[name];
  const key = slug ? 'si' + slug.charAt(0).toUpperCase() + slug.slice(1) : '';
  const icon = (si as Record<string, { path: string; hex: string } | undefined>)[key];
  if (!icon) return { path: FALLBACK_PATH, hex: null };
  const l = luminance(icon.hex);
  return { path: icon.path, hex: l < 0.06 || l > 0.8 ? null : icon.hex };
}
