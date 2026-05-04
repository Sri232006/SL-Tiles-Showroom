// Simulates network delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

export class BaseService {
  constructor(storageKey) {
    this.storageKey = storageKey;
  }

  _getData() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error(`Error reading ${this.storageKey}`, e);
      return [];
    }
  }

  _saveData(data) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  _addActivity(action, title, desc) {
    try {
      const stored = localStorage.getItem('recentActivity');
      const activities = stored ? JSON.parse(stored) : [];
      
      let type = 'tile_updated';
      if (this.storageKey === 'enquiriesData') type = 'enquiry';
      else if (this.storageKey === 'cataloguesData') type = 'catalogue';
      else if (this.storageKey === 'cmsCollectionsData') type = 'collection';
      else if (this.storageKey === 'cmsTilesData' && action === 'create') type = 'tile_added';

      const newActivity = {
        id: Date.now(),
        type,
        title,
        desc,
        time: 'Just now'
      };
      localStorage.setItem('recentActivity', JSON.stringify([newActivity, ...activities].slice(0, 5)));
    } catch (e) {
      console.error('Failed to log activity', e);
    }
  }

  async getAll() {
    await delay(300);
    return this._getData();
  }

  async getById(id) {
    await delay(300);
    const data = this._getData();
    return data.find(item => item.id === id);
  }

  async paginate({ page = 1, limit = 10, search = '', filterKey = '', filterValue = '' }) {
    await delay(400); // Simulate network load
    let data = this._getData();

    // 1. Filter
    if (filterKey && filterValue) {
      data = data.filter(item => item[filterKey] === filterValue);
    }

    // 2. Search
    if (search) {
      const lowerSearch = search.toLowerCase();
      data = data.filter(item => 
        Object.values(item).some(val => 
          String(val).toLowerCase().includes(lowerSearch)
        )
      );
    }

    // 3. Sort (newest first based on createdAt or id)
    data.sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);
      return dateB - dateA;
    });

    // 4. Paginate
    const totalItems = data.length;
    const totalPages = Math.ceil(totalItems / limit) || 1;
    const currentPage = Math.max(1, Math.min(page, totalPages));
    
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedData = data.slice(startIndex, endIndex);

    return {
      data: paginatedData,
      pagination: {
        totalItems,
        totalPages,
        currentPage,
        limit
      }
    };
  }

  async create(item) {
    await delay(600);
    const data = this._getData();
    const newItem = { 
      ...item, 
      id: `${this.storageKey.slice(0,3)}-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this._saveData([...data, newItem]);
    
    const itemName = item.name || item.title || item.customer || 'Item';
    this._addActivity('create', `${this.storageKey.replace('Data', '').replace('cms', '')} added`, `${itemName} was added.`);
    
    return newItem;
  }

  async update(id, updates) {
    await delay(500);
    const data = this._getData();
    const updatedData = data.map(item => item.id === id ? { ...item, ...updates } : item);
    this._saveData(updatedData);
    
    const item = updatedData.find(item => item.id === id);
    const itemName = item?.name || item?.title || item?.customer || 'Item';
    this._addActivity('update', `${this.storageKey.replace('Data', '').replace('cms', '')} updated`, `${itemName} was updated.`);
    
    return item;
  }

  async delete(id) {
    await delay(500);
    const data = this._getData();
    this._saveData(data.filter(item => item.id !== id));
    return true;
  }
}
