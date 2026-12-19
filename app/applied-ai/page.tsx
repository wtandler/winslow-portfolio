import Image from "next/image";
import Link from "next/link";
import { StatusPill } from "@/components/projects/StatusPill";

const title = "Applied AI";
const description =
  "How I check AI research briefs, document analysis and investor responses, what the checks cost and where they failed.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, url: "/applied-ai", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

function Capture({
  name,
  width,
  height,
  alt,
  caption,
}: {
  name: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}) {
  const src = `/images/applied-ai/${name}.png`;
  return (
    <a href={src} className="mb-6 block text-sm">
      <figure>
        <Image src={src} width={width} height={height} alt={alt} unoptimized />
        <figcaption className="mt-2">{caption}</figcaption>
      </figure>
    </a>
  );
}

export default function AppliedAIPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <h1 className="mb-4 text-2xl font-medium tracking-tight sm:text-3xl">
          Applied AI
        </h1>
        <p className="mb-4 text-[var(--text-secondary)]">
          Short Rates Desk is live. Threadbase and Response Desk are in
          development.
        </p>
        <nav
          aria-label="On this page"
          className="prose flex flex-wrap gap-x-4 gap-y-2 text-sm sm:gap-x-5"
        >
          <Link href="#short-rates-desk">Short Rates Desk</Link>
          <Link href="#threadbase">Threadbase</Link>
          <Link href="#response-desk">Response Desk</Link>
        </nav>
      </header>

      <section id="short-rates-desk" className="rule-strong scroll-mt-20 pt-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">Short Rates Desk</h2>
          <StatusPill status="live" />
        </div>
        <div className="prose">
          <p>
            I run <a href="https://shortratesdesk.com/">Short Rates Desk</a>, a
            public research site for U.S. rates traders. Claude Opus 5.5 writes
            the morning and closing briefs. GPT-6.1 Sol checks the facts against
            the market data and documents available at the cutoff.
          </p>
          <p>
            The draft of the{" "}
            <a href="https://www.shortratesdesk.com/notes/2026-12-16">
              December 16 close
            </a>{" "}
            said the implied February fed funds rate “closed at 4.34%.” The
            data showed only the last observed rate. The checker flagged the
            wording and the writer changed it to “was last at 4.34%.”
          </p>
          <Capture
            name="february-fed-funds"
            width={818}
            height={91}
            alt="Published paragraph beginning “February fed funds was last at 4.34%”"
            caption="Brief excerpt, December 16, 2026"
          />
          <p>
            I require a fresh check of the entire brief after each edit. The
            database blocks publication unless the exact text passed. I save
            the inputs and model replies so I can replay a decision without
            paying for another call.
          </p>
          <p>
            <strong>Cost.</strong> I target about $5 per finished brief. Before
            each call, the system reserves its estimated cost, including the
            full output allowance. It counts earlier attempts and blocks a call
            that would take the brief over the $20 emergency limit.
          </p>
          <p>
            <strong>Data error.</strong> A separate review of published briefs
            caught the same error in 13 editions. The feed counted only Treasury
            collateral at the Fed’s standing repo facility. On{" "}
            <a href="https://www.shortratesdesk.com/notes/2026-12-09">
              December 9
            </a>,
            the morning brief reported $104 million. The New York Fed reported
            $106 million including agency debt and mortgage-backed securities.
            The writer and checker both used the incomplete figure. I still
            track this as an open data issue.
          </p>
          <Link href="/projects/short-rates-desk" className="text-sm">
            Short Rates Desk case study
          </Link>
        </div>
      </section>

      <section id="threadbase" className="rule-strong mt-12 scroll-mt-20 pt-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">Threadbase</h2>
          <StatusPill status="in-progress" />
        </div>
        <div className="prose">
          <p>
            I built Threadbase to flag changes across program reports and show
            a reviewer the source pages. It runs in a private Azure development
            environment with nightly checks. I’m preparing the internal alpha.
          </p>
          <p>
            <strong>Validation.</strong> I tested the validator offline by
            changing a finding about fictional loans. It rejected a citation
            to an unread record and an invented figure.
          </p>
          <p>
            A joint guarantee covered a $7.8 million loan and a $4.1 million
            facility. The validator accepted $7.8 million as the group total.
            It also accepted a claim that the correct total of $11.9 million
            fell below the disclosure threshold. At 5% of $236 million in net
            assets, the threshold was $11.8 million.
          </p>
          <p>
            I keep the investigator’s proposal separate from the reviewer’s
            decision. GPT-6.2 Sol uses read-only tools to investigate a standing
            question within a monthly budget. Threadbase checks permissions
            and logs who changes the question or publishes a record type.
          </p>
          <Capture
            name="source-review"
            width={846}
            height={234}
            alt="Threadbase highlights “Complete” and “Deferred” on the same source page for review"
            caption="Source comparison, fictional program report"
          />
          <p>
            <strong>Reading accuracy.</strong> I tested the reader on nine
            synthetic slide decks I used to tune it. The original
            answer key counted 87.1% of accepted facts as correct. Some entries
            used words absent from the slides. After correcting the key and
            excluding 135 entries, I rescored the same output. The score rose
            to 93.1%, still below my 98% target.
          </p>
          <p>
            <strong>Document screening.</strong> In a separate test, a second
            check blocked 20 of 20 pages with planted malicious instructions
            and passed 20 of 20 clean pages.
          </p>
          <p>
            <strong>Proposed use.</strong> For a fund selected for its focus
            on first-lien loans, I’d ask the investigator to flag evidence in
            each manager report that the lending strategy had changed. The
            portfolio manager would review the cited pages and decide whether
            the original investment thesis still holds.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link href="/projects/threadbase">Threadbase case study</Link>
            <Link href="/projects/ai-agent-build-system">Agent Build System</Link>
          </div>
        </div>
      </section>

      <section id="response-desk" className="rule-strong mt-12 scroll-mt-20 pt-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">Response Desk</h2>
          <StatusPill status="in-progress" />
        </div>
        <div className="prose">
          <p>
            Response Desk is a prototype for investor relations teams answering
            due diligence questionnaires. It reuses approved answers and
            checks new sentences against the fund documents they cite. An open
            gap blocks final approval.
          </p>
          <p>
            <strong>Investor terms.</strong> In a browser test with fictional
            investors, the shared library put one investor’s side letter terms
            in another investor’s exported file. I changed the library to
            keep an answer private to that investor if it names them or
            revises a standard answer for them.
            The retest kept those terms out of the next request. The library
            still shares a new answer if it omits the investor’s name, even
            when it contains a negotiated term.
          </p>
          <Capture
            name="answer-library"
            width={826}
            height={261}
            alt="Response Desk restricts an edited fee answer to Calder Mutual and keeps the standard answer unchanged"
            caption="Restricted answer, fictional investor"
          />
          <p>
            <strong>Model choice.</strong> I gave each model the same drafts
            with planted errors. GPT-6 Luna missed an incorrect return
            and a claim that investors received statements monthly instead of
            quarterly. Claude Haiku 5.5 caught both and flagged fewer correct
            sentences.
          </p>
          <table className="mb-2 w-full text-right text-sm tabular-nums">
            <caption className="kicker mb-3 text-left">
              Sentence check
            </caption>
            <thead>
              <tr className="border-b border-[var(--border-strong)] align-bottom">
                <th scope="col" className="pb-2 text-left">Model</th>
                <th scope="col" className="pb-2 pl-2">Errors caught</th>
                <th scope="col" className="pb-2 pl-2">False flags</th>
                <th scope="col" className="pb-2 pl-2">
                  Cost per 40 questions
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--border-subtle)]">
                <th scope="row" className="py-3 text-left font-medium">
                  GPT-6 Luna
                </th>
                <td>28/30</td>
                <td>2/22</td>
                <td>$0.10</td>
              </tr>
              <tr className="border-b border-[var(--border-subtle)]">
                <th scope="row" className="py-3 text-left font-medium">
                  Claude Haiku 5.5
                </th>
                <td>30/30</td>
                <td>1/22</td>
                <td>$0.14</td>
              </tr>
            </tbody>
          </table>
          <p className="text-sm">
            An AI assistant wrote the answer key. I haven’t verified the
            labels. Costs cover the sentence check alone, scaled to 40 questions.
          </p>
          <p>
            The full model comparison cost $12.07. Claude Haiku 5.5 is now the
            default for the sentence check, called directly from Anthropic or
            through Microsoft Foundry. A failed Haiku call goes to GPT-6 Luna.
            Drafting and the check for same or different questions stay on
            Luna. The Foundry connection has unit tests but has not been run
            against a live Foundry account.
          </p>
          <p>
            <strong>Regression tests.</strong> Every pull request replays
            saved model replies. The baseline passes 58 of 71 cases. If
            any of those 58 fails, the check fails even when the overall
            score improves.
          </p>
          <Link href="/projects/response-desk" className="text-sm">
            Response Desk case study
          </Link>
        </div>
      </section>
    </article>
  );
}
