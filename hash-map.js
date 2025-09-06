import { Node, LinkedList } from "./linked-list.js";

export default class HashMap {
  constructor() {
    this.capacity = 16;
    this.loadFactor = 0.75;
    this.buckets = new Array(this.capacity).fill(null);
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
      hashCode = hashCode % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    const hashKey = this.hash(key);

    if (!this.buckets[hashKey]) {
      const newList = new LinkedList();
      newList.append(key, value);
      this.buckets[hashKey] = newList;
      return;
    }

    const list = this.buckets[hashKey];
    list.append(key, value);

    this.resize();
  }

  get(key) {
    const hashKey = this.hash(key);

    if (!this.buckets[hashKey]) {
      return null;
    }

    const foundNode = this.buckets[hashKey].find(key);
    if (foundNode) {
      return foundNode.value;
    }

    return null;
  }

  has(key) {
    const hashKey = this.hash(key);
    const emptyBucket = !this.buckets[hashKey];

    if (emptyBucket) {
      return false;
    }

    const foundNode = this.buckets[hashKey].find(key);
    if (foundNode) {
      return true;
    }

    return false;
  }

  remove(key) {
    const hashKey = this.hash(key);
    if (!this.buckets[hashKey]) {
      return false;
    }

    const wasRemoved = this.buckets[hashKey].removeNode(key);
    if (!wasRemoved) {
      return false;
    }

    if (!this.buckets[hashKey].head) {
      this.buckets[hashKey] = null;
    }

    return true;
  }

  length() {
    let storedKeys = 0;
    for (let bucket of this.buckets) {
      if (bucket) {
        storedKeys = storedKeys + bucket.size();
      }
    }
    return storedKeys;
  }

  clear() {
    return this.buckets.fill(null);
  }

  keys() {
    let storedKeys = [];

    for (const bucket of this.buckets) {
      if (bucket) {
        let currentNode = bucket.head;
        while (currentNode) {
          storedKeys.push(currentNode.key);
          currentNode = currentNode.nextNode;
        }
      }
    }

    return storedKeys;
  }

  values() {
    let storedValues = [];

    for (const bucket of this.buckets) {
      if (bucket) {
        let currentNode = bucket.head;
        while (currentNode) {
          storedValues.push(currentNode.value);
          currentNode = currentNode.nextNode;
        }
      }
    }

    return storedValues;
  }

  entries() {
    let keyValuePairs = [];

    for (const bucket of this.buckets) {
      if (bucket) {
        let currentNode = bucket.head;
        while (currentNode) {
          const pair = [currentNode.key, currentNode.value];
          keyValuePairs.push(pair);
          currentNode = currentNode.nextNode;
        }
      }
    }

    return keyValuePairs;
  }

  resize() {
    const currentLoad = this.length() / this.capacity;
    if (currentLoad <= this.loadFactor) {
      return;
    }

    const oldBuckets = this.entries();
    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null);

    oldBuckets.forEach(([key, value]) => {
      const newHashKey = this.hash(key);

      if (!this.buckets[newHashKey]) {
        const newList = new LinkedList();
        newList.append(key, value);
        this.buckets[newHashKey] = newList;
      } else {
        const list = this.buckets[newHashKey];
        list.append(key, value);
      }
    });
  }
}
