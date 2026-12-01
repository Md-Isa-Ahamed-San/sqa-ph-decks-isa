"use client";

import React from "react";
import { ShieldCheck, Share2, Brain, ListChecks } from "lucide-react";
import { Icon } from "~/components/ui/Icon";

export function Slide15() {
  return (
    <>
      <div className="slide-pad s15-pad">
        <div className="slide-eyebrow reveal d1">Recap</div>
        <h2 className="slide-title reveal d2" style={{ "fontSize": "40px", "marginBottom": "16px" }}>
            Build quality. Deliver <span className="hl s15-confidence">confidence</span>.
        </h2>

        <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", gap: "32px" }}>
            {/*  Four Equal Cards in ONE Row (~360px tall)  */}
            <div className="s15-cards-row" style={{ marginBottom: "0" }}>
            
            {/*  CARD 1: Quality  */}
            <div className="s15-card s15-card-1">
                <div className="s15-card-top-line"></div>
                <div className="s15-card-top">
                    <div className="s15-card-icon">
                        <Icon icon={ShieldCheck} size="xl" tone="current" />
                    </div>
                    <div className="s15-card-title">Quality</div>
                    <div className="s15-card-english">Prevent bugs, not only find them</div>
                    <div className="s15-card-bangla">শুধু bug খোঁজা না, আগেই আটকানো</div>
                </div>
                
                {/*  Mini visual 1: bug dot stopped by shield bar  */}
                <div className="s15-mini-visual">
                    <div className="s15-mv1-track">
                        <div className="s15-mv1-shield"></div>
                        <div className="s15-mv1-bug"></div>
                    </div>
                </div>
            </div>

            {/*  CARD 2: Career  */}
            <div className="s15-card s15-card-2">
                <div className="s15-card-top-line"></div>
                <div className="s15-card-top">
                    <div className="s15-card-icon">
                        <Icon icon={Share2} size="xl" tone="current" />
                    </div>
                    <div className="s15-card-title">Career</div>
                    <div className="s15-card-english">Manual first, then Automation, Performance, Lead</div>
                    <div className="s15-card-bangla">Manual দিয়ে শুরু, তারপর নিজের পথ</div>
                </div>

                {/*  Mini visual 2: one dot branching into 3 dots  */}
                <div className="s15-mini-visual">
                    <svg className="s15-branch-svg" viewBox="0 0 160 50" width="160" height="50">
                        <path className="s15-branch-line" d="M 24 25 C 55 25, 75 10, 136 10" fill="none" stroke="var(--accent)" strokeWidth="2" />
                        <path className="s15-branch-line" d="M 24 25 L 136 25" fill="none" stroke="var(--accent)" strokeWidth="2" />
                        <path className="s15-branch-line" d="M 24 25 C 55 25, 75 40, 136 40" fill="none" stroke="var(--accent)" strokeWidth="2" />
                        <circle className="s15-root-dot" cx="24" cy="25" r="5" fill="var(--accent)" />
                        <circle className="s15-target-dot" cx="136" cy="10" r="4.5" fill="var(--green)" />
                        <circle className="s15-target-dot" cx="136" cy="25" r="4.5" fill="var(--blue)" />
                        <circle className="s15-target-dot" cx="136" cy="40" r="4.5" fill="var(--orange)" />
                    </svg>
                </div>
            </div>

            {/*  CARD 3: SDLC  */}
            <div className="s15-card s15-card-3">
                <div className="s15-card-top-line"></div>
                <div className="s15-card-top">
                    <div className="s15-card-icon">
                        <Icon icon={Brain} size="xl" tone="current" />
                    </div>
                    <div className="s15-card-title">Mindset</div>
                    <div className="s15-card-english">Ask “How can it break?”</div>
                    <div className="s15-card-bangla">কোথায় ভাঙতে পারে, সেটা খোঁজা</div>
                </div>

                {/*  Mini visual 3: big question mark  */}
                <div className="s15-mini-visual">
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "56px", lineHeight: 1, color: "var(--accent)" }}>?</div>
                </div>
            </div>

            {/*  CARD 4: Daily Work  */}
            <div className="s15-card s15-card-4">
                <div className="s15-card-top-line"></div>
                <div className="s15-card-top">
                    <div className="s15-card-icon">
                        <Icon icon={ListChecks} size="xl" tone="current" />
                    </div>
                    <div className="s15-card-title">Daily Work</div>
                    <div className="s15-card-english">Test, report, verify</div>
                    <div className="s15-card-bangla">Test করা, report করা, verify করা</div>
                </div>

                {/*  Mini visual 4: three rows with check marks  */}
                <div className="s15-mini-visual">
                    <div className="s15-mv4-container">
                        <div className="s15-check-row s15-cr-1">
                            <svg className="s15-row-tick" viewBox="0 0 20 20">
                                <path className="s15-tick-draw" d="M3 10l4 4 10-10" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <div className="s15-row-bar"></div>
                        </div>
                        <div className="s15-check-row s15-cr-2">
                            <svg className="s15-row-tick" viewBox="0 0 20 20">
                                <path className="s15-tick-draw" d="M3 10l4 4 10-10" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <div className="s15-row-bar"></div>
                        </div>
                        <div className="s15-check-row s15-cr-3">
                            <svg className="s15-row-tick" viewBox="0 0 20 20">
                                <path className="s15-tick-draw" d="M3 10l4 4 10-10" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <div className="s15-row-bar"></div>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        {/*  Closing line below the cards, centered, 28px, accent color  */}
        <div className="s15-closing-line">
            এখন থেকে শুরু আপনার QA journey
        </div>
        </div>

        <div className="bottom-bar"></div>
        <span className="page-num">10 / 10</span>
    </div>
    </>
  );
}
