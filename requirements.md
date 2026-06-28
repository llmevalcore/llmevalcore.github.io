# Project Overview

You are tasked with building a modern, highly professional, and trustworthy landing page for an enterprise-grade LLM evaluation startup. The company acts as the "Moody's for AI," bridging the gap between theoretical AI safety and enterprise production.

**Tech Stack:**

- **Frontend:** React (initialized via Vite)
- **Styling:** Tailwind CSS (for rapid, modern UI construction)
- **Icons:** `lucide-react`
- **Animations:** `framer-motion` (for subtle, premium scroll effects)
- **Hosting:** GitHub Pages (`gh-pages` package)

**Design System & Vibe:**

- **Theme:** Dark mode by default (standard for premium developer and AI infra tools). Use deep slate/blacks (`bg-slate-950`) with vibrant, high-contrast accents like electric blue or cyan (`text-cyan-400`) to represent observability and data pipelines.
- **Typography:** Sans-serif, clean, and highly legible (Inter or Roboto).
- **Layout:** Single-page scroller with a sticky navigation bar, distinct sections, and ample whitespace to convey enterprise trust.

---

## Component Hierarchy & Page Structure

Please build the application using the following structure. Break down the UI into modular React components within a `src/components` folder.

### 1. Navigation (`<Navbar />`)

- **Logo:** Text-based (e.g., "EvalCore" or "Haize Analytics") with a subtle glowing dot.
- **Links:** Features, Industry Solutions, Research, Contact.
- **CTA:** A prominent "Book a Demo" button.

### 2. Hero Section (`<Hero />`)

- **Headline:** "Mission-Critical AI Reliability."
- **Subheadline:** "The AI industry is moving past proof-of-concept. We provide automated adversarial testing, continuous monitoring, and scaled judge models to ensure your enterprise agents never fail."
- **Action:** Two buttons: "Start Evaluating" (primary, solid color) and "Read the Methodology" (secondary, outlined).
- **Visual Element:** A mock terminal window or code block component simulating a rapid fuzzing test against an AI agent, showing passed/failed safety checks.

### 3. Core Pillars (`<FeaturesGrid />`)

Create a 2x2 grid highlighting the foundational thesis of the platform. Use icons for each.

- **Automated Adversarial Red-Teaming (Fuzzing):** Explain how manual prompting doesn't scale. Highlight the programmatic generation of thousands of edge-case scenarios (e.g., prompt injection).
- **Scalable "Judge" Models:** Detail the deployment of highly calibrated LLMs that assess outputs for Factual Grounding, Safety & Compliance, and System Performance.
- **High-Throughput Infrastructure:** Mention the capability to run millions of simulated voice and text conversations, supported by C#/.NET compute engines and AWS cloud-native architectures.
- **Continuous Observability:** Explain that evaluation is a continuous runtime monitor that captures live production interactions to create an automated feedback loop.

### 4. Industry Spotlight: Highly Regulated Workflows (`<IndustryFocus />`)

- **Context:** Highlight the system's ability to handle complex RAG architectures in strict environments.
- **Example Scenario:** "Stress-Testing FinTech." Describe a scenario where the fuzzing engine simulates an irate customer interacting with an AI loan officer assistant. The platform tests whether the agent hallucinates unauthorized mortgage rates, violates strict financial regulations, or reveals sensitive system prompts under pressure.

### 5. Research & Vision (`<ResearchCTA />`)

- **Context:** A section emphasizing the academic rigor behind the tool.
- **Copy:** "Bridging theoretical AI safety with enterprise production. Our evaluation methodologies tackle the massive open research questions in AI reliability, ensuring your deployments are backed by rigorous, foundational science."

### 6. Footer (`<Footer />`)

- Copyright info, links to documentation, GitHub, and privacy policies.

---

## Execution Steps for Cursor

1.  **Initialize the Project:**
    - Run `npm create vite@latest ai-eval-site -- --template react`
    - Navigate into the directory and install dependencies: `npm install`
    - Install styling and animation tools: `npm install -D tailwindcss postcss autoprefixer`
    - Run `npx tailwindcss init -p` and configure `tailwind.config.js` to scan the `src` folder.
    - Install extra libraries: `npm install lucide-react framer-motion gh-pages`

2.  **Build the Components:**
    - Create the components outlined above using Tailwind for styling.
    - Implement basic Framer Motion variants for sections to fade in and slide up slightly as they render.

3.  **Configure for GitHub Pages Deployment:**
    - In `package.json`, add `"homepage": "https://<YOUR_GITHUB_USERNAME>.github.io/<YOUR_REPO_NAME>"` at the top level.
    - In the `"scripts"` section of `package.json`, add:
      - `"predeploy": "npm run build"`
      - `"deploy": "gh-pages -d dist"`
    - Update `vite.config.js` to include `base: '/<YOUR_REPO_NAME>/',`.

4.  **Final Polish:**
    - Ensure all text contrasts are accessible and the design feels cohesive, trustworthy, and modern.
