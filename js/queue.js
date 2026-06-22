let queue = [];

function renderQueue() {
  const container = document.getElementById("queueContainer");
  container.innerHTML = "";

  if (queue.length === 0) {
    container.innerHTML = "<p>Queue is empty</p>";
    return;
  }

  queue.forEach((item, index) => {
    const box = document.createElement("div");
    box.className = "queue-box";

    if (index === 0 && index === queue.length - 1) {
      box.textContent = "F/R: " + item;
      box.classList.add("queue-front");
    } else if (index === 0) {
      box.textContent = "F: " + item;
      box.classList.add("queue-front");
    } else if (index === queue.length - 1) {
      box.textContent = item + " :R";
      box.classList.add("queue-rear");
    } else {
      box.textContent = item;
    }

    container.appendChild(box);
  });
}

function enqueue() {
  const input = document.getElementById("queueValue");
  const output = document.getElementById("queueOutput");
  const value = input.value.trim();

  if (value === "") {
    output.textContent = "Please enter a value to enqueue.";
    return;
  }

  queue.push(value);
  output.textContent = value + " inserted into queue.";
  input.value = "";
  renderQueue();
}

function dequeue() {
  const output = document.getElementById("queueOutput");

  if (queue.length === 0) {
    output.textContent = "Queue is empty. Cannot dequeue.";
    return;
  }

  const removed = queue.shift();
  output.textContent = removed + " removed from queue.";
  renderQueue();
}

function frontElement() {
  const output = document.getElementById("queueOutput");

  if (queue.length === 0) {
    output.textContent = "Queue is empty.";
    return;
  }

  output.textContent = "Front element is " + queue[0];
}

function resetQueue() {
  queue = [];
  document.getElementById("queueOutput").textContent = "Queue reset successfully.";
  renderQueue();
}

renderQueue();