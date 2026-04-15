# Vendor Onboarding Portal

A modern, responsive, and state-managed multi-step onboarding flow for prospective vendors. Built with **React**, **TypeScript**, **Tailwind CSS**, and **Redux Toolkit**.

## 🚀 How to Run the Project

Ensure you have [Node.js](https://nodejs.org/) installed, then follow these steps:

1. Clone or download the repository.
2. Open your terminal in the root directory.
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Your browser should automatically open `http://localhost:5173`.

---

## 🛠 Which Parts are Implemented and Why

We decided to implement a **three-step wizard UI** ending in a dedicated **Application Review page**:
- **Step 1: Company & Contact Information** – Collects foundational data using standard text/tel/number inputs and an Async Select field for dynamically simulating API lookups (Company Type).
- **Step 2: Address & Bank Details** – Incorporates deeper form structures and dynamic drop-downs, making sure numerical constraints and format validation gracefully reject invalid inputs.
- **Step 3: Services & Declaration** – Merges complex checkbox interaction, radio button selections, and includes standard Legal/KYC file uploads.
- **Review Page** – Instead of dropping everything into an alert pop-up, it cleanly presents the complete collected Redux state in a professional read-only format before final submission. It intelligently renders image previews for UI richness.

**Core Technical Integrations:**
- **Zod & React Hook Form:** Chosen for robust schema-based validation. Replaces manual `useState` form handling to dramatically reduce boilerplate. We enforce strict TypeScript inference (`FormData`) dynamically mapped to Zod's properties.
- **Tailwind CSS v4:** Selected for maintaining a clean, highly customized aesthetic inline. It allowed us to quickly pivot the aesthetic from "default indigo" to "modern professional blue" instantly.
- **Lucide-React:** Provides sleek, scalable feather-style icons (used in upload modules and feedback states).

---

## 💾 How IndexedDB Persistence Works

Form abandonment is a massive reason for onboarding drop-offs, so **local persistence** is baked directly into the Redux state via **`redux-persist`** coupled with **`localforage`**.

Instead of utilizing standard `localStorage` (which fails under heavy storage limits like Base64 files), we configured `localforage` to asynchronously map the Redux `formSlice` right into the browser's native **IndexedDB**. 

**Why this is great:**
1. **Capacity:** Enables us to safely store Base64 encoded file uploads (Company Logos, KYC Documents) directly into local state without instantly breaking the browser's 5MB localStorage limits.
2. **Reload Resiliency:** If a vendor accidentally closes the tab or hits refresh while midway through Step 3, the `redux-persist` hydration process securely fetches from IndexedDB, entirely reviving their session—including file previews.

---

## ⚖️ Assumptions, Trade-offs, & Known Issues

1. **Base64 File Storage vs Edge/Upload Streams:** 
   - *Trade-off:* We currently intercept uploaded files, convert them to Base64, and shove them into the persistent Redux state. 
   - *Why:* It's incredibly fast for prototyping and ensuring the "Review" page can immediately load images.
   - *Limitation:* For a production build, keeping 5MB files in the global UI state isn't sustainable. It should ideally hit an S3 pre-signed upload URL immediately on `<label>` drop, and the form should merely persist the resulting CDN URL string.
2. **Async Select Mocking:**
   - *Assumption:* The `AsyncSelect` component uses a mocked hard-coded artificial delay (`setTimeout`) to fetch a JSON file. Real production environments would leverage tools like React Query (`useQuery`) for deduping and caching requests against a live REST backend.
3. **No External UI Library Lock-in:**
   - *Trade-off:* We leaned toward primitive UI elements combined with intensive Tailwind utility classes instead of fully adopting strict Shadcn/UI or MUI ecosystems. While this requires a slightly more hands-on updating approach (e.g. updating button styles manually across pages), it kept bundle-size strictly tailored and the interface completely malleable to your specific branding choices.
