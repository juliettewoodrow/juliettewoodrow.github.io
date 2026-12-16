import "../probability.css"
import { Header } from "../components/Header"
import { Email } from "../components/Email"
import { useState } from "react"
import { news, papers, courses, awards, SideNav } from "../components/Notebook"

const LAYOUTS = [
    { id: "a", label: "A · Currently + news column" },
    { id: "b", label: "B · Observations log" },
    { id: "c", label: "C · Now line + news in sidebar" },
    { id: "d", label: "D · Now / Recently cards" },
    { id: "e", label: "E · Recently beside intro, TOC on the right" },
    { id: "f", label: "F · Like C, no equation, no plot, no now line" },
    { id: "g", label: "G · Like F, papers and teaching swapped" },
    { id: "h", label: "H · Like G, news beside publications" },
    { id: "i", label: "I · Like G, news as its own section first" },
]

const initialLayout = () => {
    const v = new URLSearchParams(window.location.search).get("news")
    return LAYOUTS.some((l) => l.id === v) ? v : "f"
}

// Under-review papers first on this version.
const orderedPapers = [...papers].sort((x, y) => {
    const rx = x.meta.endsWith("Under review") ? 0 : 1
    const ry = y.meta.endsWith("Under review") ? 0 : 1
    return rx - ry
})

const current = news[0]
const recent = news.slice(1)

const NewsRows = ({ items, className = "" }) => (
    <div className={"pb-news-list " + className}>
        {items.map((item) => (
            <div className="pb-news-row" key={item.when}>
                <span className="pb-mono pb-news-when">{item.when}</span>
                <span>{item.text}</span>
            </div>
        ))}
    </div>
)

const CurrentlyBody = () => (
    <>
        <h3 className="pb-now-title">
            Co-teaching <a href="https://codeinplace.stanford.edu/cipx/intro">Code in Place X</a> with{" "}
            <a href="https://sierrawang.github.io/">Sierra Wang</a>
        </h3>
        <p className="pb-now-text">
            A free, 6-week, online course from Stanford that reimagines how we should teach and learn programming in the age of modern AI. The course experiments with how we can validate what people actually know when AI is always within reach.
        </p>
    </>
)

const NewsA = () => (
    <section className="pb-news-a" id="news">
        <div className="pb-news pb-now-card">
            <p className="pb-kicker">currently</p>
            <CurrentlyBody />
        </div>
        <div className="pb-news-side">
            <p className="pb-kicker pb-kicker-gray">recent news</p>
            <NewsRows items={recent} className="pb-news-stacked" />
        </div>
    </section>
)

const NewsB = () => (
    <section className="pb-news" id="news">
        <p className="pb-kicker">observations, most recent first</p>
        <div className="pb-obs">
            {news.map((item, i) => (
                <div className="pb-obs-row" key={item.when}>
                    <span className="pb-mono pb-obs-var">x<sub>{news.length - i}</sub></span>
                    <span className="pb-mono pb-news-when">{item.when}</span>
                    <span>{item.text}</span>
                </div>
            ))}
        </div>
        <p className="pb-mono pb-obs-foot">posterior: still updating</p>
    </section>
)

const NowLine = () => (
    <p className="pb-nowline" id="news">
        <span className="pb-mono pb-nowline-label">now</span>
        <span>
            Co-teaching <a href="https://codeinplace.stanford.edu/cipx/intro">Code in Place X</a> with{" "}
            <a href="https://sierrawang.github.io/">Sierra Wang</a>, a global course on learning to program alongside AI.
        </span>
    </p>
)

const NewsD = () => (
    <section className="pb-news-d" id="news">
        <div className="pb-news pb-now-card">
            <p className="pb-kicker">now</p>
            <CurrentlyBody />
        </div>
        <div className="pb-recent-card">
            <p className="pb-kicker pb-kicker-gray">recently</p>
            <NewsRows items={recent} className="pb-news-stacked" />
        </div>
    </section>
)

const LayoutSwitcher = ({ layout, setLayout }) => (
    <div className="pb-switcher" role="group" aria-label="News layout (local preview only)">
        <span className="pb-mono">news layout:</span>
        {LAYOUTS.map((l) => (
            <button
                key={l.id}
                type="button"
                aria-pressed={layout === l.id}
                className={layout === l.id ? "pb-switch pb-switch-on" : "pb-switch"}
                onClick={() => setLayout(l.id)}
                title={l.label}
            >
                {l.id.toUpperCase()}
            </button>
        ))}
        <span className="pb-switch-label">{LAYOUTS.find((l) => l.id === layout).label}</span>
    </div>
)

const splitMeta = (meta) => {
    const i = meta.lastIndexOf(". ")
    return { authors: meta.slice(0, i), venue: meta.slice(i + 2) }
}

const BellCurves = () => (
    <svg className="pb-curves" width="300" height="180" viewBox="0 0 300 180" role="img" aria-label="Two overlapping bell curves, one shifted right">
        <line x1="10" y1="160" x2="290" y2="160" stroke="#1c1c1c" strokeWidth="1" />
        <path d="M10 160 C 70 160, 80 40, 120 40 S 170 160, 230 160" fill="#e8ecfb" stroke="#2b4acb" strokeWidth="2" />
        <path d="M60 160 C 120 160, 130 20, 170 20 S 220 160, 290 160" fill="none" stroke="#c2185b" strokeWidth="2" strokeDasharray="5 4" />
        <text x="104" y="32" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#2b4acb">before</text>
        <text x="176" y="14" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#c2185b">with AI?</text>
    </svg>
)

const PapersList = () => (
    <>
        <div className="pb-papers">
            {orderedPapers.map((p) => {
                const { authors, venue } = splitMeta(p.meta)
                return (
                    <div key={p.title} className="pb-paper">
                        <div className="pb-paper-thumb">
                            {p.image ? <img src={p.image} alt="" loading="lazy" style={{ objectPosition: p.imagePosition || "50% 50%" }} /> : <div className="pb-paper-thumb-empty" />}
                            {p.image && (
                                <div className="pb-paper-full" aria-hidden="true">
                                    <img src={p.image} alt="" loading="lazy" />
                                </div>
                            )}
                        </div>
                        <div className="pb-paper-body">
                        <p className="pb-mono pb-venue">{venue}</p>
                        {p.url ? (
                            <a className="pb-paper-title" href={p.url}>{p.title}</a>
                        ) : (
                            <span className="pb-paper-title pb-paper-title-plain">{p.title}</span>
                        )}
                        <p className="pb-paper-result">{p.result}</p>
                        <p className="pb-authors">{authors}</p>
                        </div>
                    </div>
                )
            })}
        </div>
        <div className="pb-papers-footer">
            <a className="pb-mono" href="https://scholar.google.com/citations?user=NsCBeoEAAAAJ&hl=en">... more on Google Scholar</a>
            <span className="pb-equal">* denotes equal contribution</span>
        </div>
    </>
)

const CourseGrid = () => (
    <div className="pb-course-grid">
        {courses.map((c) => (
            <div className="pb-course" key={c.name}>
                <p className="pb-mono pb-course-when">{c.when}</p>
                <p className="pb-course-name"><a href={c.url}>{c.name}</a></p>
                {c.subtitle && <p className="pb-course-subtitle">{c.subtitle}</p>}
                <p className="pb-course-desc">{c.desc}</p>
            </div>
        ))}
    </div>
)

const AwardsList = () => (
    <div className="pb-awards">
        {awards.map((a) => (
            <div key={a.name}>
                {a.url ? <a href={a.url}>{a.name}</a> : a.name}
                {a.year && <span className="pb-small">, {a.year}</span>}
            </div>
        ))}
    </div>
)

const Lead = () => (
    <p className="pb-lead">
        I am a fifth-year PhD student developing AI systems for education, with the goal of improving teaching and learning at scale. My research focuses on AI-generated feedback, uncertainty-aware assessment, and interpretable models of student understanding, combining machine learning, human-centered evaluation, and classroom deployment. More broadly, I am interested in how advances in AI can support teaching without replacing the human relationships at the center of education.
    </p>
)

const AsideNews = () => (
    <section className="pb-aside-news" id="news">
        <h2 className="pb-h2">Recent News</h2>
        <NewsRows items={news} className="pb-news-stacked" />
    </section>
)

const AwardsSection = () => (
    <section id="awards">
        <h2 className="pb-h2">Awards</h2>
        <AwardsList />
    </section>
)

const NAV = {
    news: { id: "news", label: "news" },
    research: { id: "research", label: "publications" },
    teaching: { id: "teaching", label: "teaching" },
    awards: { id: "awards", label: "awards" },
}

// Table-of-contents order per layout, matching each page's reading order.
const NAV_ORDER = {
    a: [NAV.news, NAV.teaching, NAV.research, NAV.awards],
    b: [NAV.news, NAV.teaching, NAV.research, NAV.awards],
    c: [NAV.news, NAV.teaching, NAV.research, NAV.awards],
    d: [NAV.news, NAV.teaching, NAV.research, NAV.awards],
    f: [NAV.teaching, NAV.research, NAV.news, NAV.awards],
    g: [NAV.research, NAV.teaching, NAV.news, NAV.awards],
    h: [NAV.research, NAV.news, NAV.teaching, NAV.awards],
    i: [NAV.news, NAV.research, NAV.teaching, NAV.awards],
}

const E_SECTIONS = [
    { id: "news", label: "news" },
    { id: "research", label: "publications" },
    { id: "teaching", label: "teaching" },
    { id: "awards", label: "awards" },
]

// Layout E: no equation or plot. Intro paragraph with a single "recently" card
// beside it, then publications, teaching, awards, with a sticky TOC on the right.
const HomeE = ({ setIsDungeon }) => (
    <div className="pb-e-layout">
        <div className="pb-wrap pb-e">
            <Header setIsDungeon={setIsDungeon} showBio={false} />

            <section className="pb-hero pb-e-hero" id="news">
                <div className="pb-hero-text">
                    <Lead />
                </div>
                <div className="pb-recent-card pb-e-recent">
                    <p className="pb-kicker pb-kicker-gray">recently</p>
                    <NewsRows items={news} className="pb-news-stacked" />
                </div>
            </section>

            <section className="pb-e-section" id="research">
                <h2 className="pb-h2">Selected Publications</h2>
                <PapersList />
            </section>

            <section className="pb-e-section" id="teaching">
                <h2 className="pb-h2">Teaching</h2>
                <CourseGrid />
            </section>

            <section className="pb-e-section" id="awards">
                <h2 className="pb-h2">Awards</h2>
                <AwardsList />
            </section>

            <footer className="pb-footer">
                <Email className="pb-mono" />
                <span> · Last updated December 2026</span>
            </footer>
        </div>
        <SideNav items={E_SECTIONS} />
    </div>
)

const HomeProbability = ({ setIsDungeon, locked = null }) => {
    const [chosen, setLayout] = useState(initialLayout)
    const layout = locked || chosen
    const plain = layout === "f" || layout === "g" || layout === "h" || layout === "i"
    const papersFirst = layout === "g" || layout === "i"
    const navItems = NAV_ORDER[layout] || NAV_ORDER.a

    return (
    <div className="home pb-page">
        {layout === "e" ? <HomeE setIsDungeon={setIsDungeon} /> : (
        <div className="pb-e-layout">
        <div className={plain ? "pb-wrap pb-e" : "pb-wrap"}>
            <Header setIsDungeon={setIsDungeon} showBio={false} />

            <section className={plain ? "pb-hero pb-hero-plain" : "pb-hero"}>
                <div className="pb-hero-text">
                    {!plain && (
                        <p className="pb-equation">
                            P( learning | AI ) <span className="pb-gt">&gt;</span> P( learning )<span className="pb-q">?</span>
                        </p>
                    )}
                    <Lead />
                </div>
                {!plain && <BellCurves />}
            </section>

            {layout === "a" && <NewsA />}
            {layout === "b" && <NewsB />}
            {layout === "c" && <NowLine />}
            {layout === "d" && <NewsD />}

            {layout === "h" ? (
                <>
                    <div className="pb-columns">
                        <section id="research">
                            <h2 className="pb-h2">Selected Publications</h2>
                            <PapersList />
                        </section>
                        <aside>
                            <AsideNews />
                            <AwardsSection />
                        </aside>
                    </div>
                    <section className="pb-teaching-section pb-first" id="teaching">
                        <h2 className="pb-h2">Teaching</h2>
                        <CourseGrid />
                    </section>
                </>
            ) : (
                <>
                    {layout === "i" && (
                        <section className="pb-teaching-section pb-first" id="news">
                            <h2 className="pb-h2">Recent News</h2>
                            <NewsRows items={news} />
                        </section>
                    )}
                    {papersFirst ? (
                        <section className="pb-teaching-section pb-first" id="research">
                            <h2 className="pb-h2">Selected Publications</h2>
                            <PapersList />
                        </section>
                    ) : (
                        <section className={plain ? "pb-teaching-section pb-first" : "pb-teaching-section"} id="teaching">
                            <h2 className="pb-h2">Teaching</h2>
                            <CourseGrid />
                        </section>
                    )}

                    <div className="pb-columns">
                        {papersFirst ? (
                            <section id="teaching">
                                <h2 className="pb-h2">Teaching</h2>
                                <CourseGrid />
                            </section>
                        ) : (
                            <section id="research">
                                <h2 className="pb-h2">Selected Publications</h2>
                                <PapersList />
                            </section>
                        )}
                        <aside>
                            {layout === "c" && (
                                <section className="pb-aside-news">
                                    <h2 className="pb-h2">News</h2>
                                    <NewsRows items={news} className="pb-news-stacked" />
                                </section>
                            )}
                            {plain && layout !== "i" && <AsideNews />}
                            <AwardsSection />
                        </aside>
                    </div>
                </>
            )}

            <footer className="pb-footer">
                <Email className="pb-mono" />
                <span> · Last updated December 2026</span>
            </footer>
        </div>
        <SideNav items={navItems} />
        </div>
        )}
        {!locked && <LayoutSwitcher layout={layout} setLayout={setLayout} />}
    </div>
    )
}

export default HomeProbability
