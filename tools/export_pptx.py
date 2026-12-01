"""
Export HTML Presentation to PowerPoint (PPTX)
Usage:
    python export_pptx.py          # Exports presentation 01
    python export_pptx.py 01       # Exports presentation 01
    python export_pptx.py 02       # Exports presentation 02
"""

import os
import sys
import tempfile
import subprocess
from pptx import Presentation
from pptx.util import Inches

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
PRESENTATIONS_DIR = os.path.join(ROOT_DIR, "presentations")

def find_chrome():
    candidates = [
        CHROME_PATH,
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"
    ]
    for c in candidates:
        if os.path.exists(c):
            return c
    return None

def export_presentation_to_pptx(topic_folder_name):
    topic_dir = os.path.join(PRESENTATIONS_DIR, topic_folder_name)
    if not os.path.isdir(topic_dir):
        print(f"❌ Topic folder not found: {topic_dir}")
        return False

    chrome = find_chrome()
    if not chrome:
        print("❌ Neither Google Chrome nor Microsoft Edge was found.")
        return False

    slides_root = os.path.join(topic_dir, "slides")
    if not os.path.exists(slides_root):
        print(f"❌ Slides folder not found: {slides_root}")
        return False

    import re
    slide_dirs = [d for d in os.listdir(slides_root) if os.path.isdir(os.path.join(slides_root, d))]
    def extract_num(name):
        m = re.search(r'\d+', name)
        return int(m.group(0)) if m else 999999
    slide_dirs.sort(key=extract_num)

    total_slides = len(slide_dirs)
    print(f"🎬 Exporting '{topic_folder_name}' ({total_slides} slides) to PPTX...")

    # Create PPTX with 16:9 widescreen dimensions (13.333 x 7.5 inches)
    prs = Presentation()
    prs.slide_width = Inches(13.333333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    temp_dir = tempfile.mkdtemp(prefix="sqa_deck_")

    try:
        for idx, sdir in enumerate(slide_dirs, 1):
            sdir_path = os.path.join(slides_root, sdir)
            preview_file = os.path.join(sdir_path, "preview.html")

            if not os.path.exists(preview_file):
                print(f"  ⚠️ Skipping {sdir}: preview.html not found")
                continue

            # Read preview and inject CSS overrides to ensure all elements are visible & animated states active
            content = open(preview_file, "r", encoding="utf-8").read()
            override_css = """
            <style>
                *, *::before, *::after {
                    animation-duration: 0.001s !important;
                    animation-delay: 0s !important;
                    transition-duration: 0.001s !important;
                    transition-delay: 0s !important;
                }
                .slide, .slide.active, .slide.visible {
                    visibility: visible !important;
                    opacity: 1 !important;
                }
                .reveal, .reveal-left, .reveal-scale {
                    opacity: 1 !important;
                    transform: none !important;
                    visibility: visible !important;
                }
                .wheel-node-card {
                    opacity: 1 !important;
                    transform: scale(1) !important;
                }
                .roadmap-card, .meter-bar.filled {
                    opacity: 1 !important;
                    transform: none !important;
                }
                .roadmap-branch {
                    stroke-dashoffset: 0 !important;
                    opacity: 1 !important;
                }
            </style>
            """
            temp_html_path = os.path.join(temp_dir, f"{sdir}_print.html")
            modified_content = content.replace("</head>", f"{override_css}\n</head>")
            with open(temp_html_path, "w", encoding="utf-8") as f:
                f.write(modified_content)

            shot_path = os.path.join(temp_dir, f"{sdir}.png")
            file_url = "file:///" + temp_html_path.replace("\\", "/")

            cmd = [
                chrome,
                "--headless=new",
                "--allow-file-access-from-files",
                "--enable-local-file-accesses",
                "--hide-scrollbars",
                "--window-size=1920,1080",
                f"--screenshot={shot_path}",
                file_url
            ]
            subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

            if os.path.exists(shot_path):
                slide = prs.slides.add_slide(blank_layout)
                slide.shapes.add_picture(shot_path, 0, 0, width=prs.slide_width, height=prs.slide_height)
                print(f"  ✅ Slide {idx:02d}/{total_slides:02d} rendered ({sdir})")
            else:
                print(f"  ❌ Failed to render screenshot for {sdir}")

        out_pptx = os.path.join(topic_dir, f"{topic_folder_name}.pptx")
        prs.save(out_pptx)
        print(f"\n🎉 Successfully created: {out_pptx}")
        print(f"   Size: {os.path.getsize(out_pptx):,} bytes")
        return out_pptx

    finally:
        # Clean up temp files
        import shutil
        shutil.rmtree(temp_dir, ignore_errors=True)

if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "01"
    all_topics = [d for d in os.listdir(PRESENTATIONS_DIR) if os.path.isdir(os.path.join(PRESENTATIONS_DIR, d))]
    matching = [t for t in all_topics if target in t]
    if matching:
        export_presentation_to_pptx(matching[0])
    else:
        print(f"❌ No matching topic found for '{target}'. Available: {all_topics}")
