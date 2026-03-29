const socket = io("http://localhost:3500");

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value) {
    // Send message to server
    socket.emit("message", input.value);

    // Optimistically add message to UI as 'sent'
    const id = socket.id ? socket.id.slice(0, 6) : "Me";
    addMessage(`${id}: ${input.value}`, "sent");
    input.value = "";
  }
});

socket.on("message", (msg) => {
  console.log("Received message:", msg);

  // Check if it's a general message (system/connection)
  let type = "received";
  if (
    msg.endsWith("connected") ||
    msg.endsWith("disconnected") ||
    msg === "Welcome to the chat!"
  ) {
    type = "general";
  }

  addMessage(msg, type);
});

function addMessage(text, type) {
  const item = document.createElement("li");
  item.textContent = text;
  item.classList.add(type);
  messages.appendChild(item);
  window.scrollTo(0, document.body.scrollHeight);

  // Auto-scroll the messages container
  messages.scrollTop = messages.scrollHeight;
}

input.addEventListener("keypress", () => {
  socket.emit("activity", socket.id.slice(0, 6));
});
