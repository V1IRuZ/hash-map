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
    const index = this.hash(key);

    if (!this.buckets[index]) {
      const newList = new LinkedList();
      newList.append(key, value);
      this.buckets[index] = newList;
      return;
    }

    const list = this.buckets[index];
    list.append(key, value);

    this.resize();
  }

  get(key) {
    const index = this.hash(key);

    if (!this.buckets[index]) {
      return null;
    }

    const foundNode = this.buckets[index].find(key);
    if (foundNode) {
      return foundNode.value;
    }

    return null;
  }

  has(key) {
    const index = this.hash(key);
    const emptyBucket = !this.buckets[index];

    if (emptyBucket) {
      return false;
    }

    const foundNode = this.buckets[index].find(key);
    if (foundNode) {
      return true;
    }

    return false;
  }

  remove(key) {
    const index = this.hash(key);
    if (!this.buckets[index]) {
      return false;
    }

    const wasRemoved = this.buckets[index].removeNode(key);
    if (!wasRemoved) {
      return false;
    }

    if (!this.buckets[index].head) {
      this.buckets[index] = null;
    }

    return true;
  }

  length() {
    let storedKeys = 0;
    for (const bucket of this.buckets) {
      if (bucket) {
        storedKeys = storedKeys + bucket.size();
      }
    }
    return storedKeys;
  }

  clear() {
    this.capacity = 16;
    this.buckets = new Array(this.capacity).fill(null);
    return;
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
      const newIndex = this.hash(key);

      if (!this.buckets[newIndex]) {
        const newList = new LinkedList();
        newList.append(key, value);
        this.buckets[newIndex] = newList;
      } else {
        const list = this.buckets[newIndex];
        list.append(key, value);
      }
    });
  }
}
