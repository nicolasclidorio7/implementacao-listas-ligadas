// Cada nó guarda um valor e uma referência para o próximo nó.
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

// Lista simplesmente ligada: head aponta para o primeiro nó.
class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  insertAtBeginning(value) {
    const node = new Node(value);
    node.next = this.head;
    this.head = node;
    if (this.tail === null) this.tail = node;
    this.size++;
  }

  insertAtEnd(value) {
    const node = new Node(value);
    if (this.head === null) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.size++;
  }

  remove(value) {
    if (this.head === null) return false;

    if (this.head.value === value) {
      this.head = this.head.next;
      this.size--;
      if (this.head === null) this.tail = null;
      return true;
    }

    let current = this.head;
    while (current.next !== null && current.next.value !== value) {
      current = current.next;
    }

    if (current.next === null) return false;

    if (current.next === this.tail) this.tail = current;
    current.next = current.next.next;
    this.size--;
    return true;
  }

  search(value) {
    let current = this.head;
    while (current !== null) {
      if (current.value === value) return current;
      current = current.next;
    }
    return null;
  }

  toArray() {
    const values = [];
    let current = this.head;
    while (current !== null) {
      values.push(current.value);
      current = current.next;
    }
    return values;
  }

  clear() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }
}

const list = new LinkedList();
const input = document.getElementById("valueInput");
const message = document.getElementById("message");
const listView = document.getElementById("listView");

function showMessage(text, type = "") {
  message.textContent = text;
  message.className = `message ${type}`;
}

function getInputValue() {
  const value = input.value.trim();
  if (!value) {
    showMessage("Digite um valor antes de realizar a operação.", "error");
    input.focus();
    return null;
  }
  return value;
}

function renderList(highlightValue = null) {
  listView.innerHTML = "";
  if (list.head === null) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "NULL";
    listView.appendChild(empty);
  } else {
    let current = list.head;
    let index = 0;
    while (current !== null) {
      const node = document.createElement("div");
      node.className = "node";
      if (highlightValue !== null && current.value === highlightValue) node.classList.add("found");

      const value = document.createElement("strong");
      value.textContent = current.value;
      const position = document.createElement("small");
      position.textContent = `NÓ ${index}`;
      node.append(value, position);
      listView.appendChild(node);

      const arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.textContent = "→";
      listView.appendChild(arrow);
      current = current.next;
      index++;
    }
    const nullNode = document.createElement("span");
    nullNode.className = "null-node";
    nullNode.textContent = "NULL";
    listView.appendChild(nullNode);
  }

  document.getElementById("count").textContent = `${list.size} ${list.size === 1 ? "elemento" : "elementos"}`;
  document.getElementById("headValue").textContent = list.head ? list.head.value : "NULL";
  document.getElementById("tailValue").textContent = list.tail ? list.tail.value : "NULL";
  document.getElementById("sizeValue").textContent = list.size;
}

document.getElementById("addStartBtn").addEventListener("click", () => {
  const value = getInputValue();
  if (value === null) return;
  list.insertAtBeginning(value);
  input.value = "";
  renderList();
  showMessage(`"${value}" foi inserido no início da lista.`, "success");
});

document.getElementById("addEndBtn").addEventListener("click", () => {
  const value = getInputValue();
  if (value === null) return;
  list.insertAtEnd(value);
  input.value = "";
  renderList();
  showMessage(`"${value}" foi inserido no final da lista.`, "success");
});

document.getElementById("removeBtn").addEventListener("click", () => {
  const value = getInputValue();
  if (value === null) return;
  if (list.remove(value)) {
    renderList();
    showMessage(`"${value}" foi removido da lista.`, "success");
  } else {
    showMessage(`O valor "${value}" não foi encontrado.`, "error");
  }
  input.value = "";
});

document.getElementById("searchBtn").addEventListener("click", () => {
  const value = getInputValue();
  if (value === null) return;
  const found = list.search(value);
  renderList(found ? value : null);
  showMessage(found ? `O valor "${value}" está na lista.` : `O valor "${value}" não foi encontrado.`, found ? "success" : "error");
});

document.getElementById("clearBtn").addEventListener("click", () => {
  list.clear();
  renderList();
  document.getElementById("traverseResult").textContent = "A sequência aparecerá aqui.";
  showMessage("A lista foi limpa.", "success");
});

document.getElementById("traverseBtn").addEventListener("click", () => {
  const values = list.toArray();
  document.getElementById("traverseResult").textContent = values.length
    ? `${values.join(" → ")} → NULL`
    : "A lista está vazia.";
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") document.getElementById("addEndBtn").click();
});

renderList();
