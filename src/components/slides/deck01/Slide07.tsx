"use client";

import React from "react";
import {
  Code,
  ClipboardCheck,
  ClipboardList,
  Monitor,
  Code2,
  SearchCheck,
  UploadCloud,
  Wrench,
} from "lucide-react";
import { Icon } from "~/components/ui/Icon";

export function Slide07() {
  return (
    <>
      <div className="slide-pad" style={{ "position": "relative" }}>
                    <div className="slide-eyebrow reveal d1">SDLC Overview</div>
                    <h2 className="slide-title reveal d2" style={{ "fontSize": "40px", "marginBottom": "8px" }}>Software is built in <span className="hl">7 phases</span></h2>
                    <div className="slide-subtitle-bangla reveal d3" style={{ "fontSize": "20px", "color": "var(--cream-muted)", "marginBottom": "20px" }}>SDLC is a cycle, not a line — শেষ হলে আবার নতুন করে শুরু</div>

                    <div className="wheel-stage" style={{ margin: "auto 0" }}>
                        {/*  SVG Wheel Ring, Spokes & Arrowhead  */}
                        <svg className="wheel-svg" viewBox="0 0 800 800" fill="none">
                            {/*  Spokes (Hub edge r=70 to Node center r=270)  */}
                            <line className="wheel-spoke spoke-0" x1="400" y1="330" x2="400" y2="130" />
                            <line className="wheel-spoke spoke-1" x1="454.7" y1="356.4" x2="611.1" y2="231.7" />
                            <line className="wheel-spoke spoke-2" x1="468.2" y1="415.6" x2="663.2" y2="460.1" />
                            <line className="wheel-spoke spoke-3" x1="430.4" y1="463.1" x2="517.1" y2="643.3" />
                            <line className="wheel-spoke spoke-4" x1="369.6" y1="463.1" x2="282.9" y2="643.3" />
                            <line className="wheel-spoke spoke-5" x1="331.8" y1="415.6" x2="136.8" y2="460.1" />
                            <line className="wheel-spoke spoke-6" x1="345.3" y1="356.4" x2="188.9" y2="231.7" />

                            {/*  Main Cycle Ring (r=270, perimeter = 1696.5)  */}
                            <circle className="wheel-ring" cx="400" cy="400" r="270" />

                            {/*  Cycle Loop-Back Arrowhead (after Maintenance, pointing into Planning)  */}
                            <g className="cycle-arrow-head" transform="translate(350, 134.5) rotate(-10)">
                                <polygon points="-12,-6 4,0 -12,6" fill="var(--green)" />
                            </g>
                        </svg>

                        {/*  Center SDLC Hub  */}
                        <div className="wheel-hub">
                            <div className="hub-icon">
                                <Icon icon={Code} size="md" tone="current" />
                            </div>
                            <div className="hub-title">SDLC</div>
                            <div className="hub-sub">Lifecycle</div>
                        </div>

                        {/*  Traveling Glowing Dot  */}
                        <div className="wheel-travel-dot"></div>

                        {/*  7 Circular Nodes  */}
                        {/*  Node 1: Planning (Top)  */}
                        <div className="wheel-node-anchor anchor-top node-idx-0" style={{ "--i": "0" } as React.CSSProperties}>
                            <div className="wheel-node-card">
                                <div className="wheel-node-circle">
                                    <Icon icon={ClipboardCheck} size="md" tone="current" />
                                </div>
                                <div className="node-label-group">
                                    <div className="node-header">
                                        <span className="node-chip">Phase 1</span>
                                        <span className="node-name">Planning</span>
                                    </div>
                                    <div className="node-bangla">কী বানাবো, কত সময়, কী ঝুঁকি</div>
                                </div>
                            </div>
                        </div>

                        {/*  Node 2: Requirements (Right)  */}
                        <div className="wheel-node-anchor anchor-right node-idx-1" style={{ "--i": "1" } as React.CSSProperties}>
                            <div className="wheel-node-card">
                                <div className="wheel-node-circle">
                                    <Icon icon={ClipboardList} size="md" tone="current" />
                                </div>
                                <div className="node-label-group">
                                    <div className="node-header">
                                        <span className="node-chip">Phase 2</span>
                                        <span className="node-name">Requirements</span>
                                    </div>
                                    <div className="node-bangla">Client কী চায় সেটা লিখে ফেলা</div>
                                </div>
                            </div>
                        </div>

                        {/*  Node 3: Design (Right)  */}
                        <div className="wheel-node-anchor anchor-right node-idx-2" style={{ "--i": "2" } as React.CSSProperties}>
                            <div className="wheel-node-card">
                                <div className="wheel-node-circle">
                                    <Icon icon={Monitor} size="md" tone="current" />
                                </div>
                                <div className="node-label-group">
                                    <div className="node-header">
                                        <span className="node-chip">Phase 3</span>
                                        <span className="node-name">Design</span>
                                    </div>
                                    <div className="node-bangla">Architecture আর UI plan করা</div>
                                </div>
                            </div>
                        </div>

                        {/*  Node 4: Development (Right)  */}
                        <div className="wheel-node-anchor anchor-right node-idx-3" style={{ "--i": "3" } as React.CSSProperties}>
                            <div className="wheel-node-card">
                                <div className="wheel-node-circle">
                                    <Icon icon={Code2} size="md" tone="current" />
                                </div>
                                <div className="node-label-group">
                                    <div className="node-header">
                                        <span className="node-chip">Phase 4</span>
                                        <span className="node-name">Development</span>
                                    </div>
                                    <div className="node-bangla">Code লেখা শুরু</div>
                                </div>
                            </div>
                        </div>

                        {/*  Node 5: Testing (Left - Highlighted QA Core)  */}
                        <div className="wheel-node-anchor anchor-left node-idx-4 node-testing" style={{ "--i": "4" } as React.CSSProperties}>
                            <div className="wheel-node-card">
                                <div className="wheel-node-circle">
                                    <Icon icon={SearchCheck} size="lg" tone="current" />
                                </div>
                                <div className="node-label-group">
                                    <div className="node-header">
                                        <span className="node-chip">Phase 5</span>
                                        <span className="node-name">Testing</span>
                                        <span className="qa-core-tag">QA-র মূল কাজ</span>
                                    </div>
                                    <div className="node-bangla">Quality আর performance যাচাই</div>
                                </div>
                            </div>
                        </div>

                        {/*  Node 6: Deployment (Left)  */}
                        <div className="wheel-node-anchor anchor-left node-idx-5" style={{ "--i": "5" } as React.CSSProperties}>
                            <div className="wheel-node-card">
                                <div className="wheel-node-circle">
                                    <Icon icon={UploadCloud} size="md" tone="current" />
                                </div>
                                <div className="node-label-group">
                                    <div className="node-header">
                                        <span className="node-chip">Phase 6</span>
                                        <span className="node-name">Deployment</span>
                                    </div>
                                    <div className="node-bangla">Users-এর কাছে release</div>
                                </div>
                            </div>
                        </div>

                        {/*  Node 7: Maintenance (Left)  */}
                        <div className="wheel-node-anchor anchor-left node-idx-6" style={{ "--i": "6" } as React.CSSProperties}>
                            <div className="wheel-node-card">
                                <div className="wheel-node-circle">
                                    <Icon icon={Wrench} size="md" tone="current" />
                                </div>
                                <div className="node-label-group">
                                    <div className="node-header">
                                        <span className="node-chip">Phase 7</span>
                                        <span className="node-name">Maintenance</span>
                                    </div>
                                    <div className="node-bangla">Feedback দেখে fix ও improve</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bottom-bar"></div>
                    <span className="page-num">07 / 15</span>
                </div>
    </>
  );
}
