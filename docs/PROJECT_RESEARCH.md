# Project research

## Batch 05 final • 16 December 2026

The nine source reviews below remain the evidence for the case studies. Added problem framing, workflow and architecture explanations based on those notes. No new performance, individual contribution, deployment or quality claims. No private code was accessed. Read-only HTTPS GETs followed redirects for the nine source links, five live destinations and two videos. All 16 returned 200. The excluded MERN LinkedIn demonstration returned 404 again. These checks establish HTTP reachability only. The earlier recommendation to recheck Streamlit in 05C is satisfied at this level. The historical Smart India Hackathon note stays internal.

## Method and limits

Reviewed the nine explicitly supplied public GitHub trees, selected primary code, manifests, available root READMEs and deployment or test files. The revisions below identify the tree or revision used for each sample. Pin references when refreshing. Evidence was read only. No external code was run, no secrets were collected and no outside repository was changed. A function in the source establishes implementation intent, not a successful end-to-end flow. README claims need separate confirmation. No remote test suite was executed. The tree review identified one conventional App.test.js in the news project. Absence of an obvious test file does not prove lack of testing.

## 01 Project Atlas

Owner brief only. Active final-year platform for cloud incident decision support. The ten architecture steps and technology direction are planned. No external Atlas repository lookup, private documentation, dashboard screenshots, completion claims or outbound destinations. Confirm working components, roles, tests and any approved links with the owner before expanding.

## 02 EngiVerse

[EngiVerse](https://github.com/AkshatSharma555/EngiVerse) · [source tree 2df375bc8](https://api.github.com/repos/AkshatSharma555/EngiVerse/git/trees/2df375bc86994835e471042447316a3c41941734)

Interview sessions, messaging, task offers, job ingestion and a shared board have corresponding code. The board references Firebase and the server uses Socket.io. The interview controller references Cohere. A Gemini package or README setup alone does not identify the active provider for every feature. Confirm deployed model configuration and team responsibilities.

Sampled files include `README.md`, `server/package.json`, `client/package.json`, `server/controllers/interviewController.js`, `server/socket/socket.js`, `server/models/interviewSessionModel.js`, `client/src/components/board/BoardCanvas.jsx`, `server/services/jobService.js`, `server/controllers/taskController.js`, `.github/workflows/deploy.yml`, `server/config/ai.js`, `server/controllers/aiController.js`.

## 03 WordAutomate

[WordAutomate](https://github.com/AkshatSharma555/WordAutomate) · [source tree c75606124](https://api.github.com/repos/AkshatSharma555/WordAutomate/git/trees/c75606124fbaa156e89b1c78c8f44d2f9b8f3fd9)

MSAL popup sign-in, template rendering through Docxtemplater, a per-student generation loop, PDF handling and a shared workspace appear in code. Confirm supported template variants, conversion limits and the current deployment before a live walkthrough.

Sampled files include `README.md`, `server/package.json`, `client/package.json`, `server/controllers/docController.js`, `server/controllers/workspaceController.js`, `server/controllers/authController.js`, `server/models/documentModel.js`, `client/src/App.jsx`, `.github/workflows/deploy.yml`, `client/src/pages/Generate.jsx`, `client/src/context/AuthContext.jsx`, `client/src/main.jsx`, `client/src/components/generate/ActionList.jsx`.

## 04 Smart Vault OS

[smart-vault-system](https://github.com/AkshatSharma555/smart-vault-system) · [source tree 1c69bd44b](https://api.github.com/repos/AkshatSharma555/smart-vault-system/git/trees/1c69bd44bad5940bac74925662540b7f1661d64e)

Dashboard logic covers device health, logs, CSV export and remote requests. Backend controllers handle Firebase events and Telegram notifications. The owner describes ESP32 and fingerprint integration. No firmware was identified in this tree, so the stack list covers the web implementation. No hardware or alert delivery test.

Sampled files include `README.md`, `backend/package.json`, `frontend/src/pages/Dashboard.jsx`, `backend/controllers/logController.js`, `backend/controllers/controlController.js`, `frontend/vercel.json`.

## 05 My Estate Portal

[my-estate-portal](https://github.com/AkshatSharma555/my-estate-portal) · [source tree 8a99ffcf7](https://api.github.com/repos/AkshatSharma555/my-estate-portal/git/trees/8a99ffcf7c05491604335af506b7bb2c625d80bf)

Project creation, listing and deletion routes, media handling via Cloudinary and the admin inquiry viewer support the card. The page title is JMM homes. Confirm preferred client branding and publication permissions. No admin session or live upload.

Sampled files include `README.md`, `backend/package.json`, `backend/src/routes/project.routes.js`, `backend/src/controllers/project.controller.js`, `backend/src/models/project.model.js`, `frontend/src/components/admin/InquiryViewer.jsx`.

## 06 AI News Summarizer

[AI-news-summarizer](https://github.com/AkshatSharma555/AI-news-summarizer) · [source tree 9a712af3f](https://api.github.com/repos/AkshatSharma555/AI-news-summarizer/git/trees/9a712af3fee145dabd6e7eea7a504b8b8568747f)

FastAPI contains summarization pipelines, sentiment scoring and optional translation. The React app includes bookmark storage. The INNOSPARK 2025 first-place distinction comes from the owner. The frontend test targets the starter Learn React link. No model-quality, language-coverage or latency claims.

Sampled files include `README.md`, `backend/requirements.txt`, `backend/main.py`, `frontend/src/App.test.js`, `frontend/src/services/bookmarkService.js`.

## 07 AI Resume Builder

[ai-resume-builder](https://github.com/AkshatSharma555/ai-resume-builder) · [source tree 03cd39400](https://api.github.com/repos/AkshatSharma555/ai-resume-builder/git/trees/03cd39400d2d86f61044163caeb6ee6f1dd83d22)

AI handlers address summaries and job descriptions. The builder has template selection, sharing, persistence and a browser print action. Describe PDF export via the print dialog. No ATS guarantee or inference about which model runs in production.

Sampled files include `README.md`, `server/package.json`, `server/controllers/aiController.js`, `client/src/pages/ResumeBuilder.jsx`, `server/controllers/resumeController.js`, `client/vercel.json`.

## 08 WhatsApp Chat Analyzer

[whatsapp-chat-analyzer](https://github.com/AkshatSharma555/whatsapp-chat-analyzer) · [source tree d68457865](https://api.github.com/repos/AkshatSharma555/whatsapp-chat-analyzer/git/trees/d68457865c0a0fd48989beeeef8ca40e2ea3024e)

Streamlit calls preprocessing and helpers for activity charts, emoji counts and sentiment. The README discusses privacy. No claim about retention, deletion or storage isolation is made. No chats were uploaded. Reconfirm deployment availability and data handling before any demonstration.

Sampled files include `README.md`, `requirements.txt`, `app.py`, `helper.py`, `preprocessor.py`, `ml/sentiment.py`.

## 09 MERN Authentication System

[mern-authentication-system](https://github.com/AkshatSharma555/mern-authentication-system) · [source tree 81afb718e](https://api.github.com/repos/AkshatSharma555/mern-authentication-system/git/trees/81afb718e258a35eca659258a29edc118b98ef00)

Account controller, middleware and routes show bcryptjs hashing, JWT signing and verification, account verification and password recovery. No assurance of production security, certification or live email delivery. A replacement demonstration is needed.

Sampled files include `README.md`, `server/package.json`, `server/controllers/authController.js`, `server/routes/authRoutes.js`, `server/models/userModel.js`, `client/src/App.jsx`, `server/middleware/userAuth.js`.

## 10 JavaScript Mini-Projects

[BasicProjects](https://github.com/AkshatSharma555/BasicProjects) · [source tree da6a52b6c](https://api.github.com/repos/AkshatSharma555/BasicProjects/git/trees/da6a52b6cf541b6f9475303ba6cb1cfce383cb41)

The tree contains 17 numbered groups and 18 HTML entry points, including two login page variants under group 17 and static layouts. These counts do not establish an exact count of working interactive apps. Sampled scripts cover quizzes, drag events, expense persistence and recipe results. No aggregate count is published.

Sampled files include `01-quiz-game/script.js`, `03-drag-and-drop/script.js`, `04-expense-tracker/script.js`, `12-recipe-finder/script.js`.

## Read-only link checks

HTTPS GETs followed redirects with an in-memory cookie session. All nine GitHub destinations returned 200 and their repository trees were readable. Remaining checks are below. The web reader could not open the live sites directly, so the observations use HTTPS response status and public HTML. These establish reachability only. No login, form submission, file upload, playback, authenticated navigation or external application test was performed.

| Target | Observation | Homepage decision |
|---|---|---|
| [EngiVerse](https://engiverse-ten.vercel.app) | 200, EngiVerse | Live Demo |
| [EngiVerse video](https://youtu.be/29wNNnYij68) | 200 after YouTube redirect, matching title | Demo Video |
| [WordAutomate](https://word-automate.vercel.app) | 200, Word Automate | Live Demo |
| [Smart Vault video](https://youtu.be/j0hKNxp_IzY?si=qsdx6nrNR4wB1tRW) | 200 after YouTube redirect, matching biometric vault title | Demo Video |
| [My Estate Portal](https://my-estate-portal.vercel.app) | 200, JMM homes | Live Demo |
| [AI Resume Builder](https://ai-resume-builder-murex-one.vercel.app) | 200, Resume Builder | Live Demo |
| [WhatsApp Chat Analyzer](https://whatsapp-chat-analyzer-nvh5sfm45pwjntt3vpgvkk.streamlit.app) | 200 after redirects, Streamlit shell. Login requirements and application readiness unverified | Retain owner link, check again in 05C |
| [MERN demonstration](https://www.linkedin.com/posts/akshat-sharma-6664422b3_mern-nodejs-reactjs-activity-7367873102136934400) | 404, LinkedIn | Omit until replaced and verified |

Atlas has no destinations. No verified live destination was provided for Smart Vault, AI News, MERN auth or BasicProjects. No other approved videos were supplied. No confirmed temporary outage or mandatory login gate was inferred from a page shell.

## Internal historical note

MCA Analyzer (mca-analyzer) is reserved for the owner’s Smart India Hackathon context, Round 1. Prior portfolio content described analysis of feedback on draft legislation using NLP, data analysis and a dashboard. The former [video reference](https://youtu.be/-Q39cIpNnV8) is retained only for historical review. Verify the role, event wording, permissions and any outcomes before any future publication. The original record remains in src/constants/projects.ts at 7e10eec. It is absent from the new public catalog and production bundle.
