# CySec CLI

CySec CLI is an AI-assisted workspace for learning how Linux and cybersecurity command-line tools work. It was developed as an undergraduate cybersecurity capstone and defended in July 2026.

The project explores a common obstacle for beginners. A manual can list dozens of options without making it clear which ones belong together. CySec CLI groups options by purpose, explains them on hover and lets learners see how each choice changes an editable command. SecBud, the Gemini-powered mentor, answers questions and offers progressively more direct hints.

**Live execution is disabled.** This edition supports command construction and discussion. Both execution endpoints return HTTP 403. No Kali VM or installed cybersecurity tools are needed to explore the workspace.

## Learning workflow

1. Select **Start Learning** to create a temporary session.
2. Open **Linux Basics** and select **UNAME**. Hover over the tool panel to see examples and their purposes.
3. Select an option such as **Kernel Release** and inspect the command text. Compare the description with **All Information**. Arguments can also be edited manually.
4. Ask SecBud a self-contained question such as “How does a kernel release differ from the operating system name?” Include the tool name in the question. Selecting a tool alone does not give SecBud that context.
5. Record observations in **Learning Notes**. Notes use the browser tab's session storage and are not sent to the mentor.

## Educational catalog

The 17 JSON definitions supply descriptions, difficulty levels, examples, grouped flags, learning notes, common mistakes and hint ladders. The categories below follow the original sidebar.

| Category | Tool guides |
| --- | --- |
| Linux Basics | whoami, uname, ifconfig, ping, man |
| Web Browsing | curl, HTTPie |
| Reconnaissance | hping3, fping, Nmap, WHOIS |
| Brute Force | Subfinder, FFUF, Gobuster |
| Password Cracking | Hashcat, John the Ripper, Hydra |

These are educational definitions. The catalog does not install tools or certify that the example commands will run. Subfinder covers passive discovery despite its original category.

## Architecture

```mermaid
flowchart LR
    Registry[17 JSON tool definitions] -->|Build-time imports| UI[React workspace]
    Registry -->|Local lookup| API[FastAPI backend]
    UI -->|Session and chat requests| API
    UI -->|Notes and session ID| Storage[Browser sessionStorage]
    API -->|SecBud prompt| Gemini[Google Gemini]
    Gemini -->|Response text| API
    API -. Historical link disabled .-> Kali[Kali connector refuses execution]
```

The browser builds command text locally. The backend keeps sessions in memory and builds mentor prompts from teaching instructions, hints and the learner's current question. The prompt builder can look up guidance by tool identifier. In the original demonstration, that identifier came from an execution record. With execution disabled, new sessions normally receive generic guidance.

The frontend uses JavaScript, React 19, React Router 7, Vite 8 and plain CSS. React Markdown and Remark GFM render mentor responses. The Python backend uses FastAPI, Pydantic, Uvicorn and the Google Gen AI SDK. The separate FastAPI connector preserves the service boundary from the demonstration.

## Repository layout

```text
.
├── .gitattributes
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── app/                 # Routes, sessions, prompts and learning logic
│   ├── requirements.txt
│   └── tool_registry/       # Tool definitions and authoring template
├── frontend/
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── src/                 # Pages, components, styles and API client
│   └── vite.config.js
└── kali-connector/
    ├── connector.py
    └── requirements.txt
```

Keep the frontend and backend together. Vite imports the tool definitions directly from the sibling backend directory.

## Local setup on Windows

The maintenance environment used Python 3.13.2, Node.js 24.15.0 and npm 11.12.1. Use Python 3.13 and Node.js 24 with npm. You can read the source and build the frontend without a Gemini credential. The backend initializes its Gemini client at startup, so configure a Google API key before starting it.

### 1. Prepare the backend

Run in PowerShell from the repository root. The commands use the environment's interpreter directly, so activation is optional.

```powershell
py -3.13 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
.\.venv\Scripts\python.exe -m pip check
if (!(Test-Path backend\.env)) { Copy-Item backend\.env.example backend\.env }
```

Edit the ignored `backend/.env` locally. Leave `AI_PROVIDER` set to `gemini` and set `GOOGLE_API_KEY` to your own key. Keep it out of frontend configuration and version control. The Uvicorn command below loads this file using python-dotenv. Existing process environment variables take precedence.

### 2. Start the backend

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --app-dir backend --env-file backend\.env --host 127.0.0.1 --port 8000
```

The health endpoint is at [localhost:8000](http://localhost:8000/) and FastAPI's interactive documentation is at [localhost:8000/docs](http://localhost:8000/docs). The Kali connector is unnecessary for this workflow.

### 3. Start the frontend

In a second PowerShell window, start from the repository root.

```powershell
Set-Location frontend
npm ci
npm run dev -- --host localhost --port 5173 --strictPort
```

Open [localhost:5173](http://localhost:5173/). The backend permits this exact browser origin. The frontend expects the API on `localhost:8000`.

### Validation

From `frontend/`, use `npm run build` for a production build and `npm run lint` for ESLint. The build was checked locally. Four existing React effect diagnostics remain in LearningNotes, Terminal and Workspace. Backend checks used in-process requests and a simulated mentor response. Live Gemini availability and the historical VM integration were not verified.

## Security and privacy

- Use this academic prototype locally as a single user. Keep both services on loopback. Session UUIDs are temporary identifiers and provide no account authentication or ownership checks.
- The original demonstration used a Kali VM. The published backend has no command-forwarding client, and the connector has no shell runner. There is no configuration switch to enable execution. The terminal panel remains part of the original layout.
- SecBud sends the question you submit to Google Gemini using the configured `gemini-2.5-flash` model. Questions can incur provider charges. Automatic prompt construction excludes raw commands, terminal output, session IDs and conversation history. Never paste credentials, private file contents or sensitive data into chat.
- AI responses can be wrong. Check explanations against the relevant manual. Any future live tool use requires explicit authorization, an isolated lab and independent security controls. The application provides no execution sandbox.

## Known limitations

The original demonstration encountered password-tool resource and prior-result issues, an HTTPie identifier mismatch and intermittent SecBud availability errors. These remain unresolved. The command editor works with text and does not enforce every metadata constraint.

Sessions disappear when the backend restarts. Learner ID and Resume Learning are unfinished. Notes are tab-scoped, and the chat view does not provide durable conversation memory. The unfinished Beginner, Intermediate and Advanced controls are preserved in source and intentionally disabled.

## Credits and licensing

CySec CLI was developed as a 2026 undergraduate capstone. It uses the React, Vite, FastAPI and Google Gen AI ecosystems. The referenced CLI tools and third-party packages retain their respective authorship and licenses. Tool binaries and wordlists are excluded.

The original artwork and terminal font are omitted pending redistribution review. This edition uses a text mark and system fonts. No project license has been selected.
