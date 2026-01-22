import { Preferences } from '@capacitor/preferences';
import { Capacitor } from '@capacitor/core';

/**
 * Storage utility that works across web and native platforms
 * Uses Capacitor Preferences on native, localStorage on web
 */
const storage = {
  /**
   * Get a value from storage
   * @param {string} key - The key to retrieve
   * @returns {Promise<{value: string|null}>}
   */
  async get(key) {
    if (Capacitor.isNativePlatform()) {
      return await Preferences.get({ key });
    } else {
      const value = localStorage.getItem(key);
      return { value };
    }
  },

  /**
   * Set a value in storage
   * @param {string} key - The key to set
   * @param {string} value - The value to store
   * @returns {Promise<void>}
   */
  async set(key, value) {
    if (Capacitor.isNativePlatform()) {
      await Preferences.set({ key, value });
    } else {
      localStorage.setItem(key, value);
    }
  },

  /**
   * Remove a value from storage
   * @param {string} key - The key to remove
   * @returns {Promise<void>}
   */
  async delete(key) {
    if (Capacitor.isNativePlatform()) {
      await Preferences.remove({ key });
    } else {
      localStorage.removeItem(key);
    }
  },

  /**
   * Clear all storage
   * @returns {Promise<void>}
   */
  async clear() {
    if (Capacitor.isNativePlatform()) {
      await Preferences.clear();
    } else {
      localStorage.clear();
    }
  }
};

// Make storage available globally for the component
if (typeof window !== 'undefined') {
  window.storage = storage;
}

export default storage;
