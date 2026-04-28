# VoterEd: Indian Election Assistant

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Cloud Run](https://img.shields.io/badge/Deployed_on-Cloud_Run-blue?logo=google-cloud&logoColor=white)](https://election-assistant-509169833205.us-central1.run.app)

**VoterEd** is a premium, interactive educational platform designed to empower Indian citizens with comprehensive knowledge about the world's largest democratic process. Built with a focus on modern UX/UI, the app provides an engaging way to learn about election timelines, key terminology, and voting technology.

---

## 🚀 Live Demo
Access the live application here: [Indian Election Assistant Portal](https://election-assistant-509169833205.us-central1.run.app)

---

## 📊 System Architecture

The following diagram illustrates the deployment architecture and user interaction flow:

```mermaid
graph TD
    User((Citizen User)) -->|Interacts| UI[React Frontend Dashboard]
    subgraph "Google Cloud Platform"
        UI -->|Hosted on| CloudRun[Cloud Run Container]
        CloudRun -->|Served by| Nginx[Nginx Web Server]
        CloudRun -->|Built by| CloudBuild[Cloud Build]
    end
    UI -->|Uses| Data[Static Election Data]
    UI -->|Modules| Timeline[Election Timeline]
    UI -->|Modules| Quiz[Interactive Quiz]
    UI -->|Modules| Chat[Assistant Chatbot]
    UI -->|Modules| Cards[Flashcards]
```

---

## 🔄 Application User Flow

How users navigate through the learning experience:

```mermaid
sequenceDiagram
    participant U as User
    participant H as Hero Dashboard
    participant M as Learning Modules
    participant Q as Knowledge Test

    U->>H: Access Dashboard
    H->>U: Show Election Statistics
    U->>M: Navigate to Election Process
    M->>U: Display 10-Step Timeline
    U->>M: Flip Flashcards
    M->>U: Explain Key Terms (EVM, VVPAT, MCC)
    U->>Q: Start Knowledge Quiz
    Q->>U: Interactive Questions & Feedback
    Q->>U: Final Score & Achievement
```

---

## ✨ Key Features

- **Interactive 10-Step Timeline**: A visual journey from the delimitation of constituencies to the final declaration of results.
- **AI-Powered Chat Assistant**: A simulated conversational bot (ECI Support Bot) that answers common queries about voting technology and rules.
- **Digital Flashcards**: 3D-flipping cards designed for quick memorization of essential electoral concepts like NOTA, MCC, and EPIC.
- **Knowledge Challenge**: A gamified quiz system with progress tracking and instant visual feedback to test user comprehension.
- **Premium Dashboard**: A responsive, dark-mode interface built with high-fidelity animations and a clear information hierarchy.

---

## 🛠️ Technical Stack

- **Frontend**: [React.js](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Google Cloud Run](https://cloud.google.com/run)
- **Containerization**: [Docker](https://www.docker.com/) + [Nginx](https://www.nginx.com/)
- **Styling**: Vanilla CSS (Custom Glassmorphism Design System)

---

## 💻 Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/24A31A0524/India-Democracy-Project.git
   cd India-Democracy-Project
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

---

## ☁️ Cloud Deployment

The project is configured for seamless deployment to Google Cloud Run:

```bash
gcloud run deploy election-assistant --source . --region us-central1 --allow-unauthenticated --port 8080
```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

Developed for the **India Democracy Project**.
