class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.nextNode = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(key, value) {
    const newNode = new Node(key, value);

    if (!this.head) {
      this.head = newNode;
      return;
    }

    let currentNode = this.head;
    while (currentNode.nextNode) {
      // When a key exists, update its value
      if (currentNode.key === key) {
        currentNode.value = value;
        return;
      }
      currentNode = currentNode.nextNode;
    }

    // If tail Node's key exists, update its value
    if (currentNode.key === key) {
      currentNode.value = value;
      return;
    }

    currentNode.nextNode = newNode;
  }

  find(key) {
    let currentNode = this.head;
    while (currentNode) {
      if (currentNode.key === key) {
        return currentNode;
      }
      currentNode = currentNode.nextNode;
    }
    return null;
  }

  removeNode(key) {
    if (!this.head) {
      return false;
    }

    if (this.head.key === key) {
      this.head = this.head.nextNode;
      return true;
    }

    let currentNode = this.head;
    let previousNode = null;

    while (currentNode) {
      if (currentNode.key === key) {
        previousNode.nextNode = currentNode.nextNode;
        return true;
      }
      previousNode = currentNode;
      currentNode = currentNode.nextNode;
    }

    return false;
  }

  size() {
    let count = 0;
    let currentNode = this.head;
    while(currentNode) {
      count++;
      currentNode = currentNode.nextNode;
    }

    return count;
  }
}

export { Node, LinkedList };
