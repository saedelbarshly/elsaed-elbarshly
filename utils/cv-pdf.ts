// Builds the downloadable CV as a real text PDF (searchable, ATS-friendly) from the
// same data the site shows. The layout follows the Amazon SDE CV: centered header,
// ruled uppercase section titles, company/date and role/location rows, bullet lists,
// one-line skill groups. Section order: Summary, Experience, Projects, Education, Skills.
import { profile } from "~/data/profile";

type Doc = import("jspdf").jsPDF;
type Style = "normal" | "bold" | "italic";

// US Letter, in points
const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN_X = 46;
const MARGIN_TOP = 40;
const MARGIN_BOTTOM = 44;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const FONT = "helvetica";
const INK: [number, number, number] = [20, 20, 20];
// Clickable text is navy so a reviewer can tell it is a link
const LINK: [number, number, number] = [18, 68, 140];
const MUTED: [number, number, number] = [110, 110, 110];

// Comfortable reading size for a reviewer; the CV runs onto a second page when needed
const BODY_SIZE = 10.5;

class Writer {
  y = MARGIN_TOP;

  constructor(
    private doc: Doc,
    private size: number,
    private draw: boolean
  ) {}

  private get lead() {
    return this.size * 1.3;
  }

  private font(style: Style, scale = 1) {
    this.doc.setFont(FONT, style);
    this.doc.setFontSize(this.size * scale);
  }

  // Keeps a block together: starts a new page if the block would not fit on this one
  ensure(height: number) {
    if (this.draw && this.y + height > PAGE_H - MARGIN_BOTTOM) {
      this.doc.addPage();
      this.y = MARGIN_TOP;
    }
  }

  private text(str: string, x: number, y: number, align: "left" | "center" | "right" = "left") {
    if (this.draw) this.doc.text(str, x, y, { align });
  }

  header() {
    const { name } = profile.hero;
    const { headline, location, links } = profile.cv;

    this.font("bold", 2.1);
    this.y += this.size * 1.5;
    this.text(name.toUpperCase(), PAGE_W / 2, this.y, "center");

    this.font("bold", 1.05);
    this.y += this.size * 1.55;
    this.text(headline, PAGE_W / 2, this.y, "center");

    // Contact line: plain parts and clickable links, centered as one run
    const parts: { label: string; href?: string }[] = [
      { label: location },
      { label: profile.contact.phone, href: `tel:${profile.contact.phone.replace(/\s/g, "")}` },
      { label: profile.contact.email, href: `mailto:${profile.contact.email}` },
      ...links,
    ];
    let scale = 0.9;
    this.font("normal", scale);
    const sep = "  |  ";
    const width = () =>
      parts.reduce((w, p) => w + this.doc.getTextWidth(p.label), 0) +
      this.doc.getTextWidth(sep) * (parts.length - 1);
    while (width() > CONTENT_W && scale > 0.7) {
      scale -= 0.02;
      this.font("normal", scale);
    }

    this.y += this.size * 1.35;
    let x = (PAGE_W - width()) / 2;
    parts.forEach((p, i) => {
      if (this.draw) {
        this.doc.setTextColor(...(p.href ? LINK : INK));
        this.doc.text(p.label, x, this.y);
        if (p.href) {
          const w = this.doc.getTextWidth(p.label);
          this.doc.link(x, this.y - this.size * scale, w, this.size * scale * 1.2, { url: p.href });
        }
        this.doc.setTextColor(...INK);
      }
      x += this.doc.getTextWidth(p.label);
      if (i < parts.length - 1) {
        this.text(sep, x, this.y);
        x += this.doc.getTextWidth(sep);
      }
    });
    this.y += this.size * 0.3;
  }

  section(title: string) {
    this.ensure(this.size * 6);
    this.font("bold", 1.15);
    // No extra gap when the section opens a fresh page
    this.y += this.y === MARGIN_TOP ? this.size * 1.1 : this.size * 1.9;
    this.text(title.toUpperCase(), MARGIN_X, this.y);
    this.y += this.size * 0.3;
    if (this.draw) {
      this.doc.setLineWidth(0.9);
      this.doc.line(MARGIN_X, this.y, PAGE_W - MARGIN_X, this.y);
    }
    this.y += this.size * 0.35;
  }

  paragraph(str: string) {
    this.font("normal");
    const lines: string[] = this.doc.splitTextToSize(str, CONTENT_W);
    lines.forEach((line) => {
      this.ensure(this.lead);
      this.y += this.lead;
      this.text(line, MARGIN_X, this.y);
    });
  }

  // A row with text on the left and right, e.g. company + dates
  row(
    left: string,
    leftStyle: Style,
    right: string,
    rightStyle: Style,
    opts: { gapBefore?: number; leftLink?: string; rightLink?: string } = {}
  ) {
    const gap = opts.gapBefore ?? 0;
    this.ensure(this.lead + gap);
    this.y += this.lead + gap;

    this.font(leftStyle);
    this.linkText(left, MARGIN_X, opts.leftLink);

    this.font(rightStyle);
    const rightW = this.doc.getTextWidth(right);
    this.linkText(right, PAGE_W - MARGIN_X - rightW, opts.rightLink);
  }

  // Draws text at x on the current line; navy, underlined and clickable when it has a link
  private linkText(str: string, x: number, href?: string) {
    if (!this.draw) return;
    if (!href) {
      this.doc.text(str, x, this.y);
      return;
    }
    const w = this.doc.getTextWidth(str);
    this.doc.setTextColor(...LINK);
    this.doc.text(str, x, this.y);
    this.doc.setDrawColor(...LINK);
    this.doc.setLineWidth(0.5);
    this.doc.line(x, this.y + 1.6, x + w, this.y + 1.6);
    this.doc.link(x, this.y - this.size, w, this.size * 1.3, { url: href });
    this.doc.setTextColor(...INK);
    this.doc.setDrawColor(...INK);
  }

  bulletHeight(str: string) {
    this.font("normal");
    return this.doc.splitTextToSize(str, CONTENT_W - 14).length * this.lead;
  }

  bullet(str: string) {
    this.font("normal");
    const indent = 14;
    const lines: string[] = this.doc.splitTextToSize(str, CONTENT_W - indent);
    // Never split one bullet across two pages
    this.ensure(lines.length * this.lead);
    lines.forEach((line, i) => {
      this.y += this.lead;
      if (i === 0) this.text("•", MARGIN_X + 3, this.y);
      this.text(line, MARGIN_X + indent, this.y);
    });
  }

  // "Label: a, b, c" with a bold label, wrapping under the start of the line
  labelled(label: string, value: string) {
    this.font("bold");
    const labelText = `${label}: `;
    const labelW = this.doc.getTextWidth(labelText);
    this.font("normal");

    const words = value.split(" ");
    const lines: string[] = [];
    let current = "";
    let limit = CONTENT_W - labelW;
    words.forEach((word) => {
      const next = current ? `${current} ${word}` : word;
      if (this.doc.getTextWidth(next) > limit && current) {
        lines.push(current);
        current = word;
        limit = CONTENT_W;
      } else {
        current = next;
      }
    });
    if (current) lines.push(current);

    this.ensure(lines.length * this.lead);
    lines.forEach((line, i) => {
      this.y += this.lead;
      if (i === 0) {
        this.font("bold");
        this.text(labelText, MARGIN_X, this.y);
        this.font("normal");
        this.text(line, MARGIN_X + labelW, this.y);
      } else {
        this.text(line, MARGIN_X, this.y);
      }
    });
  }
}

function render(doc: Doc, size: number, draw: boolean): number {
  const w = new Writer(doc, size, draw);
  doc.setTextColor(...INK);

  w.header();

  w.section("Summary");
  w.paragraph(profile.about.blurb);

  w.section("Experience");
  profile.experience.forEach((exp, i) => {
    const gap = i === 0 ? 0 : size * 0.5;
    // Keep the company, role and first bullet on the same page
    const lead = size * 1.3;
    w.ensure(gap + lead * 2 + w.bulletHeight(`${exp.stories[0].lead} ${exp.stories[0].detail}`));
    const companyLink = profile.about.companies.find((c) => c.name === exp.company)?.href;
    w.row(exp.company, "bold", `${exp.start} – ${exp.end}`, "normal", { gapBefore: gap, leftLink: companyLink });
    w.row(exp.role, "italic", exp.location, "normal");
    exp.stories.forEach((s) => w.bullet(`${s.lead} ${s.detail}`));
  });

  w.section("Projects");
  profile.projects.forEach((p, i) => {
    const gap = i === 0 ? 0 : size * 0.4;
    w.ensure(gap + size * 1.3 + w.bulletHeight(p.cv.summary));
    w.row(p.cv.title, "bold", p.cv.link.label, "normal", { gapBefore: gap, rightLink: p.cv.link.href });
    w.bullet(p.cv.summary);
  });

  w.section("Education");
  profile.education.forEach((e) => {
    w.row(`${e.school}, ${e.degree}`, "bold", `${e.start} – ${e.end}`, "normal");
  });

  w.section("Skills");
  profile.skills.forEach((cat) => {
    const items = "items" in cat && cat.items ? cat.items : cat.groups!.flatMap((g) => g.items);
    w.labelled(cat.title, items.join(", "));
  });

  return w.y;
}

// Click handler for every "Download CV" button. There is no stored PDF: the CV is always
// built from the current data, so it can never be out of date.
export async function onDownloadCv(event: MouseEvent) {
  const button = event.currentTarget as HTMLButtonElement | null;
  if (button?.disabled) return;
  if (button) {
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
  }
  try {
    await downloadCv();
  } catch (error) {
    console.error("CV generation failed", error);
    window.alert("The CV couldn't be created. Please try again.");
  } finally {
    if (button) {
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  }
}

export async function downloadCv() {
  const doc = await buildCvDoc();
  doc.save(profile.cv.fileName);
}

export async function buildCvDoc(): Promise<Doc> {
  const { jsPDF } = await import("jspdf");
  const make = () => new jsPDF({ unit: "pt", format: "letter" });

  const doc = make();
  doc.setProperties({
    title: `${profile.hero.name} — ${profile.hero.title}`,
    author: profile.hero.name,
    subject: "Curriculum vitae",
  });
  render(doc, BODY_SIZE, true);

  // Page numbers, only when the CV runs past one page
  const pages = doc.getNumberOfPages();
  if (pages > 1) {
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i);
      doc.setFont(FONT, "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(...MUTED);
      doc.text(`${profile.hero.name}, page ${i} of ${pages}`, PAGE_W - MARGIN_X, PAGE_H - 22, { align: "right" });
    }
  }
  return doc;
}
