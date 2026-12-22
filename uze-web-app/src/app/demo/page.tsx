import { redirect } from "next/navigation";

/** Demo host — retired 2026-11-29 (weekly freshness audit). The
 *  Delphi Bridge exhibit that stood here rested on a superseded
 *  November ruling; Gensyn AI and Delphi Protocol are walked away
 *  from entirely and permanently, so the exhibit comes down and
 *  the demo host routes to the tickets surface — the live
 *  demonstration of record. */
export default function DemoHome() {
  redirect("/tickets");
}
