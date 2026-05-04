import {
  dashboardStats as defaultStats,
  recentActivity as defaultActivity,
  tilesData as defaultTiles,
  collectionsData as defaultCollections,
  cataloguesData as defaultCatalogues,
  enquiriesData as defaultEnquiries
} from './adminMockData';

// Helper to delay simulation
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

const getFromStorage = (key, defaultData) => {
  try {
    const data = localStorage.getItem(key);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(`Error reading ${key} from localStorage`, e);
  }
  
  // Seed initial data
  localStorage.setItem(key, JSON.stringify(defaultData));
  return defaultData;
};

const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Error writing ${key} to localStorage`, e);
  }
};

const addActivity = (type, title, desc) => {
  const activities = getFromStorage('recentActivity', defaultActivity);
  const newActivity = {
    id: Date.now(),
    type,
    title,
    desc,
    time: 'Just now'
  };
  saveToStorage('recentActivity', [newActivity, ...activities].slice(0, 5));
};

export const mockDb = {
  // Tiles
  getTiles: async () => {
    await delay();
    return getFromStorage('cmsTilesData', []);
  },
  addTile: async (tile) => {
    await delay(800);
    const tiles = getFromStorage('cmsTilesData', []);
    const newTile = { ...tile, id: Date.now() };
    saveToStorage('cmsTilesData', [...tiles, newTile]);
    addActivity('tile_added', 'Tile added', `${newTile.name} added to collections`);
    return newTile;
  },
  updateTile: async (id, updates) => {
    await delay();
    const tiles = getFromStorage('cmsTilesData', []);
    const updatedTiles = tiles.map(t => t.id === id ? { ...t, ...updates } : t);
    saveToStorage('cmsTilesData', updatedTiles);
    addActivity('tile_updated', 'Tile updated', `${updates.name || 'Tile'} was updated`);
    return updatedTiles.find(t => t.id === id);
  },
  deleteTile: async (id) => {
    await delay();
    const tiles = getFromStorage('cmsTilesData', []);
    saveToStorage('cmsTilesData', tiles.filter(t => t.id !== id));
  },

  // Collections
  getCollections: async () => {
    await delay();
    return getFromStorage('cmsCollectionsData', []);
  },
  addCollection: async (collection) => {
    await delay(800);
    const collections = getFromStorage('cmsCollectionsData', []);
    const newCollection = { ...collection, id: Date.now(), tilesCount: 0 };
    saveToStorage('cmsCollectionsData', [...collections, newCollection]);
    addActivity('collection', 'Collection created', `${newCollection.name} collection created`);
    return newCollection;
  },
  updateCollection: async (id, updates) => {
    await delay();
    const collections = getFromStorage('cmsCollectionsData', []);
    const updatedCollections = collections.map(c => c.id === id ? { ...c, ...updates } : c);
    saveToStorage('cmsCollectionsData', updatedCollections);
    return updatedCollections.find(c => c.id === id);
  },
  deleteCollection: async (id) => {
    await delay();
    const collections = getFromStorage('cmsCollectionsData', []);
    saveToStorage('cmsCollectionsData', collections.filter(c => c.id !== id));
  },

  // Catalogues
  getCatalogues: async () => {
    await delay();
    return getFromStorage('cataloguesData', []);
  },
  addCatalogue: async (catalogue) => {
    await delay(800);
    const catalogues = getFromStorage('cataloguesData', []);
    const newCatalogue = { 
      ...catalogue, 
      id: Date.now(), 
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) 
    };
    saveToStorage('cataloguesData', [...catalogues, newCatalogue]);
    addActivity('catalogue', 'Catalogue uploaded', `${newCatalogue.title} PDF published`);
    return newCatalogue;
  },
  deleteCatalogue: async (id) => {
    await delay();
    const catalogues = getFromStorage('cataloguesData', []);
    saveToStorage('cataloguesData', catalogues.filter(c => c.id !== id));
  },

  // Enquiries
  getEnquiries: async () => {
    await delay();
    return getFromStorage('enquiriesData', []);
  },
  updateEnquiryStatus: async (id, status) => {
    await delay();
    const enquiries = getFromStorage('enquiriesData', []);
    const updated = enquiries.map(e => e.id === id ? { ...e, status } : e);
    saveToStorage('enquiriesData', updated);
    addActivity('enquiry', 'Enquiry status updated', `Enquiry status changed to ${status}`);
    return updated.find(e => e.id === id);
  },
  deleteEnquiry: async (id) => {
    await delay();
    const enquiries = getFromStorage('enquiriesData', []);
    saveToStorage('enquiriesData', enquiries.filter(e => e.id !== id));
  },

  // Dashboard Stats & Settings
  getDashboardStats: async () => {
    await delay(300);
    const tiles = getFromStorage('cmsTilesData', []);
    const collections = getFromStorage('cmsCollectionsData', []);
    const enquiries = getFromStorage('enquiriesData', []);
    const catalogues = getFromStorage('cataloguesData', []);
    
    return {
      totalTiles: tiles.length,
      tilesAddedThisWeek: 4, // Simulated
      collections: collections.length,
      collectionsAddedThisMonth: 1, // Simulated
      newEnquiries: enquiries.filter(e => e.status === 'New').length,
      catalogues: catalogues.length,
      latestCatalogue: catalogues.length > 0 ? catalogues[catalogues.length - 1].title : 'None'
    };
  },
  
  getRecentActivity: async () => {
    await delay(300);
    return getFromStorage('recentActivity', defaultActivity);
  },

  // Settings
  getSettings: async () => {
    await delay();
    const defaultSettings = {
      showroomName: 'Sri Lakshmi Tiles and Granite',
      logoUrl: '',
      whatsappNumber: '+91 98765 43210',
      emailAddress: 'contact@showroom.com',
      address: '123 Luxury Avenue, Design District, Mumbai, India'
    };
    return getFromStorage('settingsData', defaultSettings);
  },
  updateSettings: async (settings) => {
    await delay(800);
    saveToStorage('settingsData', settings);
    return settings;
  }
};
