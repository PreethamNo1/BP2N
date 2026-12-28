export const SITE = {
  name: 'Kadalu',
  tagline: 'Discover coastal Karnataka.',
  description:
    'Discover coastal Karnataka across Udupi, Dakshina Kannada, and Uttara Kannada. Explore coastal destinations, cultural events, and published stays and tours.',
  districts: ['Udupi', 'Dakshina Kannada', 'Uttara Kannada'] as const,
  legacyStoragePrefix: 'udupi_explorer_',
  storagePrefix: 'kadalu_',
  migrationFlagKey: 'kadalu_storage_migrated_v1'
} as const;

/**
 * Migrates any legacy `udupi_explorer_*` localStorage keys to `kadalu_*` once per browser.
 */
export function migrateLegacyStorageKeys(): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.localStorage.getItem(SITE.migrationFlagKey) === '1') return;

    const keysToMigrate: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(SITE.legacyStoragePrefix)) {
        keysToMigrate.push(key);
      }
    }

    for (const oldKey of keysToMigrate) {
      const newKey = SITE.storagePrefix + oldKey.slice(SITE.legacyStoragePrefix.length);
      const val = window.localStorage.getItem(oldKey);
      if (val !== null && window.localStorage.getItem(newKey) === null) {
        window.localStorage.setItem(newKey, val);
      }
      window.localStorage.removeItem(oldKey);
    }

    window.localStorage.setItem(SITE.migrationFlagKey, '1');
  } catch {
    // Ignore storage access errors in restricted contexts
  }
}
