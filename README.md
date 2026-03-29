# Real-Time Chat Application

A modern, high-fidelity chat application built with Node.js, Express, and Socket.io.

## Features

- **Real-Time Messaging**: Instant message delivery using WebSocket technology.
- **Sender Identification**: Each participant is identified by a unique, short ID.
- **General Notifications**: Centered system messages for user connections, disconnections, and welcome greetings.
- **Modern UI**: A sleek, dark-themed interface with smooth transitions and responsive layout.
- **Persistence**: Optimized for local development with `nodemon` for hot-reloading.

## Tech Stack

- **Backend**: Node.js, Express, Socket.io
- **Frontend**: Vanilla HTML5, CSS3, JavaScript
- **Styling**: Modern CSS with custom properties (CSS variables)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (Node Package Manager)

### Installation

1. Clone the repository or download the source code.
2. Navigate to the server directory:
   ```bash
   cd server
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and navigate to:
   ```
   http://localhost:3500
   ```
3. Open multiple tabs to test the real-time interaction!

## Project Structure

```bash
chat_app/
├── server/
│   ├── index.js      # Main server-side logic
│   ├── package.json  # Project dependencies and scripts
│   └── public/       # Client-side static files
│       ├── index.html
│       ├── script.js
│       └── style.css
└── README.md
```

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

This project is licensed under the ISC License.
