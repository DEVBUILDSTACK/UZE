import type { Metadata } from "next";
import CharterBody from "@/components/charter-body";
import { L2LAUNCH_FRAMING } from "@/lib/charter";

export const metadata: Metadata = { title: L2LAUNCH_FRAMING.title };

/** The Learn2Launch appearance of the Blockchain Project Loop
 *  charter. Same charter, same body as the DevPartner gating page;
 *  the framing differs — here it reads as what it fundamentally is:
 *  the multi-agent swarm, Wonder model framework, the operating
 *  model of Learn2Launch. */
export default function Learn2LaunchCharterPage() {
  return (
    <CharterBody
      kicker={L2LAUNCH_FRAMING.kicker}
      h1={L2LAUNCH_FRAMING.h1}
      status={L2LAUNCH_FRAMING.status}
      linkRepos={false}
    />
  );
}
