let linkedList = [];
let highlightedIndex = -1;

function renderLinkedList() {
  const container = document.getElementById("linkedListContainer");
  container.innerHTML = "";

  if (linkedList.length === 0) {
    container.innerHTML = "<p>Linked List is empty</p>";
    return;
  }

  linkedList.forEach((item, index) => {
    const node = document.createElement("div");
    node.className = "node";

    if (index === highlightedIndex) {
      node.classList.add("found");
    }

    node.textContent = item;
    container.appendChild(node);

    if (index !== linkedList.length - 1) {
      const arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.textContent = "→";
      container.appendChild(arrow);
    }
  });

  const nullNode = document.createElement("span");
  nullNode.className = "null-node";
  nullNode.textContent = " → NULL";
  container.appendChild(nullNode);
}

function insertNode() {
  const input = document.getElementById("listValue");
  const output = document.getElementById("listOutput");
  const value = input.value.trim();

  if (value === "") {
    output.textContent = "Please enter a value to insert.";
    return;
  }

  linkedList.push(value);
  highlightedIndex = -1;
  output.textContent = value + " inserted at end of linked list.";
  input.value = "";
  renderLinkedList();
}

function deleteNode() {
  const output = document.getElementById("listOutput");

  if (linkedList.length === 0) {
    output.textContent = "Linked List is empty. Cannot delete.";
    return;
  }

  const removed = linkedList.pop();
  highlightedIndex = -1;
  output.textContent = removed + " deleted from linked list.";
  renderLinkedList();
}

function searchNode() {
  const input = document.getElementById("listValue");
  const output = document.getElementById("listOutput");
  const value = input.value.trim();

  if (value === "") {
    output.textContent = "Please enter a value to search.";
    return;
  }

  const index = linkedList.indexOf(value);

  if (index === -1) {
    highlightedIndex = -1;
    output.textContent = value + " not found in linked list.";
  } else {
    highlightedIndex = index;
    output.textContent = value + " found at position " + (index + 1);
  }

  renderLinkedList();
}

function resetList() {
  linkedList = [];
  highlightedIndex = -1;
  document.getElementById("listOutput").textContent = "Linked List reset successfully.";
  renderLinkedList();
}

renderLinkedList();