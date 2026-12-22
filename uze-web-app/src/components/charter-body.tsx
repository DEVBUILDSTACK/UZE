import Link from "next/link";
import MermaidDiagram from "@/components/mermaid-diagram";
import { CHARTER, CHARTER_URL } from "@/lib/charter";

/** The charter explanation body, shared by its two appearances:
 *  the DevPartner gating page (developer verbalization) and the
 *  Learn2Launch page (Wonder model framework verbalization). The
 *  framing — kicker, h1, lead — is passed in; the charter body is
 *  identical in both. */
const DFI_SWARM_URL =
  "https://github.com/DEVBUILDSTACK/DFI/tree/master/launch-team/swarm";

export default function CharterBody({
  kicker,
  h1,
  status,
  back,
  linkRepos = true,
}: {
  kicker: string;
  h1: string;
  status: string;
  back?: { href: string; label: string };
  /** Repo links policy, per appearance. DevPartner: live read-only
   *  links into the repos — GitHub itself enforces who holds read
   *  permission, and the link 404s for anyone not yet granted it.
   *  Learn2Launch: no repo links at all — the references render as
   *  plain text and nothing clicks into a repository. */
  linkRepos?: boolean;
}) {
  const ch = CHARTER;

  return (
    <main className="mk dp">
      {back ? (
        <p>
          <Link href={back.href}>{back.label}</Link>
        </p>
      ) : null}
      <p className="dp-kicker">{kicker}</p>
      <h1>{h1}</h1>
      <p>
        <strong>{status}</strong>
      </p>

      <h2>{ch.introHeading}</h2>
      <p>{ch.intro}</p>

      <h2>{ch.creationHeading}</h2>
      <MermaidDiagram chart={ch.creationChart} title={ch.creationChartTitle} />
      <p>{ch.creationBody}</p>

      <h2>{ch.castHeading}</h2>
      {ch.cast.map((member) => (
        <section key={member.name} className="dp-partner">
          <h3>{member.name}</h3>
          <p>{member.body}</p>
        </section>
      ))}

      <h2>{ch.mockHeading}</h2>
      <p>{ch.mockIntro}</p>
      <MermaidDiagram chart={ch.mockChart} title={ch.mockChartTitle} />
      <ol>
        {ch.mockSteps.map((step) => (
          <li key={step.slice(0, 32)}>{step}</li>
        ))}
      </ol>

      <h2>{ch.rulesHeading}</h2>
      <ol>
        {ch.rules.map((rule) => (
          <li key={rule.slice(0, 32)}>{rule}</li>
        ))}
      </ol>

      <h2>{ch.homesHeading}</h2>
      <ul>
        <li>
          The charter (the one rule book): the master decisioning repository,
          GSSMPS —{" "}
          {linkRepos ? (
            <a href={CHARTER_URL}>BLOCKCHAIN-PROJECT-LOOP-CHARTER.md</a>
          ) : (
            "BLOCKCHAIN-PROJECT-LOOP-CHARTER.md"
          )}
        </li>
        <li>
          The scope and specifications it reports to: the DFI repository,{" "}
          {linkRepos ? (
            <a href={DFI_SWARM_URL}>
              <code>launch-team/swarm/</code>
            </a>
          ) : (
            <code>launch-team/swarm/</code>
          )}{" "}
          — Scope v0.2 and Specification v0.3.
        </li>
        <li>
          The doctrine behind it: the Obsidian vault, mirrored into GSSMPS so
          developers read the same text.
        </li>
        <li>
          This explanation: the first step of the developer introduction flow
          on the DevPartner portal, and the Learn2Launch statement of the
          Wonder model framework.
        </li>
      </ul>

      <h2>An evolving model</h2>
      <p>
        This model is not finished, and this page is not a snapshot. The
        multi-agent model changes, improves, and extends as the work teaches
        it — new rulings land, seats and checks are refined, and the loop
        grows. This page is reviewed and refreshed on a rolling
        trimester regimen — a 120-day cycle, three times a year, on the
        last day of the trimester: <strong>April 30, August 31, and
        December 31</strong>, at 9:59:59 PM ET, reported as an addendum
        to that night&rsquo;s dev report — so that what you read here is
        the model as it stands, not as it stood. Between refreshes, the canonical charter in the
        master decisioning repository governs; if this page and the charter
        ever differ, the charter is right and this page is the one that
        moves.
      </p>

      <h2>{ch.addendumHeading}</h2>
      <p>
        <em>{ch.addendumIntro}</em>
      </p>

      <h3>{ch.addendumMapHeading}</h3>
      <table>
        <thead>
          <tr>
            <th>Charter rule</th>
            <th>Substance</th>
            <th>Specification of record</th>
          </tr>
        </thead>
        <tbody>
          {ch.addendumMap.map((row) => (
            <tr key={row.rule}>
              <td>{row.rule}</td>
              <td>{row.substance}</td>
              <td>{row.spec}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>{ch.addendumSeatingHeading}</h3>
      <p>{ch.addendumSeating}</p>
      <p>{ch.addendumSeatingSeats}</p>

      <h3>{ch.addendumTicketHeading}</h3>
      <p>{ch.addendumTicket}</p>

      <h3>{ch.addendumFilingHeading}</h3>
      <ul>
        {ch.addendumFiling.map((line) => (
          <li key={line.slice(0, 32)}>{line}</li>
        ))}
      </ul>

      <h3>{ch.addendumOpenHeading}</h3>
      <p>{ch.addendumOpen}</p>
    </main>
  );
}
