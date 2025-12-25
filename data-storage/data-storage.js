class DataStorage {
  store = new Map();

  set(key, value) {
    this.store.set(key, value);
  }

  get(key) {
    return this.store.get(key);
  }
}

export const dataStorage = new DataStorage();
