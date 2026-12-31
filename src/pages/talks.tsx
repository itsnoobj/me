import React from "react";
import Layout from "@theme/Layout";

type Link = {
  label: string;
  url: string;
};

type Talk = {
  title: string;
  eventUrl?: string; // makes the title clickable, links to the event/meetup page
  venue: string;
  location: string; // "City, Country"
  date: string; // display label, e.g. "Jun 2026"
  image?: string; // cover slide, under static/talks/img/
  description: string;
  links?: Link[]; // recordings, decks, repos, etc. shown below the description
};

type YearGroup = {
  year: string;
  talks: Talk[];
};

// Newest first.
const talks: YearGroup[] = [
  {
    year: "2026",
    talks: [
      {
        title: "Green tests, broken design: formal verification 101",
        eventUrl: "https://www.aicamp.ai/event/eventdetails/W2026121821",
        venue: "Enterprise AI Showcase — AICamp with Paytm and Snowflake",
        location: "Bengaluru, India",
        date: "Dec 19, 2026",
        image: "/talks/img/aicamp-bangalore-2026.jpg",
        description:
          "A small refund flow passes all of its tests, yet a client retry combined with a slow payment provider credits the customer twice. Tests walk the paths someone thought of; a model checker walks every state, checks the rule in each, and hands back the trace that breaks it. A Quint model of the flow finds the double refund in about a second, and the trace count explodes while the state count stays small.",
        links: [
          {
            label: "Slides",
            url: "https://docs.google.com/presentation/d/e/2PACX-1vRMuZOjLpIQCRf7a7SJrWrAtkcrwYqQxPUV7PKpdsPUID4EMY08ICcEXNLWngxX869vhMdJMlO_iNZZ/pub?start=false&loop=true&delayms=60000",
          },
          { label: "Demo", url: "https://itsnoobj.github.io/green-tests-broken-design-formal-verification-101/" },
          { label: "Repo", url: "https://github.com/itsnoobj/green-tests-broken-design-formal-verification-101" },
        ],
      },
      {
        title: "How do we build reliable agents and ship with confidence? Evals and silent failure in production agents",
        eventUrl: "https://www.ai-india.ai/",
        venue: "AI India",
        location: "Pune, India",
        date: "Nov 21, 2026",
        image: "/talks/img/ai-india-pune-2026.jpg",
        description:
          "Forty PRs, all green, and the agent wrote both the code and the tests. Who checks the checker? Using one dropped ₹399 EMI fee as the running example: why evals should test the harness and not just the model, how to grade the tool route and not only the answer, building a golden set and calibrating an LLM judge, telling drift from regression, and turning user corrections into regression tests. With a hands-on demo where you break a small agent on purpose and see which checks notice.",
        links: [
          {
            label: "Slides",
            url: "https://docs.google.com/presentation/d/e/2PACX-1vRNzMCVfsjlNc11ZkhgRMfBYEZIUhKrkarwJd2ghfXM1MWp-eks_3XPDQyBtzY_mZDIJb3jqvdDURVn/pub",
          },
          { label: "Demo", url: "https://itsnoobj.github.io/evals-labs/" },
        ],
      },
      {
        title: "From Embeddings to Search: Inside MongoDB Atlas Vector Search",
        eventUrl: "https://www.meetup.com/mongodb-usergroup-hyderabad/events/316348822/",
        venue: "Hyderabad MongoDB User Group — Entain India",
        location: "Hyderabad, India",
        date: "Sep 26, 2026",
        image: "/talks/img/mongodb-hyderabad-2026.jpg",
        description:
          "What actually happens under a $vectorSearch query: the two-process engine (mongod + mongot) talking over a change stream, scalar/binary quantization squeezing billions of vectors into RAM, and how to measure and tune recall once the demo numbers stop looking real.",
        links: [
          { label: "Watch", url: "https://drive.google.com/file/d/1N3kloxlOcHdgCGjEIOF_DORJqRVrX7nk/view?usp=sharing" },
          {
            label: "Slides",
            url: "https://github.com/itsnoobj/inside-mongodb-vector-db-architecture-talk/blob/main/inside_mongodb_vector_search.md",
          },
          { label: "Repo", url: "https://github.com/itsnoobj/inside-mongodb-vector-db-architecture-talk" },
        ],
      },
      {
        title:
          "When Semantic Search Breaks in Your RAG Systems: RAM Walls, Silent Failures, and the Architecture Decisions",
        eventUrl:
          "https://osskorea2026.sched.com/event/2P8HG/when-semantic-search-breaks-in-your-rag-systems-ram-walls-silent-failures-and-the-architecture-decisions-jeevan-d-c-entain",
        venue: "Open Source Summit Korea — The Linux Foundation",
        location: "Seoul, South Korea",
        date: "Aug 12, 2026",
        image: "/talks/img/oss-korea-2026.jpg",
        description:
          "The team shipped semantic search and it worked — then 100M vectors tripled the RAM bill overnight and filtered queries started silently returning zero results. The RAM math to run before any architecture decision, quantization that hits 32x compression at 95%+ recall, why filtered search is the #1 silent production failure, and when DiskANN, hybrid BM25+vector, or a specialized vector DB actually earns its place — trade-offs in plain English, with live demos.",
        links: [
          { label: "Watch", url: "https://www.youtube.com/watch?v=i8yZYGQz-us" },
          {
            label: "Slides (PDF)",
            url: "https://github.com/itsnoobj/vectors-high-dimensional-data-storage-talk/blob/main/decks/vector_search_basics_to_scale.pdf",
          },
          {
            label: "Write-up",
            url: "https://github.com/itsnoobj/vectors-high-dimensional-data-storage-talk/blob/main/vector_search_basics_to_scale.md",
          },
        ],
      },
      {
        title: "Kafka & Time: The Hardest Dependency",
        eventUrl: "https://www.meetup.com/bangalore-kafka-data-ai/events/315066570/",
        venue: "Bangalore Apache Kafka®, Data & AI Meetup — InMobi",
        location: "Bengaluru, India",
        date: "Jun 20, 2026",
        image: "/talks/img/kafka-time-2026.jpg",
        description:
          "Distributed systems are hard not because they span machines, but because they span time. A look at real production outages caused by partition keys, timestamp modes, and windowing contracts nobody consciously chose.",
        links: [
          { label: "Slides (PDF)", url: "/talks/kafka-time-hardest-dependency.pdf" },
        ],
      },
      {
        title: "How Startups Transform Legacy Organisations from the Inside",
        eventUrl: "https://www.meetup.com/sooner-safer-happier-emea-bvssh/events/315069428/",
        venue: "Sooner Safer Happier EMEA Meetup (BVSSH)",
        location: "Remote / EMEA",
        date: "Jun 16, 2026",
        image: "/talks/img/bvssh-2026.jpg",
        description:
          "How a small acqui-hired startup team, dropped into a 4,000+ person legacy organisation, actually changed the way it worked from the inside — years of setbacks, small wins, and the slow work of building trust rather than pushing best practices.",
        links: [
          { label: "Watch", url: "https://www.youtube.com/watch?v=zX_KYeQyD1o" },
          { label: "Slides (PDF)", url: "/talks/bvssh-transformation-journey.pdf" },
        ],
      },
      {
        title: "OWASP Top 10 for LLM Applications — live breaking and fixing",
        eventUrl: "https://www.meetup.com/darling-meetup/events/314313854/",
        venue: "DARLing Meetup — IBM, Bellandur",
        location: "Bengaluru, India",
        date: "May 16, 2026",
        image: "/talks/img/owasp-llm-top10-2026.jpg",
        description:
          "A live, hands-on session breaking and fixing LLM applications against the OWASP Top 10 for LLM risks — prompt injection, misinformation, excessive agency, supply chain, and more, each with a real demo and a real fix.",
        links: [
          { label: "Slides (PDF)", url: "/talks/owasp-llm-top10.pdf" },
          { label: "Repo", url: "https://github.com/itsnoobj/llm-owasp-10-attack-mitigate-demo" },
        ],
      },
      {
        title: "Vector Search & Storage in PostgreSQL with pgvector",
        eventUrl: "https://www.ivorysql.org/events",
        venue: "HOW2026 — PostgreSQL & IvorySQL Eco Conference",
        location: "Jinan, China",
        date: "Apr 27–28, 2026",
        image: "/talks/img/pgvector-china-2026.jpg",
        description:
          "Inside pgvector: how embeddings get stored (and TOASTed), why B-trees can't index vectors, and how IVFFlat and HNSW trade off build time, recall, and speed — plus quantization and the production gotchas that show up past the demo.",
        links: [
          { label: "Slides (PDF)", url: "/talks/pgvector-ivorysql-china.pdf" },
          { label: "Repo", url: "https://github.com/itsnoobj/vectors-high-dimensional-data-storage-talk" },
        ],
      },
      {
        title: "From Text to Vector: How High Dimensional Data Gets Stored, Searched & Retrieved",
        eventUrl: "https://www.ai-india.ai/home",
        venue: "AI India",
        location: "Bengaluru, India",
        date: "Apr 12, 2026",
        image: "/talks/img/ai-india-bengaluru-2026.jpg",
        description:
          "What actually happens after you call an embedding API — how text becomes vectors, how they're stored, and how semantic search finds the closest match. Starts with a brute-force scan across 50,000 vectors, then shows how IVFFlat and HNSW deliver 50–150x speedups, all in plain SQL you can run on your laptop.",
        links: [
          { label: "Slides (PDF)", url: "/talks/vector-search-fundamentals-ai-india.pdf" },
          { label: "Repo", url: "https://github.com/itsnoobj/vectors-high-dimensional-data-storage-talk" },
        ],
      },
      {
        title: "Storing high-dimensional data at scale",
        eventUrl: "https://mitramandal.ai/past-events",
        venue: "mitramandal.ai Episode 3 — ClayWorks Create (hosted by DailyRounds/Marrow)",
        location: "Bengaluru, India",
        date: "Apr 11, 2026",
        image: "/talks/img/mitramandal-2026.jpg",
        description:
          "What breaks when you push vector search to 100M+ rows on Postgres, how IVF/HNSW and quantization help, and why DiskANN plus hybrid BM25/vector search mattered in production.",
        links: [
          { label: "Watch", url: "https://youtu.be/NFofNNfbk2c" },
          { label: "Repo", url: "https://github.com/itsnoobj/vectors-high-dimensional-data-storage-talk" },
        ],
      },
    ],
  },
  {
    year: "2025",
    talks: [
      {
        title: "Git internals beyond add, commit, push",
        eventUrl: "https://commandlineheroes.one2n.io/episodes/episode-2-bengaluru/",
        venue: "Command Line Heroes Episode 2 — Bengaluru",
        location: "Bengaluru, India",
        date: "Oct 25, 2025",
        image: "/talks/img/git-internals-2025.jpg",
        description:
          "A practical deep dive into Git internals, for using Git with more confidence than the everyday porcelain commands give you.",
        links: [
          { label: "Slides (PDF)", url: "/talks/git-internals-beyond-porcelain.pdf" },
        ],
      },
      {
        title: "Inside pgvector: how PostgreSQL stores and manages high-dimensional data",
        venue: "Hyderabad PostgreSQL User Group",
        location: "Hyderabad, India",
        date: "Dec 19, 2025",
        image: "/talks/img/pgvector-hyderabad-2025.jpg",
        description:
          "How pgvector represents and indexes high-dimensional embeddings inside PostgreSQL, and what that means for query performance at scale.",
        links: [
          { label: "Watch", url: "https://www.youtube.com/watch?v=8EtxdLRnoyw" },
          { label: "Slides (PDF)", url: "/talks/pgvector-hyderabad.pdf" },
          { label: "Repo", url: "https://github.com/itsnoobj/vectors-high-dimensional-data-storage-talk" },
        ],
      },
    ],
  },
  {
    year: "2024",
    talks: [
      {
        title: "Unlocking Efficiency and Collaboration: How Backstage Solves Key Developer Challenges",
        eventUrl: "https://meetups.nabarun.dev/next",
        venue: "Platform Engineering Meetup — Harness.io",
        location: "Bengaluru, India",
        date: "Sep 14, 2024",
        image: "/talks/img/backstage-2024.jpg",
        description:
          "How Backstage, the open-source developer portal, tackles knowledge discovery, code ownership, system interfaces, dependency mapping, tech radar, and service creation.",
        links: [
          {
            label: "Slides",
            url: "https://docs.google.com/presentation/d/1dtFhcUF4vfMho-iP5QOj5ObWi6wJahN_iWMcaY-Xw3s/mobilepresent?slide=id.g3003e63884e_1_78",
          },
        ],
      },
      {
        title: "Effective data consumption from Kafka",
        eventUrl: "https://www.meetup.com/bangalore-kafka-data-streams/events/300653985/",
        venue: "Bangalore Apache Kafka® Meetup — Razorpay",
        location: "Bengaluru, India",
        date: "May 11, 2024",
        description:
          "Configuring consumers for reliability and speed — fetch size, session timeouts, rebalancing, consumer lag, and the tradeoffs between throughput, latency, and resource use.",
      },
    ],
  },
  {
    year: "2023",
    talks: [
      {
        title: "Why, what, and how of practically working with Apache Kafka®",
        eventUrl:
          "https://forum.confluent.io/t/recording-ready-to-view-speaker-q-a-thread-24-february-2023-why-what-and-how-of-practically-working-with-apache-kafka-while-balancing-out-configs/7311",
        venue: "Confluent Community (virtual)",
        location: "Remote",
        date: "Feb 24, 2023",
        description:
          "What problems Kafka actually solves, when to reach for it, and a long walk through common use cases — the knobs to turn and the tradeoffs that come with them.",
        links: [
          {
            label: "Recording",
            url: "https://forum.confluent.io/t/recording-ready-to-view-speaker-q-a-thread-24-february-2023-why-what-and-how-of-practically-working-with-apache-kafka-while-balancing-out-configs/7311",
          },
        ],
      },
    ],
  },
  {
    year: "2022",
    talks: [
      {
        title: "GitLab Bengaluru — first in-person meetup",
        eventUrl: "https://x.com/urAvgKarthik/status/1591677476899536899",
        venue: "GitLab Bengaluru",
        location: "Bengaluru, India",
        date: "Nov 12, 2022",
        description:
          "Spoke at GitLab's first in-person Bengaluru meetup, alongside a full house on a rainy Saturday morning.",
      },
    ],
  },
];

function TalkEntry({ talk }: { talk: Talk }): React.JSX.Element {
  const imageHref = talk.eventUrl ?? talk.links?.[0]?.url;
  return (
    <div className={`talk-entry${talk.image ? " talk-entry--with-image" : ""}`}>
      {talk.image && (
        <a
          className="talk-entry__image"
          href={imageHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img src={talk.image} alt="" loading="lazy" />
        </a>
      )}
      <div className="talk-entry__body">
        <h3 className="talk-entry__title">
          {talk.eventUrl ? (
            <a href={talk.eventUrl} target="_blank" rel="noopener noreferrer">
              {talk.title}
            </a>
          ) : (
            talk.title
          )}
        </h3>
        <p className="talk-entry__meta">
          {talk.venue} · {talk.location} · {talk.date}
        </p>
        <p className="talk-entry__description">{talk.description}</p>
        {talk.links && talk.links.length > 0 && (
          <p className="talk-entry__links">
            {talk.links.map((link, i) => (
              <React.Fragment key={link.url}>
                {i > 0 && " · "}
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} — ${talk.title}`}
                >
                  {link.label} →
                </a>
              </React.Fragment>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

export default function Talks(): React.JSX.Element {
  return (
    <Layout
      title="Talks"
      description="Conference talks, meetups, and community appearances."
    >
      <main className="talks-page">
        <h1>Talks</h1>
        <p className="talks-intro">
          A running list of conference talks, meetups, and community
          appearances — Kafka, vector search, Git, platform engineering, org
          change, whatever I was deep in at the time.
        </p>

        {talks.map((group) => (
          <section key={group.year} className="talks-year">
            <h2 className="talks-year__label">{group.year}</h2>
            {group.talks.map((talk) => (
              <TalkEntry key={talk.title} talk={talk} />
            ))}
          </section>
        ))}
      </main>
    </Layout>
  );
}
