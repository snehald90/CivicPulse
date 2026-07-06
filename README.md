# CivicPulse // Multilingual Infrastructure PWA

A high-performance, ultra-accessible, mobile-first Progressive Web App (PWA) designed to report local infrastructure anomalies. Built with an elite emphasis on clean UX execution, systemic speed, and extreme low-bandwidth resilience.

**Live Code Repository:** [https://github.com/snehald90/CivicPulse.git](https://github.com/snehald90/CivicPulse.git)

---

## 📋 Core Deliverables & Compliance Checklist

### Required Baseline Features (100% Operational)
* **Three-Screen Flow Sequence:** Fully optimized, directional state loop: Screen 1 (Category Hub Dashboard) $\rightarrow$ Screen 2 (Intake Details Form with camera & dictation modules) $\rightarrow$ Screen 3 (Receipt Timeline Matrix).
* **Bilingual Localization:** Alternates every text node, button anchor, input label, and text placeholder between **English** and **Hindi (हिंदी)** seamlessly without rendering lag via a decoupled context wrapper.
* **Hands-Free Voice Input:** Integrates the browser's native **Web Speech API** inside the details view to append verbal text dictation directly into the core description input field.
* **Persistent Client Storage:** Uses clean JSON streaming serialization directly into **HTML5 LocalStorage**, ensuring zero server latency or external backend tracking requirements.
* **PWA Compliance:** Includes structural caching configurations (`sw.js`) and asset manifests (`manifest.json`) to render the app fully installable on mobile and desktop home screens.
* **Micro-Interaction Feedback:** The primary submission trigger features a strict, non-playful transition state—morphing from an un-clickable gray utility node to an active indigo-to-sunset premium gradient only when input rules clear validation.

### Stretch Target Status & Future Roadmap
* **Status Tracker Timeline (Completed):** Built a clean, high-contrast, non-cosmetic vertical milestone UI in `ConfirmationScreen.tsx` to visualize application sync status.
* **Offline-First Sync Queue (Future Iteration):** To take this to a complete production environment in 90 days, my next step would be implementing a background synchronization interceptor using **IndexedDB** paired with the **PWA Background Sync API**. This would allow capturing submissions while completely offline and auto-dispatching them the split-second the browser registers a network ping.

---

## 🤖 AI Co-Pilot & Engineering Collaboration Log

In accordance with strict transparent submission guidelines, this codebase was developed utilizing heavy, strategic collaboration with **Gemini (Advanced AI Architecture)** as an agile engineering peer.

### How the AI Was Used Effectively:
1.  **State Management & Isolation:** Co-authored the operational router logic in `App.tsx` to pass properties smoothly across a rigid 3-screen pipeline without intermediate page flashes.
2.  **Web Speech Implementation:** Leveraged AI to isolate event boundaries (`onMouseDown`/`onTouchStart`) for stable browser-level audio recording access hooks.
3.  **Low-Bandwidth Optimization:** Used the model to review and remove heavy, bloated dependencies—keeping compilation restricted entirely to lightweight styles capable of loading under throttled 3G states.

### My Engineering Contribution (Snehal):
* Managed local Windows directory assembly, file path mappings, system cleanups, and repo syncing.
* Debugged structural parameter inheritance rules when the child form parameters failed to bind properly on click events.
* Integrated the **CivicPulse** architectural visual theme and organized the localized translation dictionaries.

---

## 🚀 Quick-Start Local Environment Assembly

Run the localized production test sandbox on your machine:

```bash
# Clone the repository instance
git clone [https://github.com/snehald90/CivicPulse.git](https://github.com/snehald90/CivicPulse.git)

# Step into root workspace folder
cd CivicPulse

# Install optimized development dependencies
npm install

# Initialize localized server engine
npm run dev