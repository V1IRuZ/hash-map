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
    const newNode = new Node(key, value)

    if(!this.head) {
      this.head = newNode;
    }

    let currentNode = this.head;
    while(currentNode.nextNode) {
      // When a key exists, update its value
      if (currentNode.key === key) {
        return currentNode.value = value;
      }
      currentNode = currentNode.nextNode;
    }

    currentNode.nextNode = newNode;
  }

  find(key) {
    let currentNode = this.head;
    while (currentNode) {
      if (currentNode.key === key) {
        return currentNode.value;
      }
      currentNode = currentNode.nextNode;
    }
    return null;
  }
}

export { Node, LinkedList }
