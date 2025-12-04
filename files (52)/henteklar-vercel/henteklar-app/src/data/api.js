import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockChildren as defaultChildren } from './mockData';

const STORAGE_KEY = '@henteklar_children_v1';
const HISTORY_KEY = '@henteklar_history_v1';

/**
 * API-modul for håndtering av barn-data
 * Bruker AsyncStorage for React Native (kan enkelt byttes til backend API)
 */

// ====== Storage helpers ======

const loadChildren = async () => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaultChildren));
      return defaultChildren;
    }
    return JSON.parse(raw);
  } catch (error) {
    console.error('Error loading children:', error);
    return defaultChildren;
  }
};

const saveChildren = async (children) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(children));
  } catch (error) {
    console.error('Error saving children:', error);
  }
};

const saveToHistory = async (entry) => {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY);
    const history = raw ? JSON.parse(raw) : [];
    history.unshift({
      ...entry,
      timestamp: new Date().toISOString(),
    });
    // Behold bare siste 100 innslag
    const trimmed = history.slice(0, 100);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error('Error saving history:', error);
  }
};

// ====== API-funksjoner ======

/**
 * Henter alle barn
 */
export const getAllChildren = async () => {
  return await loadChildren();
};

/**
 * Henter barn basert på dato
 * @param {string} date - ISO dato-streng (YYYY-MM-DD)
 */
export const getChildrenByDate = async (date) => {
  // For nå returnerer vi alle barn
  // I en backend ville dette filtrert basert på dato
  const children = await loadChildren();
  return children;
};

/**
 * Henter ett barn basert på ID
 */
export const getChildById = async (id) => {
  const children = await loadChildren();
  return children.find((c) => c.id === id);
};

/**
 * Oppretter et nytt barn
 */
export const createChild = async (childData) => {
  const children = await loadChildren();
  const nextId = 
    children.length === 0 
      ? '1' 
      : String(Math.max(...children.map((c) => parseInt(c.id))) + 1);
  
  const newChild = {
    id: nextId,
    name: childData.name,
    age: parseInt(childData.age),
    group: childData.group || 'Mauren',
    avatar: childData.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2),
    isCheckedIn: false,
    checkedOutAt: undefined,
    parents: childData.parents || [],
  };

  const updated = [...children, newChild];
  await saveChildren(updated);
  
  await saveToHistory({
    action: 'create',
    childId: newChild.id,
    childName: newChild.name,
  });

  return newChild;
};

/**
 * Oppdaterer barn
 */
export const updateChild = async (id, updates) => {
  const children = await loadChildren();
  const updated = children.map((child) =>
    child.id === id ? { ...child, ...updates } : child
  );
  await saveChildren(updated);
  
  await saveToHistory({
    action: 'update',
    childId: id,
    childName: children.find((c) => c.id === id)?.name,
  });

  return updated.find((c) => c.id === id);
};

/**
 * Sletter barn
 */
export const deleteChild = async (id) => {
  const children = await loadChildren();
  const child = children.find((c) => c.id === id);
  const updated = children.filter((c) => c.id !== id);
  await saveChildren(updated);
  
  await saveToHistory({
    action: 'delete',
    childId: id,
    childName: child?.name,
  });

  return true;
};

/**
 * Sjekker inn barn
 */
export const checkInChild = async (id) => {
  const children = await loadChildren();
  const now = new Date();
  const timeString = now.toLocaleTimeString('nb-NO', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const updated = children.map((child) =>
    child.id === id
      ? {
          ...child,
          isCheckedIn: true,
          checkedInAt: timeString,
          checkedOutAt: undefined,
        }
      : child
  );

  await saveChildren(updated);
  
  await saveToHistory({
    action: 'checkIn',
    childId: id,
    childName: children.find((c) => c.id === id)?.name,
    time: timeString,
  });

  return updated.find((c) => c.id === id);
};

/**
 * Sjekker ut barn
 */
export const checkOutChild = async (id) => {
  const children = await loadChildren();
  const now = new Date();
  const timeString = now.toLocaleTimeString('nb-NO', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const updated = children.map((child) =>
    child.id === id
      ? {
          ...child,
          isCheckedIn: false,
          checkedOutAt: timeString,
          checkedInAt: undefined,
        }
      : child
  );

  await saveChildren(updated);
  
  await saveToHistory({
    action: 'checkOut',
    childId: id,
    childName: children.find((c) => c.id === id)?.name,
    time: timeString,
  });

  return updated.find((c) => c.id === id);
};

/**
 * Henter historikk
 * @param {Object} options - Filter options
 * @param {string} options.date - ISO dato-streng
 * @param {string} options.childId - Barn ID
 * @param {number} options.limit - Maks antall resultater
 */
export const getHistory = async (options = {}) => {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    
    let history = JSON.parse(raw);

    // Filtrer basert på dato
    if (options.date) {
      const targetDate = new Date(options.date).toDateString();
      history = history.filter((entry) => {
        const entryDate = new Date(entry.timestamp).toDateString();
        return entryDate === targetDate;
      });
    }

    // Filtrer basert på barn ID
    if (options.childId) {
      history = history.filter((entry) => entry.childId === options.childId);
    }

    // Begrens antall resultater
    if (options.limit) {
      history = history.slice(0, options.limit);
    }

    return history;
  } catch (error) {
    console.error('Error loading history:', error);
    return [];
  }
};

/**
 * Tilbakestiller data til standard mock-data
 */
export const resetData = async () => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaultChildren));
  await AsyncStorage.removeItem(HISTORY_KEY);
  return defaultChildren;
};

/**
 * Legger til notat på barn
 */
export const addNote = async (childId, note) => {
  const children = await loadChildren();
  const updated = children.map((child) =>
    child.id === childId
      ? {
          ...child,
          notes: [
            ...(child.notes || []),
            {
              id: Date.now().toString(),
              text: note,
              timestamp: new Date().toISOString(),
            },
          ],
        }
      : child
  );

  await saveChildren(updated);
  return updated.find((c) => c.id === childId);
};

/**
 * Sletter notat
 */
export const deleteNote = async (childId, noteId) => {
  const children = await loadChildren();
  const updated = children.map((child) =>
    child.id === childId
      ? {
          ...child,
          notes: (child.notes || []).filter((n) => n.id !== noteId),
        }
      : child
  );

  await saveChildren(updated);
  return updated.find((c) => c.id === childId);
};

/*
 * NÅR DERE FÅR BACKEND:
 *  - Bytt implementasjonen i disse funksjonene til fetch()
 *  - Behold samme funksjonsnavn og parametere
 *  - Komponentene trenger ikke endres
 *
 *  Eksempel:
 *  export const getAllChildren = async () => {
 *    const res = await fetch("https://api.dittdomene.no/children", {
 *       headers: { Authorization: "Bearer " + token },
 *    });
 *    return await res.json();
 *  }
 */
