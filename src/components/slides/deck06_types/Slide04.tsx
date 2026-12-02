"use client";

import React from "react";
import { Chip, Frame, GateRow, useOn } from "./shared";

export function Slide04() {
  const on = useOn();
  return (
    <Frame n={4} zoom={1.4} eyebrow="Build gate" title={<><span className="hl">Smoke</span> আর <span className="hl">Sanity</span></>} bn="Build test করার মতো কি না, আর fix ঠিক কি না">
      <GateRow
        on={on(1)}
        input="নতুন build"
        title="Smoke: সব দিক, অল্প অল্প"
        checks={["App খোলে?", "Login হয়?", "Logout হয়?"]}
        pass="Full testing শুরু"
        fail="Build reject"
      />
      <GateRow
        on={on(2)}
        input="Bug fix build"
        title="Sanity: এক জায়গা, ভালো করে"
        checks={["শুধু ওই fix", "৫ বার ভুলে lock হয়?"]}
        pass="এগোই"
        fail="Developer-এ ফেরত"
      />
      <Chip on={on(2)} tone="orange">Smoke আর Sanity-র মানে সব team-এ একটু আলাদা হতে পারে, convention জিজ্ঞেস করে নিও।</Chip>
    </Frame>
  );
}
