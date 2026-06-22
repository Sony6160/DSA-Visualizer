let stack = [];

function renderStack() {
  const container = document.getElementById("stackContainer");
  container.innerHTML = "";

  if (stack.length === 0) {
    container.innerHTML = "<p>Stack is empty</p>";
    return;
  }

  // show top element at top visually
  for (let i = stack.length - 1; i >= 0; i--) {
    const box = document.createElement("div");
    box.className = "stack-box";

    if (i === stack.length - 1) {
      box.classList.add("stack-top");
      box.textContent = stack[i] + " (Top)";
    } else {
      box.textContent = stack[i];
    }

    container.appendChild(box);
  }
}

function pushStack() {
  const input = document.getElementById("stackValue");
  const output = document.getElementById("stackOutput");
  const value = input.value.trim();

  if (value === "") {
    output.textContent = "Please enter a value to push.";
    return;
  }

  stack.push(value);
  output.textContent = value + " pushed into stack.";
  input.value = "";
  renderStack();
}

function popStack() {
  const output = document.getElementById("stackOutput");

  if (stack.length === 0) {
    output.textContent = "Stack is empty. Cannot pop.";
    return;
  }

  const removed = stack.pop();
  output.textContent = removed + " popped from stack.";
  renderStack();
}

function peekStack() {
  const output = document.getElementById("stackOutput");

  if (stack.length === 0) {
    output.textContent = "Stack is empty.";
    return;
  }

  output.textContent = "Top element is " + stack[stack.length - 1];
}

function resetStack() {
  stack = [];
  document.getElementById("stackOutput").textContent = "Stack reset successfully.";
  renderStack();
}

renderStack();