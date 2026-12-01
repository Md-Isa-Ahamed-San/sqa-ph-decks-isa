# 📊 HTML/CSS to PowerPoint (PPTX) Conversion Guide & Plan

This document outlines the technical architecture, capabilities, and step-by-step instructions for converting our web-based SQA presentation slides into PowerPoint (`.pptx`) while maintaining **100% pixel perfection**, exact colors, typography (English + Bengali), and animations.

---

## 1. Technical Reality: Web vs. PowerPoint

PowerPoint uses a proprietary vector rendering engine (OpenXML DrawingML) that **does not support HTML, modern CSS, or JavaScript**:
- CSS features like `backdrop-filter: blur()`, CSS Grid, multi-stop radial/linear gradients, glowing `box-shadow` filters, and web font rendering engines (`@font-face`) do not exist natively in PowerPoint.
- Tools claiming to convert CSS into native editable PowerPoint shapes strip away glows, break Bengali character shaping (ligatures), and misalign layout coordinates.

### The Solution
To achieve **100% pixel perfection with animations**, we use **two industry-standard approaches**:
1. **Method 1: Step-State Progressive Reveal PPTX (Standalone .pptx file)** ⭐ *(Recommended)*
2. **Method 2: Live HTML Web Viewer inside PowerPoint (Full interactive code inside PPTX)**

---

## 2. Method 1: Step-State Progressive Reveal (Standalone PPTX)

This method captures each progressive animation state as a full-bleed 1080p frame and leverages PowerPoint's native slide transitions.

### How It Works
* Static slides (e.g., Slide 10, 11, 12, 13) are saved as **1 slide**.
* Multi-step animated slides (e.g., Slide 8 SDLC Wheel or Slide 9 Junior QA 5-Step Day) are captured at each reveal state:
  * Slide 8.0: Initial central node
  * Slide 8.1: Step 1 (Planning: Dev & QA revealed)
  * Slide 8.2: Step 2 (Requirements: Dev & QA revealed)
  * Slide 8.3: Step 3 (Design: Dev & QA revealed)
  * Slide 8.4: Step 4 (Development: Dev & QA revealed)
  * Slide 8.5: Step 5 (Testing: Dev & QA revealed)
  * Slide 8.6: Step 6 (Deployment: Dev & QA revealed)
  * Slide 8.7: Step 7 (Maintenance: Dev & QA revealed)
* When presenting in PowerPoint, pressing **Space** or **Right Arrow** advances to the next step seamlessly.

### Why It's 100% Pixel-Perfect
1. **Zero Font Missing Issues:** Fonts (*Outfit*, *DM Mono*, *Noto Sans Bengali*) are rendered at high resolution; opening the deck on another machine or projector without Bengali fonts will never break or distort.
2. **Exact Lighting & Colors:** Radial glows, cyan/violet/amber borders, and dark transparency cards look identical to Google Chrome.
3. **Smooth Transitions:** Applying PowerPoint's native **"Fade (0.2s)"** or **"Morph"** creates a fluid reveal effect.

### Step-by-Step Instructions

#### Step 1: Install Python PPTX
```bash
pip install python-pptx
```

#### Step 2: Run the Exporter Script
The project includes an automated exporter script in the root directory:
```bash
python export_pptx.py 01
```
* This renders each slide in Chrome headless at `1920x1080`.
* Injects visibility overrides so all cards, text, and badges are crisp.
* Generates `presentations/01_sqa_foundations_mindset_career/01_sqa_foundations_mindset_career.pptx`.

#### Step 3: Polish Transitions in PowerPoint
1. Open the generated `.pptx` file in Microsoft PowerPoint.
2. Press `Ctrl + A` (or `Cmd + A` on Mac) to select all slides.
3. Go to the **Transitions** tab on the ribbon.
4. Select **Fade** and set the Duration to `0.20` seconds (or choose **Morph**).
5. Start presentation mode (**F5**). Each click smoothly brings in the next card or slide!

---

## 3. Method 2: Live HTML Web Viewer inside PowerPoint (Interactive Code)

If you want the **exact interactive web application** running inside PowerPoint—including keyboard shortcuts, live hover effects, sound, and JavaScript animation engines:

### How It Works
Microsoft PowerPoint allows you to embed a full Chromium browser instance into any slide via the official Microsoft Office Add-in.

### Step-by-Step Instructions

#### Step 1: Host or Serve Your Presentation
You can either host the presentation online or serve it locally:
- **Local:** Run `python -m http.server 8000` in the project root.
- **Online (Best for remote presenting):** Push to GitHub Pages or Vercel (e.g., `https://your-user.github.io/sqa/presentations/01_sqa_foundations_mindset_career/presentation.html`).

#### Step 2: Add Web Viewer in PowerPoint
1. Open Microsoft PowerPoint.
2. Go to **Insert** ➔ **Get Add-ins** (Office Add-ins store).
3. Search for **Web Viewer** (published by Microsoft) and click **Add**.
4. A browser container will appear on your slide. Drag it to fill the 16:9 canvas.
5. In the URL field, paste your slide URL (e.g., `https://your-site.com/presentation.html#8`).
6. Click **Preview**.

#### Step 3: Present Live
* Press **F5** to start slideshow mode.
* You can now interact with the slide, press `Space`, `ArrowDown`, and click buttons directly inside PowerPoint.

---

## 4. Method 3: Slide Recording / Embedded 60fps Video

For continuous animations (like rotating geometric wheels or glowing pulses):
1. Record the slide at `1920x1080` 60fps (via Playwright or screen recorder) as an `.mp4`.
2. In PowerPoint: **Insert ➔ Video ➔ This Device**.
3. Under **Playback**:
   * Set **Start** to: `Automatically`.
   * Check **Loop until Stopped**.
   * Check **Hide While Not Playing**.

---

## 5. Summary Matrix: Which Method to Choose?

| Goal / Requirement | Recommended Method | Pros | Trade-offs |
| :--- | :--- | :--- | :--- |
| **Offline Presenting (No WiFi / Any Laptop)** | **Method 1 (Step-State PPTX)** | 100% offline, zero font issues, pixel-perfect, works everywhere. | Text on canvas is baked into the visual frame (notes are editable). |
| **Full Live Interactivity inside PPT** | **Method 2 (Web Viewer Add-in)** | Real code execution, live hover effects, keyboard shortcuts. | Requires internet or local web server running. |
| **Continuous Looping Animations** | **Method 3 (Embedded MP4)** | Cinematic 60fps motion inside PowerPoint. | Video file size adds to PPTX. |

---

*Document created for the Programming Hero SQA Foundations Course presentation engine.*
