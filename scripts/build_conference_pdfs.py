from __future__ import annotations

import csv
import html
import re
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import letter, landscape
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
OUT = ROOT / "output" / "pdf"

CANVAS = colors.HexColor("#FFF9F1")
PAPER = colors.HexColor("#FFFDF9")
SOFT_PAPER = colors.HexColor("#FFF2DF")
INK = colors.HexColor("#1F2430")
SOFT_INK = colors.HexColor("#364052")
MUTED = colors.HexColor("#606977")
LINE = colors.HexColor("#D8DED8")
DEEP_TEAL = colors.HexColor("#11685F")
MINT = colors.HexColor("#2FB8A8")
MINT_WASH = colors.HexColor("#E8FAF3")
HONEY = colors.HexColor("#EFBD58")
BUTTER_WASH = colors.HexColor("#FFF6D8")
PERIWINKLE = colors.HexColor("#5A78FF")
SKY_WASH = colors.HexColor("#EDF3FF")
ROSE = colors.HexColor("#E58AA4")
NAVY = colors.HexColor("#17324D")
CORAL = colors.HexColor("#E86F51")
CORAL_WASH = colors.HexColor("#FFF0EA")
BRAND = DEEP_TEAL
SOFT = MINT_WASH
ACCENT = HONEY


PDF_SOURCES = [
    ("conference-leverage-start-here.md", "conference-leverage-start-here.pdf", "Start Here"),
    ("conference-leverage-free-lite-kit.md", "conference-leverage-free-lite-kit.pdf", "Free Lite Kit"),
    ("conference-leverage-full-strategy-kit.md", "conference-leverage-full-strategy-kit.pdf", "Full Strategy Kit"),
    ("conference-leverage-template-bank.md", "conference-leverage-template-bank.pdf", "Template Bank"),
    ("conference-leverage-tracker-pack.md", "conference-leverage-tracker-pack.pdf", "Tracker Pack"),
    ("conference-leverage-one-page-final-plan.md", "conference-leverage-one-page-final-plan.pdf", "One-Page Final Plan"),
]


def clean_inline(text: str) -> str:
    text = html.escape(text.strip())
    text = re.sub(r"\*\*(.*?)\*\*", r"<b>\1</b>", text)
    text = re.sub(r"`([^`]+)`", r"<font name='Courier'>\1</font>", text)
    return text


def styles():
    base = getSampleStyleSheet()
    return {
        "title": ParagraphStyle(
            "Title",
            parent=base["Title"],
            fontName="Helvetica-Bold",
            fontSize=34,
            leading=38,
            textColor=NAVY,
            alignment=TA_LEFT,
            spaceAfter=10,
        ),
        "cover_kicker": ParagraphStyle(
            "CoverKicker",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=8.5,
            leading=10,
            textColor=CORAL,
            alignment=TA_LEFT,
            spaceAfter=8,
        ),
        "subtitle": ParagraphStyle(
            "Subtitle",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=12,
            leading=16.5,
            textColor=MUTED,
            alignment=TA_LEFT,
            spaceAfter=14,
        ),
        "cover_support": ParagraphStyle(
            "CoverSupport",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=9,
            leading=12,
            textColor=SOFT_INK,
            alignment=TA_LEFT,
        ),
        "h1": ParagraphStyle(
            "H1",
            parent=base["Heading1"],
            fontName="Helvetica-Bold",
            fontSize=19,
            leading=23,
            textColor=BRAND,
            spaceBefore=15,
            spaceAfter=8,
            keepWithNext=True,
        ),
        "h2": ParagraphStyle(
            "H2",
            parent=base["Heading2"],
            fontName="Helvetica-Bold",
            fontSize=14,
            leading=18,
            textColor=NAVY,
            spaceBefore=10,
            spaceAfter=6,
            keepWithNext=True,
        ),
        "body": ParagraphStyle(
            "Body",
            parent=base["BodyText"],
            fontName="Helvetica",
            fontSize=10,
            leading=14,
            textColor=INK,
            spaceAfter=6,
        ),
        "small": ParagraphStyle(
            "Small",
            parent=base["BodyText"],
            fontName="Helvetica",
            fontSize=8,
            leading=10,
            textColor=SOFT_INK,
        ),
        "small_header": ParagraphStyle(
            "SmallHeader",
            parent=base["BodyText"],
            fontName="Helvetica-Bold",
            fontSize=8,
            leading=10,
            textColor=colors.white,
        ),
        "quote": ParagraphStyle(
            "Quote",
            parent=base["BodyText"],
            fontName="Helvetica-Oblique",
            fontSize=10.5,
            leading=14,
            leftIndent=18,
            rightIndent=12,
            textColor=NAVY,
            borderColor=HONEY,
            borderWidth=0,
            borderPadding=7,
            backColor=BUTTER_WASH,
            spaceBefore=4,
            spaceAfter=8,
        ),
        "code": ParagraphStyle(
            "Code",
            parent=base["Code"],
            fontName="Courier",
            fontSize=8.4,
            leading=10.5,
            textColor=INK,
            backColor=colors.HexColor("#F8FAF8"),
            borderColor=LINE,
            borderWidth=0.5,
            borderPadding=7,
            spaceBefore=4,
            spaceAfter=8,
        ),
        "bullet": ParagraphStyle(
            "Bullet",
            parent=base["BodyText"],
            fontName="Helvetica",
            fontSize=10,
            leading=13.5,
            leftIndent=13,
            firstLineIndent=0,
            textColor=INK,
        ),
    }


def code_paragraph(text: str, s):
    escaped = html.escape(text).replace("\n", "<br/>")
    return Paragraph(escaped, s["code"])


def footer(canvas, doc):
    canvas.saveState()
    width, height = doc.pagesize
    canvas.setFillColor(CANVAS)
    canvas.rect(0, 0, width, height, stroke=0, fill=1)
    canvas.setFillColor(NAVY)
    canvas.rect(0, height - 0.11 * inch, width, 0.11 * inch, stroke=0, fill=1)
    canvas.setFillColor(MINT)
    canvas.rect(0.62 * inch, height - 0.16 * inch, 1.05 * inch, 0.08 * inch, stroke=0, fill=1)
    canvas.setFillColor(CORAL)
    canvas.rect(1.67 * inch, height - 0.16 * inch, 0.52 * inch, 0.08 * inch, stroke=0, fill=1)
    canvas.setStrokeColor(LINE)
    canvas.line(doc.leftMargin, 0.48 * inch, width - doc.rightMargin, 0.48 * inch)
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(MUTED)
    canvas.drawString(doc.leftMargin, 0.3 * inch, "Conference Leverage Planner")
    canvas.drawRightString(width - doc.rightMargin, 0.3 * inch, f"Page {doc.page}")
    canvas.restoreState()


def make_doc(path: Path, title: str, pagesize=letter):
    doc = BaseDocTemplate(
        str(path),
        pagesize=pagesize,
        leftMargin=0.62 * inch,
        rightMargin=0.62 * inch,
        topMargin=0.68 * inch,
        bottomMargin=0.62 * inch,
        title=title,
        author="Kelly Chen",
    )
    doc.subject = "Conference strategy, funding, sponsor planning, interviews, socials, and follow-up for students"
    doc.keywords = "conference planning, career fair, student conferences, GHC, SHPE, NSBE, funding, interview prep, sponsor strategy"
    frame = Frame(
        doc.leftMargin,
        doc.bottomMargin,
        doc.width,
        doc.height,
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
    )
    doc.addPageTemplates([PageTemplate(id="normal", frames=[frame], onPage=footer)])
    return doc


def cover(title: str, subtitle: str):
    s = styles()
    support = "Funding - Sponsor Strategy - Interview Invites - Socials - Follow-Up"
    return [
        Spacer(1, 0.28 * inch),
        Table(
            [["CAREER STRATEGY FIELD GUIDE", subtitle.upper()]],
            colWidths=[2.25 * inch, 3.9 * inch],
            hAlign="LEFT",
            style=TableStyle(
                [
                    ("BACKGROUND", (0, 0), (0, 0), NAVY),
                    ("TEXTCOLOR", (0, 0), (0, 0), colors.white),
                    ("BACKGROUND", (1, 0), (1, 0), CORAL_WASH),
                    ("TEXTCOLOR", (1, 0), (1, 0), SOFT_INK),
                    ("FONTNAME", (0, 0), (-1, -1), "Helvetica-Bold"),
                    ("FONTSIZE", (0, 0), (-1, -1), 7.2),
                    ("ALIGN", (0, 0), (-1, -1), "CENTER"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 8),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                    ("TOPPADDING", (0, 0), (-1, -1), 6),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                    ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ]
            ),
        ),
        Spacer(1, 0.34 * inch),
        Paragraph("Plan the room before you walk in.", s["cover_kicker"]),
        Paragraph(title, s["title"]),
        Paragraph("A practical career-advancement guide for students preparing for high-stakes conferences.", s["subtitle"]),
        Paragraph(support, s["cover_support"]),
        Spacer(1, 0.28 * inch),
        Table(
            [
                [
                    Paragraph("<b>Decide with confidence</b><br/>Know whether the trip is worth your money, time, and energy.", s["small"]),
                    Paragraph("<b>Find real leverage</b><br/>Use sponsor intent, sessions, socials, and line cost to choose your moves.", s["small"]),
                    Paragraph("<b>Turn moments into next steps</b><br/>Follow up, reflect, and bring the value back after the event.", s["small"]),
                ]
            ],
            colWidths=[2.1 * inch, 2.1 * inch, 2.1 * inch],
            hAlign="LEFT",
            style=TableStyle(
                [
                    ("BACKGROUND", (0, 0), (0, 0), SKY_WASH),
                    ("BACKGROUND", (1, 0), (1, 0), SKY_WASH),
                    ("BACKGROUND", (2, 0), (2, 0), CORAL_WASH),
                    ("BOX", (0, 0), (-1, -1), 0.65, LINE),
                    ("INNERGRID", (0, 0), (-1, -1), 0.35, LINE),
                    ("LEFTPADDING", (0, 0), (-1, -1), 12),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                    ("TOPPADDING", (0, 0), (-1, -1), 12),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 12),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ]
            ),
        ),
        Spacer(1, 0.32 * inch),
        Table(
            [[
                Paragraph("<b>Before you go</b><br/>funding, readiness, resume/catalog timing", s["small"]),
                Paragraph("<b>In the room</b><br/>booth choices, interviews, socials, sessions", s["small"]),
                Paragraph("<b>After it ends</b><br/>follow-up, LinkedIn recap, post-conference leverage", s["small"]),
            ]],
            colWidths=[2.1 * inch, 2.1 * inch, 2.1 * inch],
            hAlign="LEFT",
            style=TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, -1), PAPER),
                    ("LINEABOVE", (0, 0), (-1, 0), 1.2, HONEY),
                    ("LINEBELOW", (0, 0), (-1, 0), 0.45, LINE),
                    ("LEFTPADDING", (0, 0), (-1, -1), 10),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 10),
                    ("TOPPADDING", (0, 0), (-1, -1), 10),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ]
            ),
        ),
        PageBreak(),
    ]


def parse_table(lines: list[str], idx: int, s) -> tuple[Table, int]:
    rows: list[list[str]] = []
    while idx < len(lines) and lines[idx].strip().startswith("|"):
        raw = lines[idx].strip().strip("|")
        cells = [c.strip() for c in raw.split("|")]
        if cells and all(re.fullmatch(r":?-{3,}:?", c or "") for c in cells):
            idx += 1
            continue
        rows.append(cells)
        idx += 1

    max_cols = max(len(r) for r in rows)
    norm_rows = [r + [""] * (max_cols - len(r)) for r in rows]
    para_rows = []
    for row_idx, row in enumerate(norm_rows):
        style = s["small_header"] if row_idx == 0 else s["small"]
        para_rows.append([Paragraph(clean_inline(cell), style) for cell in row])
    width = 7.1 * inch
    col_widths = [width / max_cols] * max_cols
    table = Table(para_rows, colWidths=col_widths, repeatRows=1, hAlign="LEFT")
    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), NAVY),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("GRID", (0, 0), (-1, -1), 0.35, LINE),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 4),
                ("RIGHTPADDING", (0, 0), (-1, -1), 4),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [PAPER, colors.HexColor("#FBFCF8")]),
            ]
        )
    )
    return table, idx


def markdown_to_flowables(markdown: str, subtitle: str):
    s = styles()
    lines = markdown.splitlines()
    flow = []
    title = "Conference Leverage Planner"
    if lines and lines[0].startswith("# "):
        title = lines[0][2:].strip()
        lines = lines[1:]
    flow.extend(cover(title, subtitle))

    idx = 0
    in_code = False
    code_lines: list[str] = []
    para_lines: list[str] = []

    def flush_para():
        nonlocal para_lines
        if para_lines:
            text = " ".join(x.strip() for x in para_lines).strip()
            if text:
                flow.append(Paragraph(clean_inline(text), s["body"]))
            para_lines = []

    while idx < len(lines):
        line = lines[idx]
        stripped = line.strip()

        if stripped.startswith("```"):
            flush_para()
            if not in_code:
                in_code = True
                code_lines = []
            else:
                in_code = False
                flow.append(code_paragraph("\n".join(code_lines), s))
            idx += 1
            continue

        if in_code:
            code_lines.append(line.rstrip())
            idx += 1
            continue

        if not stripped:
            flush_para()
            idx += 1
            continue

        if stripped == "---":
            flush_para()
            flow.append(Spacer(1, 6))
            idx += 1
            continue

        if stripped == "<!-- pagebreak -->":
            flush_para()
            flow.append(PageBreak())
            idx += 1
            continue

        if stripped.startswith("|"):
            flush_para()
            table, idx = parse_table(lines, idx, s)
            flow.append(table)
            flow.append(Spacer(1, 8))
            continue

        if stripped.startswith("## "):
            flush_para()
            text = stripped[3:].strip()
            flow.append(Paragraph(clean_inline(text), s["h1"]))
            idx += 1
            continue

        if stripped.startswith("### "):
            flush_para()
            text = stripped[4:].strip()
            flow.append(Paragraph(clean_inline(text), s["h2"]))
            idx += 1
            continue

        if stripped.startswith("> "):
            flush_para()
            flow.append(Paragraph(clean_inline(stripped[2:]), s["quote"]))
            idx += 1
            continue

        if stripped.startswith("- "):
            flush_para()
            while idx < len(lines) and lines[idx].strip().startswith("- "):
                bullet_text = clean_inline(lines[idx].strip()[2:])
                flow.append(Paragraph(f"- {bullet_text}", s["bullet"]))
                idx += 1
            flow.append(Spacer(1, 4))
            continue

        if re.match(r"\d+\.\s+", stripped):
            flush_para()
            while idx < len(lines) and re.match(r"\d+\.\s+", lines[idx].strip()):
                marker = re.match(r"^(\d+)\.\s+", lines[idx].strip()).group(1)
                item_text = re.sub(r"^\d+\.\s+", "", lines[idx].strip())
                flow.append(Paragraph(f"{marker}. {clean_inline(item_text)}", s["bullet"]))
                idx += 1
            flow.append(Spacer(1, 4))
            continue

        para_lines.append(line)
        idx += 1

    flush_para()
    return flow


def build_markdown_pdf(source: str, output: str, subtitle: str):
    markdown = (DOCS / source).read_text(encoding="utf-8")
    doc = make_doc(OUT / output, subtitle)
    story = markdown_to_flowables(markdown, subtitle)
    doc.build(story)


def build_csv_reference_pdf():
    s = styles()
    source_files = sorted(DOCS.glob("conference-*-tracker.csv"))
    story = cover("Conference Leverage Planner", "CSV Tracker Index")
    story.append(Paragraph("CSV Tracker Files", s["h1"]))
    for source in source_files:
        story.append(Paragraph(source.name, s["h2"]))
        with source.open(newline="", encoding="utf-8") as f:
            rows = list(csv.reader(f))
        if rows:
            preview = rows[: min(6, len(rows))]
            table_rows = []
            for row_idx, row in enumerate(preview):
                style = s["small_header"] if row_idx == 0 else s["small"]
                table_rows.append([Paragraph(clean_inline(cell), style) for cell in row])
            table = Table(table_rows, repeatRows=1, hAlign="LEFT")
            table.setStyle(
                TableStyle(
                    [
                        ("BACKGROUND", (0, 0), (-1, 0), DEEP_TEAL),
                        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                        ("GRID", (0, 0), (-1, -1), 0.35, LINE),
                        ("VALIGN", (0, 0), (-1, -1), "TOP"),
                        ("FONTSIZE", (0, 0), (-1, -1), 7),
                        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [PAPER, colors.HexColor("#FAFBF8")]),
                    ]
                )
            )
            story.append(table)
            story.append(Spacer(1, 10))
    doc = make_doc(OUT / "conference-leverage-csv-tracker-index.pdf", "CSV Tracker Index", pagesize=landscape(letter))
    doc.build(story)


def build_one_page_final_plan():
    s = styles()
    path = OUT / "conference-leverage-one-page-final-plan.pdf"
    doc = make_doc(path, "One-Page Final Plan", pagesize=landscape(letter))
    story = [
        Spacer(1, 0.08 * inch),
        Paragraph("One-Page Final Plan", s["title"]),
        Paragraph("Fill this out after completing the kit. Keep it open, printed, or screenshotted during the conference.", s["subtitle"]),
        Spacer(1, 0.08 * inch),
    ]

    left = [
        ("Conference", ""),
        ("Dates / location", ""),
        ("Primary goal", ""),
        ("Secondary goal", ""),
        ("Decision", "Go / Go only if funded / Wait / Skip"),
        ("Funding status", "Fully funded / Partial / Reimbursement / Out of pocket / Not rational unless funded"),
        ("Resume/catalog status", "Uploaded / Refreshed / Profile complete / Checking messages"),
        ("Booth line rule", ""),
        ("Human signature", ""),
        ("Best booth question", ""),
    ]
    right = [
        ("Interview / meeting slots", "1.\n2.\n3."),
        ("Top 5 sponsor targets", "1.\n2.\n3.\n4.\n5."),
        ("Must-attend sessions", "1.\n2.\n3."),
        ("Private access targets", "1.\n2.\n3."),
        ("People / communities", "1.\n2.\n3."),
        ("Follow-up rule", ""),
        ("Non-job outcomes", "1.\n2.\n3."),
        ("Bring back to community", ""),
    ]

    def mini_table(items, width):
        rows = []
        for label, value in items:
            formatted_value = html.escape(value).replace("\n", "<br/>")
            rows.append([Paragraph(f"<b>{html.escape(label)}</b>", s["small"]), Paragraph(formatted_value, s["small"])])
        tbl = Table(rows, colWidths=[1.35 * inch, width - 1.35 * inch], hAlign="LEFT")
        tbl.setStyle(
            TableStyle(
                [
                    ("GRID", (0, 0), (-1, -1), 0.3, LINE),
                    ("BACKGROUND", (0, 0), (0, -1), MINT_WASH),
                    ("ROWBACKGROUNDS", (1, 0), (1, -1), [PAPER, colors.HexColor("#FAFBF8")]),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 4),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 4),
                    ("TOPPADDING", (0, 0), (-1, -1), 3),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
                ]
            )
        )
        return tbl

    story.append(
        Table(
            [[mini_table(left, 4.95 * inch), mini_table(right, 4.95 * inch)]],
            colWidths=[5.0 * inch, 5.0 * inch],
            style=TableStyle(
                [
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 3),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 3),
                ]
            ),
        )
    )
    doc.build(story)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for source, output, subtitle in PDF_SOURCES:
        if output == "conference-leverage-one-page-final-plan.pdf":
            continue
        build_markdown_pdf(source, output, subtitle)
    build_one_page_final_plan()
    build_csv_reference_pdf()


if __name__ == "__main__":
    main()
