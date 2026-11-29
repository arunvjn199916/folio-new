"""
Builds the two one-page résumé PDFs served by /api/resume:
  public/resume/Arun-Vijayan-Product-Designer-Resume-International.pdf
  public/resume/Arun-Vijayan-Product-Designer-Resume-India.pdf

Edit CONTENT (shared) or VERSIONS (what differs per region), then run:
  python3 scripts/build-resume.py            (needs: pip install reportlab)
The script fails if a résumé would spill onto a second page.

Only facts Arun can explain in an interview go here (confirmed in round 7):
9 usability sessions, 11 audit issues, design system across 4 products,
6+ B2B brand clients, retirement MVP in 6 weeks to 500+ beta users at 4.2/5.
Fonts are the PDF base-14 Helvetica family: no embedding, readable by every ATS.
"""

from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle, KeepTogether, LayoutError

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "resume"
SITE = "arunfolioproductdesigner.netlify.app"
LINKEDIN = "linkedin.com/in/arun-vijayan-7a103316b"

# ── Content ──────────────────────────────────────────────────────────────────
CONTENT = {
    "name": "Arun Vijayan",
    "title": "Product Designer  ·  AI for regulated FinTech & enterprise SaaS",
    "email": "arunvjn1999@gmail.com",
    "phone": "+91 95977 43417",
    "summary": (
        "Product designer with 5+ years in design, including 3+ years on enterprise SaaS and FinTech products. "
        "I design AI search and assistant workflows for US retirement (401(k)) platforms, with trust patterns for "
        "anything that moves money, and prototype them in real code with Claude and Cursor. Former application "
        "engineer, so designs ship the way they were meant to."
    ),
    "experience": [
        {
            "role": "Executive UI/UX Designer (Product Design)",
            "org": "Congruent Solutions · Chennai",
            "dates": "Sep 2025 – Present",
            "bullets": [
                "Designed a retirement mobile MVP (iOS/Android) from wireframes to production in <b>6 weeks</b>: "
                "<b>500+ beta users</b>, <b>4.2/5</b> satisfaction.",
                "Designed an agentic participant portal that plans enrollment, contribution and investment changes, "
                "explains every number and pauses for the participant's confirmation at each step that touches money.",
                "Designed an AI search and command experience across every platform module, and reusable trust patterns "
                "for regulated finance: source citations, confirmation before transactions, fallback and error states.",
                "Planned and moderated <b>9 usability sessions</b> on the CORE 2.0 portal and audited CORE 3.0, finding "
                "<b>11 issues</b> (incl. 401(k) terminology and missing role-based landing pages); delivered a prototype and handoff spec.",
            ],
        },
        {
            "role": "Product Designer",
            "org": "Euroland IR · Chennai",
            "dates": "Jul 2023 – Sep 2025",
            "bullets": [
                "Redesigned Orion, the internal tool for client rollouts, around each client's tools: five role-based boards, "
                "tool-by-tool progress and one Tool Center.",
                "Designed Shareline, a white-label mobile app that turns 15+ desktop investor-relations tools into one "
                "brandable app, share price first.",
                "Designed natural-language AI search over documents and financial data for investor-relations managers.",
                "Built and maintained the design system used across <b>4 products</b>; ran interviews and usability tests that shaped the roadmap.",
            ],
        },
        {
            "role": "Application Engineer",
            "org": "Embarckle · Coimbatore",
            "dates": "Aug 2021 – Aug 2022",
            "bullets": [
                "Designed client websites (layouts, page flows, responsive UI) and built parts of them through launch; "
                "wrote UI specifications for engineering and QA.",
            ],
        },
        {
            "role": "Graphic Designer",
            "org": "Apexs Automation · Chennai",
            "dates": "Oct 2020 – Aug 2021",
            "bullets": ["Brand identities, logo systems and campaigns for <b>6+ B2B clients</b>."],
        },
    ],
    "cases": [
        ("Orion", "rollout command centre, Euroland IR", "orion-support-system"),
        ("Shareline", "white-label investor app, Euroland IR", "shareline-investor-app"),
        ("Harbor", "agentic 401(k) participant portal, Congruent", "agentic-ai-participant-portal"),
    ],
    "skills": [
        ("Product & AI design", "End-to-end product design, AI search and assistant UX, human-in-the-loop and trust patterns, "
                                "information architecture, interaction design, responsive web and iOS/Android"),
        ("Research", "Usability testing, interviews, UX audits, journey mapping"),
        ("Systems & delivery", "Design systems and tokens, accessibility (WCAG 2.2), design QA, prototypes in code (Next.js, TypeScript)"),
        ("Tools", "Figma (Variables, Dev Mode), Claude, Claude Code, Cursor, Framer, Miro, Notion"),
    ],
    "education": [
        ("Advanced Program in Design & Technology", "Buff Creative College, Coimbatore", "2022 – 2023"),
        ("B.Tech, Information Technology", "Sathyabama Institute of Science and Technology, Chennai", "2016 – 2020"),
    ],
}

# What differs per version: where Arun is open to work, and the closing line.
VERSIONS = {
    "International": {
        "location": "Chennai, India · open to relocation: UAE, Saudi Arabia, Oman, Qatar · remote",
        "extra": "English (fluent), Tamil (native) · Nationality: Indian · Notice period: 30 days",
    },
    "India": {
        "location": "Chennai, India · open to Bengaluru, Hyderabad, Pune, Delhi NCR · remote",
        "extra": "English (fluent), Tamil (native) · Notice period: 30 days",
    },
}

# ── Style ────────────────────────────────────────────────────────────────────
INK = HexColor("#16110f")
INK_2 = HexColor("#4b4440")
ACCENT = HexColor("#7a1218")  # the site's light-theme accent
RULE = HexColor("#d9d3ca")
MARGIN_X, MARGIN_Y = 15 * mm, 12 * mm
FRAME_PAD = 6  # SimpleDocTemplate's default frame padding (pt) on each side
BASE = 9.1

S = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=19, leading=22, textColor=INK),
    "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=10.2, leading=13, textColor=ACCENT, spaceBefore=1),
    "meta": ParagraphStyle("meta", fontName="Helvetica", fontSize=8.4, leading=11, textColor=INK_2),
    "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=8.6, leading=11, textColor=ACCENT, spaceBefore=7, spaceAfter=2),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=BASE, leading=BASE * 1.32, textColor=INK, alignment=TA_LEFT),
    "role": ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=BASE + 0.4, leading=12, textColor=INK),
    "org": ParagraphStyle("org", fontName="Helvetica", fontSize=8.4, leading=10.5, textColor=INK_2),
    "dates": ParagraphStyle("dates", fontName="Helvetica", fontSize=8.4, leading=12, textColor=INK_2, alignment=2),
    "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=BASE, leading=BASE * 1.3, textColor=INK, leftIndent=9, bulletIndent=0, spaceBefore=1.2),
}


def link(url: str, label: str | None = None, scheme: str = "https://") -> str:
    return f'<link href="{scheme}{escape(url)}" color="#16110f"><u>{escape(label or url)}</u></link>'


def section(title: str, line_width: float):
    rule = Table([[""]], colWidths=[line_width], rowHeights=[0.6])
    rule.setStyle(TableStyle([("LINEABOVE", (0, 0), (-1, -1), 0.6, RULE)]))
    return [Paragraph(title.upper(), S["h"]), rule, Spacer(1, 2.5)]


def build(version: str) -> Path:
    v = VERSIONS[version]
    c = CONTENT
    out = OUT_DIR / f"Arun-Vijayan-Product-Designer-Resume-{version}.pdf"
    doc = SimpleDocTemplate(
        str(out), pagesize=A4, leftMargin=MARGIN_X, rightMargin=MARGIN_X, topMargin=MARGIN_Y, bottomMargin=MARGIN_Y,
        title=f"{c['name']} — Product Designer résumé ({version})", author=c["name"], subject="Résumé", creator="scripts/build-resume.py",
    )
    width = doc.width - 2 * FRAME_PAD  # tables must fit inside the frame's inner padding
    story = [
        Paragraph(c["name"], S["name"]),
        Paragraph(escape(c["title"]), S["title"]),
        Spacer(1, 2),
        Paragraph(escape(v["location"]), S["meta"]),
        Paragraph(
            f'{link(c["email"], scheme="mailto:")} · {escape(c["phone"])} · '
            f'{link(LINKEDIN)} · Portfolio: {link(SITE)}',
            S["meta"],
        ),
    ]

    story += section("Summary", width)
    story.append(Paragraph(escape(c["summary"]), S["body"]))

    story += section("Experience", width)
    for job in c["experience"]:
        head = Table(
            [[Paragraph(escape(job["role"]), S["role"]), Paragraph(escape(job["dates"]), S["dates"])]],
            colWidths=[width * 0.72, width * 0.28],
        )
        head.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "BOTTOM"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                                  ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0),
                                  ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
        block = [Spacer(1, 4), head, Paragraph(escape(job["org"]), S["org"])]
        block += [Paragraph(b, S["bullet"], bulletText="•") for b in job["bullets"]]
        story.append(KeepTogether(block))

    story += section("Selected case studies", width)
    cases = " · ".join(f'<b>{escape(name)}</b> — {escape(desc)} ({link(f"{SITE}/en/work/{slug}", "read")})' for name, desc, slug in c["cases"])
    story.append(Paragraph(cases, S["body"]))

    story += section("Skills", width)
    for label, items in c["skills"]:
        story.append(Paragraph(f"<b>{escape(label)}:</b> {escape(items)}", S["body"]))

    story += section("Education", width)
    for degree, place, years in c["education"]:
        row = Table([[Paragraph(f"<b>{escape(degree)}</b> · {escape(place)}", S["body"]), Paragraph(escape(years), S["dates"])]],
                    colWidths=[width * 0.8, width * 0.2])
        row.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                                 ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
        story.append(row)

    story += section("Additional", width)
    story.append(Paragraph(escape(v["extra"]), S["body"]))

    pages = []
    doc.build(story, onLaterPages=lambda canvas, d: pages.append(d.page))
    if pages:
        raise LayoutError(f"{out.name} runs to {max(pages)} pages; trim CONTENT to keep it on one page")
    return out


if __name__ == "__main__":
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for name in VERSIONS:
        print("built", build(name).relative_to(ROOT))
