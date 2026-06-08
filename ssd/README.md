# SmartGov QMS - Project Code Download & Share Guide

Welcome to the **SmartGov Queue Management System (QMS)**. 

To easily share this codebase with **Gemini**, download it to your local system, or access it entirely:

## 1. How to Download the Entire Project as a ZIP
Inside **Google AI Studio**, you can download the entire full-stack project in one single click:
1. Look at the top right header panel of your current AI Studio editor.
2. Click on the **Settings (three-dot menu / cog icon)** or **Export** button.
3. Select **Export / Download as ZIP** or **Export to GitHub**.
4. This will instantly package all the folders, assets, backend, front-end, and configuration files into a `.zip` file on your device.

---

## 2. All Files Consolidated Inside This Folder (`/ssd`)
To make things extremely easy for you to share the entire system context with another Gemini thread, we have created consolidated single-file views and script templates in this `/ssd` folder:

- **`/ssd/CONSOLIDATED_CODEBASE.txt`**: A single text file containing **every single source file's code** from this project demarcated with clear XML-like markers (e.g. `<file name="App.tsx">...code...</file>`). You can simply copy this entire file and paste it directly into Gemini to let it analyze or work on the whole system in one single message!

---

## 3. Project File Tree
Here is the structure of this project's code files copied in this repository:
```text
├── package.json          - Project dependencies & run commands
├── server.ts             - Full-stack Express & Engine backend with Socket.io
├── App.tsx               - App layout, navigation, and core client logic
├── types.ts              - App state types and entity interfaces
├── constants.tsx         - Services, wait times, and national palette colors
├── i18n.ts               - Multilingual translation localizations (English, Kannada, Hindi)
├── services/
│   ├── geminiService.ts  - Connected Gemini Grounding & Conversational model APIs
│   └── audioService.ts   - Gemini-powered text-to-speech engine
└── components/
    ├── Welcome.tsx       - Personalized Citizen/Official orientation screen
    ├── Login.tsx         - Verified portal log-in screen
    ├── Header.tsx        - Custom active header with language settings
    ├── Dashboard.tsx     - Admin monitoring interface for official roles
    ├── ServiceCard.tsx   - Interactive government service booking cards
    ├── TokenDetail.tsx   - Dynamic ticket viewer & queue progress display
    ├── MitraAssistant.tsx- Conversational AI support widget with Voice TTS
    ├── BookingModal.tsx  - Spot secure booking workflow overlay
    └── ToastContainer.tsx - Toast messaging container
```

*Crafted professionally for Haris Rangrez (harisrangrez080@gmail.com)*
