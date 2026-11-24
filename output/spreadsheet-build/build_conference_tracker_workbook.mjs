import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const root = process.env.PROJECT_ROOT || process.cwd();
const outputDir = path.join(root, "output", "spreadsheets");
await fs.mkdir(outputDir, { recursive: true });

const workbook = Workbook.create();

const colors = {
  canvas: "#FFF8EF",
  paper: "#FFFDF9",
  softPaper: "#FFF4DF",
  ink: "#1F2430",
  softInk: "#364052",
  muted: "#606977",
  line: "#D8DED8",
  teal: "#17665C",
  mint: "#2FB8A8",
  mintWash: "#E8FAF3",
  honey: "#EFBD58",
  butterWash: "#FFF6D8",
  periwinkle: "#5A78FF",
  skyWash: "#EDF3FF",
};

function colLetter(n) {
  let s = "";
  while (n > 0) {
    const m = (n - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    n = Math.floor((n - m) / 26);
  }
  return s;
}

function styleSheet(sheet, title, subtitle, headers, widths, rows = 40, options = {}) {
  sheet.showGridLines = false;
  const cols = headers.length;
  const last = colLetter(cols);
  sheet.getRange(`A1:${last}1`).merge();
  sheet.getRange("A1").values = [[title]];
  sheet.getRange("A1").format = {
    fill: colors.teal,
    font: { bold: true, color: "#FFFFFF", size: 16 },
  };
  sheet.getRange(`A2:${last}2`).merge();
  sheet.getRange("A2").values = [[subtitle]];
  sheet.getRange("A2").format = {
    fill: options.subtitleFill || colors.mintWash,
    font: { color: colors.softInk, size: 10 },
  };
  sheet.getRange(`A4:${last}4`).values = [headers];
  sheet.getRange(`A4:${last}4`).format = {
    fill: colors.teal,
    font: { bold: true, color: "#FFFFFF" },
    wrapText: true,
  };
  sheet.getRange(`A5:${last}${rows}`).format = {
    fill: colors.paper,
    font: { color: colors.ink },
    wrapText: true,
    borders: { preset: "all", style: "thin", color: colors.line },
  };
  sheet.getRange(`A4:${last}${rows}`).format.borders = {
    preset: "all",
    style: "thin",
    color: colors.line,
  };
  headers.forEach((_, idx) => {
    const col = colLetter(idx + 1);
    sheet.getRange(`${col}:${col}`).format.columnWidth = widths[idx] || 16;
  });
  sheet.getRange("1:1").format.rowHeight = 28;
  sheet.getRange("2:2").format.rowHeight = 34;
  sheet.getRange("4:4").format.rowHeight = 28;
  sheet.freezePanes.freezeRows(4);
  const table = sheet.tables.add(`A4:${last}${rows}`, true, `${title.replace(/[^A-Za-z0-9]/g, "")}Table`);
  table.showFilterButton = true;
  table.showBandedColumns = false;
  return { last, rows };
}

function addValidation(sheet, range, values) {
  sheet.getRange(range).dataValidation = {
    rule: { type: "list", values },
  };
}

function addStatusFormatting(sheet, range) {
  const r = sheet.getRange(range);
  r.conditionalFormats.add("containsText", {
    text: "Won",
    format: { fill: colors.mintWash, font: { color: colors.teal, bold: true } },
  });
  r.conditionalFormats.add("containsText", {
    text: "Rejected",
    format: { fill: "#FCE8E8", font: { color: "#9F1D1D", bold: true } },
  });
  r.conditionalFormats.add("containsText", {
    text: "Applied",
    format: { fill: colors.butterWash, font: { color: colors.ink } },
  });
}

function addDashboard() {
  const sheet = workbook.worksheets.add("Start Here");
  sheet.showGridLines = false;
  sheet.getRange("A1:H1").merge();
  sheet.getRange("A1").values = [["Conference Leverage Tracker Workbook"]];
  sheet.getRange("A1").format = { fill: colors.teal, font: { bold: true, color: "#FFFFFF", size: 18 } };
  sheet.getRange("A3:H4").merge();
  sheet.getRange("A3").values = [["Use this workbook for the parts of the Conference Leverage Planner that work best as an editable tracker. Fill in the tabs before, during, and after the conference."]];
  sheet.getRange("A3").format = { fill: colors.mintWash, font: { color: colors.softInk }, wrapText: true };
  const rows = [
    ["Tab", "Use it for"],
    ["Funding", "Track scholarships, campus offices, club routes, reimbursements, and next steps."],
    ["Sponsor ROI", "Decide which booths are worth your time and which should be tracked through private channels."],
    ["Private Access", "Track socials, community channels, partner events, and last-minute RSVP links."],
    ["Interviews", "Track interview invites, office hours, sponsor meetings, and prep needs."],
    ["Follow-Up", "Capture human receipts and same-day follow-up actions."],
    ["Sessions", "Track panels, workshops, learning goals, and peer/community takeaways."],
    ["Final Plan", "Summarize what you will actually carry into the conference."],
  ];
  sheet.getRange("A6:B13").values = rows;
  sheet.getRange("A6:B6").format = { fill: colors.teal, font: { bold: true, color: "#FFFFFF" } };
  sheet.getRange("A7:B13").format = { fill: colors.paper, wrapText: true, borders: { preset: "all", style: "thin", color: colors.line } };
  sheet.getRange("A:A").format.columnWidth = 20;
  sheet.getRange("B:B").format.columnWidth = 80;
}

addDashboard();

{
  const sheet = workbook.worksheets.add("Funding");
  const headers = ["Source", "Deadline", "Covers", "Estimated Amount", "Upfront Payment?", "Reimbursement?", "Status", "Contact", "Next Step", "Notes"];
  styleSheet(sheet, "Funding", "Track funding sources, reimbursement risk, and the next action for each path.", headers, [26, 14, 22, 16, 16, 16, 16, 24, 28, 36], 35, { subtitleFill: colors.butterWash });
  const rows = [
    ["Direct conference scholarship", "", "", "", "", "", "Not started", "", "", ""],
    ["Company sponsorship", "", "", "", "", "", "Not started", "", "", ""],
    ["Community org funding", "", "", "", "", "", "Not started", "", "", ""],
    ["University travel grant", "", "", "", "", "", "Not started", "", "", ""],
    ["Department or dean fund", "", "", "", "", "", "Not started", "", "", ""],
    ["Student government or student activities fund", "", "", "", "", "", "Not started", "", "", ""],
    ["Student org or club funding", "", "", "", "", "", "Not started", "", "", ""],
    ["Volunteer registration", "", "", "", "", "", "Not started", "", "", ""],
    ["Backup fund", "", "", "", "", "", "Not started", "", "", ""],
    ["Last-minute ticket/code", "", "", "", "", "", "Not started", "", "", ""],
  ];
  sheet.getRange("A5:J14").values = rows;
  sheet.getRange("D5:D35").format.numberFormat = "$#,##0";
  addValidation(sheet, "E5:E35", ["Yes", "No", "Unsure"]);
  addValidation(sheet, "F5:F35", ["Yes", "No", "Partial", "Unsure"]);
  addValidation(sheet, "G5:G35", ["Not started", "Applied", "Won", "Rejected", "Waiting", "Follow up"]);
  addStatusFormatting(sheet, "G5:G35");
}

{
  const sheet = workbook.worksheets.add("Sponsor ROI");
  const headers = ["Company / Org", "Sponsor Tier", "Role Fit", "Line Risk", "Access Quality", "Reason To Visit", "Best Time", "Category", "Next Step", "Notes"];
  styleSheet(sheet, "Sponsor ROI", "Prioritize time by line cost, access quality, and the specific reason to visit.", headers, [22, 18, 14, 14, 18, 34, 16, 24, 28, 34], 45);
  addValidation(sheet, "B5:B45", ["Title / Platinum", "Track / Technical", "Startup / Exhibitor", "Community / Nonprofit", "School / Research / Public Sector", "Unknown"]);
  addValidation(sheet, "C5:C45", ["High", "Medium", "Low"]);
  addValidation(sheet, "D5:D45", ["High", "Medium", "Low"]);
  addValidation(sheet, "E5:E45", ["Engineer", "Recruiter", "Manager", "Program lead", "Unknown"]);
  addValidation(sheet, "G5:G45", ["Early", "Peak", "Late", "Private event", "Skip booth"]);
  addValidation(sheet, "H5:H45", ["Visit early", "Wait only with reason", "Hidden gem", "Skip booth", "Track privately", "Come back later"]);
}

{
  const sheet = workbook.worksheets.add("Private Access");
  const headers = ["Community / Channel", "Joined?", "Notifications On?", "Event / Social", "Deadline", "Partner Company", "Contact / Link", "Status", "Next Step"];
  styleSheet(sheet, "Private Access", "Track smaller rooms, partner events, community channels, and last-minute RSVP links.", headers, [26, 12, 16, 26, 14, 22, 32, 16, 28], 35, { subtitleFill: colors.skyWash });
  const rows = ["RTC", "SHPE", "NSBE", "ColorStack", "oSTEM", "SWE", "ACM-W / WiCS", "Conference Slack / Discord", "LinkedIn creator / influencer mixer", "Company-hosted social"].map((x) => [x, "", "", "", "", "", "", "Not started", ""]);
  sheet.getRange("A5:I14").values = rows;
  addValidation(sheet, "B5:B35", ["Yes", "No"]);
  addValidation(sheet, "C5:C35", ["Yes", "No"]);
  addValidation(sheet, "H5:H35", ["Not started", "Monitoring", "RSVP'd", "Waitlisted", "Attended", "Skipped"]);
}

{
  const sheet = workbook.worksheets.add("Interviews");
  const headers = ["Company / Org", "Contact", "Format", "Date", "Time", "Location / Link", "Prep Needed", "Follow-Up Sent?", "Next Step", "Notes"];
  styleSheet(sheet, "Interviews", "Track interview invites, office hours, sponsor meetings, and coffee chats.", headers, [22, 22, 22, 14, 12, 28, 34, 16, 28, 34], 35, { subtitleFill: colors.skyWash });
  addValidation(sheet, "C5:C35", ["Recruiter screen", "Technical screen", "Hiring manager chat", "Coffee chat", "Office hour", "Interview suite", "Invite-only social"]);
  addValidation(sheet, "H5:H35", ["Yes", "No", "Not needed"]);
  sheet.getRange("D5:D35").format.numberFormat = "yyyy-mm-dd";
}

{
  const sheet = workbook.worksheets.add("Follow-Up");
  const headers = ["Person", "Company / Org", "Where We Met", "Specific Detail", "Follow-Up Type", "Follow-Up Sent?", "Date Sent", "Next Step", "Notes"];
  styleSheet(sheet, "Follow-Up", "Capture human receipts and convert conversations into next steps.", headers, [20, 22, 18, 36, 22, 16, 14, 30, 34], 45, { subtitleFill: colors.skyWash });
  addValidation(sheet, "C5:C45", ["Booth", "Session", "Social", "Peer", "Interview", "Workshop", "Panel"]);
  addValidation(sheet, "E5:E45", ["Same-day booth follow-up", "Technical follow-up", "Post-interview follow-up", "Soft referral ask", "LinkedIn connection", "Thank-you note"]);
  addValidation(sheet, "F5:F45", ["Yes", "No"]);
  sheet.getRange("G5:G45").format.numberFormat = "yyyy-mm-dd";
}

{
  const sheet = workbook.worksheets.add("Sessions");
  const headers = ["Session / Workshop / Panel", "Why I Chose It", "Key Insight", "Person To Follow Up With", "How This Changes My Strategy", "Next Step"];
  styleSheet(sheet, "Sessions", "Track learning ROI from sessions, workshops, panels, and peer conversations.", headers, [32, 32, 36, 26, 38, 28], 30, { subtitleFill: colors.butterWash });
}

{
  const sheet = workbook.worksheets.add("Final Plan");
  const headers = ["Planning Area", "My Answer"];
  styleSheet(sheet, "Final Plan", "Summarize the plan you will carry into the conference.", headers, [32, 86], 28);
  const rows = [
    ["Conference", ""],
    ["Dates / location", ""],
    ["Primary goal", ""],
    ["Secondary goal", ""],
    ["Decision", "Go / Go only if funded / Wait / Skip"],
    ["Funding status", ""],
    ["Resume/catalog status", ""],
    ["Interview / meeting slots", ""],
    ["Top 5 sponsor targets", ""],
    ["Booth line rule", ""],
    ["Must-attend sessions/workshops/panels", ""],
    ["Private access targets", ""],
    ["People or communities I want to meet", ""],
    ["Human signature", ""],
    ["Best booth question", ""],
    ["Follow-up rule", ""],
    ["Non-job outcomes that would still make this valuable", ""],
    ["One thing I will bring back to my community", ""],
  ];
  sheet.getRange("A5:B22").values = rows;
}

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(path.join(outputDir, "conference-leverage-tracker-workbook.xlsx"));

const preview = await workbook.render({ sheetName: "Start Here", autoCrop: "all", scale: 1, format: "png" });
await fs.writeFile(path.join(outputDir, "conference-leverage-tracker-workbook-preview.png"), new Uint8Array(await preview.arrayBuffer()));
