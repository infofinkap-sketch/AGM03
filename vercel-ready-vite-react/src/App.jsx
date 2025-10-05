import React, { useMemo, useState } from "react";

/**
 * ZERO‑DEPENDENCY REACT APP (HTML exports)
 * ----------------------------------------
 * This version embeds your full Board's Report format (sections 1–36) into the app.
 * No external libraries; exports as HTML or Word‑compatible .DOC.
 */

export default function DocsBuilder() {
  // ---------------- State ----------------
  const [company, setCompany] = useState({
    name: "MANDOLIN DESTINATIONS PRIVATE LIMITED",
    cin: "U52291UP2024PTC211237",
    regdOffice:
      "E-2304, ACE Aspire Apartment, Tech Zone-4, Gautam Budh Nagar, Near Lotus Valley School – 201306",
    email: "prashantraisonhariya@gmail.com",
    phone: "8417933648",
    fy: "2024-25",
    fyEnd: "31st March, 2025",
  });

  const [reportMeta, setReportMeta] = useState({
    reportDate: "18/08/2025",
    reportPlace: "Gautam Budha Nagar",
  });

  const [agm, setAgm] = useState({
    date: "September 30, 2025",
    time: "03:00 PM IST",
    venue: "Registered Office",
    auditorFirm: "M/s. MAURYA HEMANT & CO.",
    auditorFrn: "029075C",
  });

  const [financials, setFinancials] = useState({
    revenue: "27000.00",
    otherIncome: "0.00",
    otherIncomeNote: "(Interest on IT refund)",
    totalRevenue: "27000.00",
    materials: "0.00",
    stockInTrade: "0.00",
    inventoryChanges: "0.00",
    employeeBenefits: "0.00",
    financeCosts: "0.00",
    otherExpenses: "27213.00",
    totalExpenses: "27213.00",
    pbt: "-213.00",
    currentTax: "0.00",
    deferredTax: "0.00",
    pat: "-213.00",
    shareCapital: "100000",
    fxEarnings: "0.00",
    fxOutgo: "0.00",
  });

  // Directors table entries: use pipe‑separated lines: Name|DIN|Designation|Date of Appointment
  const [board, setBoard] = useState({
    meetings: ["04/11/2024", "07/01/2025", "24/03/2025"],
    directorsRaw: [
      "PRASHANT KUMAR RAI|07558811|Director|29/10/2024",
      "MEENAKSHI SINGH|10823410|Director|29/10/2024",
      "REENA MISHRA|10823411|Director|29/10/2024",
    ],
  });

  const [tab, setTab] = useState("board");
  const [testOutput, setTestOutput] = useState("");

  // ---------------- Utils ----------------
  const currency = (n) => {
    if (n === undefined || n === null || n === "") return "-";
    const num = Number(String(n).replace(/,/g, ""));
    if (Number.isNaN(num)) return String(n);
    return num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  const noDec = (n) => {
    if (n === undefined || n === null || n === "") return "-";
    const num = Number(String(n).replace(/,/g, ""));
    if (Number.isNaN(num)) return String(n);
    return num.toLocaleString("en-IN");
  };
  const escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[c]);

  const parseDirectors = () => {
    return board.directorsRaw.map((line) => {
      const [name = "", din = "", designation = "Director", date = ""] = line.split("|").map((x) => x.trim());
      return { name, din, designation, date };
    });
  };

  // ---------------- Templates ----------------
  const boardsReportHTML = useMemo(() => {
    const directors = parseDirectors();

    const directorsRows = directors
      .map(
        (d, i) =>
          `<tr><td style="text-align:center;">${i + 1}</td><td>${escapeHTML(
            d.name
          )}</td><td>${escapeHTML(d.designation)} / ${escapeHTML(
            d.din
          )}</td><td style="text-align:center;">${escapeHTML(d.date)}</td></tr>`
      )
      .join("");

    const meetingsRows = board.meetings
      .map(
        (d, i) =>
          `<tr><td style="text-align:center;">${i + 1}</td><td style="text-align:center;">${escapeHTML(
            d
          )}</td><td style="text-align:center;">${directors.length
          .toString()
          .padStart(2, "0")}</td><td style="text-align:center;">${directors.length
          .toString()
          .padStart(2, "0")}</td></tr>`
      )
      .join("");

    return `
    <div style="font-family: ui-sans-serif, system-ui; line-height:1.55;">
      <h2 style="text-align:center; margin:0;">Board’s Report</h2>
      <p style="margin:4px 0;">To</p>
      <p style="margin:4px 0;">The Members of</p>
      <p style="margin:4px 0; font-weight:600;">${escapeHTML(company.name)}</p>
      <p>Your Directors have pleasure in presenting the 01st Annual Report of your Company together with the Audited Statement of Accounts and the Auditors’ Report of your Company for the financial year ended ${escapeHTML(
        company.fyEnd
      )}.</p>

      <h3>1. Financial Highlights</h3>
      <p>The financial performance of your Company for the year ending ${escapeHTML(
        company.fyEnd
      )} is summarized below:</p>
      <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse; width:100%;">
        <tr style="background:#f3f4f6;"><th>Particulars</th><th>2024-25 (₹)</th><th>Previous Year (₹)</th></tr>
        <tr><td>Revenue From Operations</td><td style="text-align:right;">${currency(
          financials.revenue
        )}</td><td style="text-align:center;">N.A.</td></tr>
        <tr><td>Other Income ${financials.otherIncomeNote ? escapeHTML("" + financials.otherIncomeNote) : ""}</td><td style="text-align:right;">${currency(
          financials.otherIncome
        )}</td><td></td></tr>
        <tr><td><b>Total Revenue (A)</b></td><td style="text-align:right;"><b>${currency(
          financials.totalRevenue
        )}</b></td><td></td></tr>
        <tr><td>Cost Of Materials Consumed</td><td style="text-align:right;">${currency(
          financials.materials
        )}</td><td></td></tr>
        <tr><td>Purchase Of Stock-In-Trade</td><td style="text-align:right;">${currency(
          financials.stockInTrade
        )}</td><td></td></tr>
        <tr><td>Changes In Inventories Of Finished Goods, Work-In-Progress And Stock-In-Trade</td><td style="text-align:right;">${currency(
          financials.inventoryChanges
        )}</td><td></td></tr>
        <tr><td>Employee Benefit Expense</td><td style="text-align:right;">${currency(
          financials.employeeBenefits
        )}</td><td></td></tr>
        <tr><td>Financial Costs</td><td style="text-align:right;">${currency(
          financials.financeCosts
        )}</td><td></td></tr>
        <tr><td>Other expenses</td><td style="text-align:right;">${currency(
          financials.otherExpenses
        )}</td><td></td></tr>
        <tr><td><b>Total Expenses (B)</b></td><td style="text-align:right;"><b>${currency(
          financials.totalExpenses
        )}</b></td><td></td></tr>
        <tr><td><b>Profit before Tax</b></td><td style="text-align:right;"><b>${currency(
          financials.pbt
        )}</b></td><td></td></tr>
        <tr><td>Current tax</td><td style="text-align:right;">${currency(
          financials.currentTax
        )}</td><td></td></tr>
        <tr><td>Deferred tax</td><td style="text-align:right;">${currency(
          financials.deferredTax
        )}</td><td></td></tr>
        <tr><td><b>Net Profit after Tax</b></td><td style="text-align:right;"><b>${currency(
          financials.pat
        )}</b></td><td></td></tr>
      </table>

      <h3>2. State of company’s affairs and future outlook</h3>
      <p>During the year under review, the Company commenced its business operations. The Company generated a revenue of ₹${noDec(
        financials.revenue
      )}. Given the initial year of operations, the Company incurred a small net loss of ₹${noDec(
      financials.pat
    ).replace('-', '')} due to administrative and set-up costs. The Directors are confident that as the business stabilises, future years will reflect stronger financial performance.</p>
      <p>The Indian travel and destinations industry is poised for significant growth, driven by increasing disposable incomes, changing lifestyle patterns, and a rising interest in experiential tourism. Greater Noida and NCR regions are rapidly emerging as hubs for leisure, conferences, and corporate tourism. The Company aims to position itself strategically by offering curated travel and destination services with a focus on quality, affordability, and customer satisfaction. Going forward, the Company intends to expand its portfolio, leverage digital platforms for outreach, and build strategic alliances with industry stakeholders. The Directors believe that the Company is well positioned to capture emerging opportunities in this growing market.</p>

      <h3>3. Transfer to reserves in terms of section 134(3)(j)</h3>
      <p>During the year under review, the Company has not transferred any amount to the General Reserve.</p>

      <h3>4. Dividend</h3>
      <p>The Board has not recommended any dividend for the current financial year with a view to conserve funds.</p>

      <h3>5. Change in Nature of Business</h3>
      <p>No change in the nature of business during the year under review.</p>

      <h3>6. Material changes and commitments</h3>
      <p>No material changes and commitments affecting the financial position of the Company occurred between the end of the financial year and the date of this report.</p>

      <h3>7. Share Capital</h3>
      <p>The paid-up share capital as at ${escapeHTML(company.fyEnd)} stood at ₹${noDec(
        financials.shareCapital
      )}. There was no change during the year.</p>

      <h3>8. Transfer to IEPF</h3>
      <p>No amounts were required to be transferred to IEPF.</p>

      <h3>9. Particulars of Loans, Guarantees and Investments</h3>
      <p>Nil during the year under Section 186.</p>

      <h3>10. Information about Subsidiary/ JV/ Associate Company</h3>
      <p>Not Applicable (the Company does not have any).</p>

      <h3>11. Deposits</h3>
      <p>No deposits were invited/accepted under Section 73.</p>

      <h3>12. Disclosure – Rule 2(1)(c)(viii) of the Deposit Rules</h3>
      <p>No loans received from directors or their relatives.</p>

      <h3>13. Related Party Transactions</h3>
      <p>There were no related party transactions during the year; AOC‑2 is not applicable.</p>

      <h3>14. Directors and Key Managerial Personnel</h3>
      <p>There were no changes in the Board during the year. The Board is duly constituted as per requirements.</p>
      <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse; width:100%;">
        <tr style="background:#f3f4f6;"><th style="width:60px;">S. No.</th><th>Name</th><th>Designation / DIN</th><th style="width:140px;">Date of Appointment</th></tr>
        ${directorsRows}
      </table>

      <h3>15. Declaration by Independent Directors</h3>
      <p>Not applicable to a private company.</p>

      <h3>16. Number of Board Meetings</h3>
      <p>During the year, 03 Board Meetings were held in compliance with Section 173 and SS‑1. Details are as under:</p>
      <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse; width:100%;">
        <tr style="background:#f3f4f6;"><th style="width:60px;">S. No.</th><th>Date of Meeting</th><th>Board Strength</th><th>No. of Directors Present</th></tr>
        ${meetingsRows}
      </table>

      <h3>17. Composition of Audit Committee</h3>
      <p>Not applicable to the Company.</p>

      <h3>18. Nomination and Remuneration Committee</h3>
      <p>Not applicable; the Company has not constituted the Committee.</p>

      <h3>19. Board Evaluation</h3>
      <p>Not applicable.</p>

      <h3>20. Directors’ Responsibility Statement</h3>
      <p>(a) Applicable accounting standards followed with proper explanation of material departures, if any;
      (b) policies selected and applied consistently with reasonable and prudent judgments and estimates; (c) adequate records maintained for safeguarding assets and preventing/detecting frauds; (d) accounts prepared on a going concern basis; (e) internal financial controls laid down and operating effectively; and (f) systems devised to ensure legal compliance and operating effectively.</p>

      <h3>21. Internal control systems and their adequacy</h3>
      <p>The Company has adequate internal financial controls with reference to financial statements, SOPs for key processes and periodic compliance monitoring.</p>

      <h3>22. Annual Return</h3>
      <p>Since the Company does not have a website, the MGT‑7 weblink is not applicable. MGT‑9 forms part of the Board’s Report.</p>

      <h3>23. Corporate Social Responsibility (CSR)</h3>
      <p>Section 135 is not applicable to the Company.</p>

      <h3>24. Energy conservation, technology absorption & Forex</h3>
      <p>A) Conservation of energy: Not Applicable. B) Technology absorption: Not Applicable.</p>
      <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse; width:100%;">
        <tr><th>Foreign Exchange Earnings</th><td style="text-align:right;">${currency(
          financials.fxEarnings
        )}</td></tr>
        <tr><th>Foreign Exchange Outgo</th><td style="text-align:right;">${currency(
          financials.fxOutgo
        )}</td></tr>
      </table>

      <h3>25. Business Risk Management</h3>
      <p>Given the Company’s size and nature of operations, risks threatening its existence are minimal; key risks are reviewed periodically.</p>

      <h3>26. Significant and Material Orders</h3>
      <p>None during the year impacting going concern.</p>

      <h3>27. Auditors</h3>
      <p><b>Statutory Auditors & their Report:</b> ${escapeHTML(
        agm.auditorFirm
      )} (FRN: ${escapeHTML(
      agm.auditorFrn
    )}) are proposed to be appointed at the ensuing AGM for five consecutive years. The Auditors’ Report for FY 2024‑25 contains no qualifications, reservations or adverse remarks. The Company has received the eligibility certificate from the Auditors. Notes to accounts are self‑explanatory.</p>
      <p><b>Cost Auditor:</b> Not applicable. <b>Secretarial Auditor:</b> Not applicable.</p>

      <h3>28. Credit Rating of Securities</h3>
      <p>No credit rating obtained.</p>

      <h3>29. CIRP under IBC, 2016</h3>
      <p>No CIRP initiated.</p>

      <h3>30. Failure to Implement any Corporate Action</h3>
      <p>None.</p>

      <h3>31. Secretarial Standards</h3>
      <p>The Company has proper systems to ensure compliance with applicable Secretarial Standards; systems are adequate and operating effectively.</p>

      <h3>32. Sexual Harassment of Women at Workplace (PoSH)</h3>
      <p>The Company has an Anti‑Sexual Harassment Policy. During the year under review, no complaints were received.</p>
      <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse; width:100%;">
        <tr><th>No. of complaints received</th><td style="text-align:center;">0</td></tr>
        <tr><th>No. of complaints disposed of</th><td style="text-align:center;">0</td></tr>
        <tr><th>No. of complaints pending</th><td style="text-align:center;">0</td></tr>
        <tr><th>No. of complaints unsolved</th><td style="text-align:center;">0</td></tr>
      </table>

      <h3>33. Vigil Mechanism / Whistle Blower Policy</h3>
      <p>Not applicable to the Company.</p>

      <h3>34. Fraud Reporting</h3>
      <p>No instance of fraud was reported by the Auditors under Section 143(12).</p>

      <h3>35. Cautionary Statement</h3>
      <p>Forward‑looking statements are subject to risks such as economic conditions, regulatory changes, taxation and market factors; actual results may differ.</p>

      <h3>36. Acknowledgement</h3>
      <p>Your Directors place on record their appreciation for the cooperation from Banks, Government Authorities, Customers, Vendors and Shareholders and the dedicated services of employees.</p>

      <p style="margin-top:18px;">For and on behalf of the Board of Directors of<br/><b>${escapeHTML(
        company.name
      )}</b></p>
      <table style="width:100%; margin-top:8px;" cellspacing="0" cellpadding="6">
        <tr>
          <td style="width:50%; vertical-align:top; border:1px solid #e5e7eb;">
            <b>PRASHANT KUMAR RAI</b><br/>Director<br/>DIN: 07558811
          </td>
          <td style="width:50%; vertical-align:top; border:1px solid #e5e7eb;">
            <b>MEENAKSHI SINGH</b><br/>Director<br/>DIN: 10823410
          </td>
        </tr>
        <tr>
          <td style="border:1px solid #e5e7eb;">Date: ${escapeHTML(
            reportMeta.reportDate
          )}</td>
          <td style="border:1px solid #e5e7eb;">Place: ${escapeHTML(
            reportMeta.reportPlace
          )}</td>
        </tr>
      </table>
    </div>`;
  }, [company, financials, board, reportMeta, agm]);

  const noticeHTML = useMemo(() => {
    return `
    <div style="font-family: ui-sans-serif, system-ui; line-height:1.5;">
      <h2 style="text-align:center; margin:0;">${escapeHTML(company.name)}</h2>
      <p style="text-align:center; margin:4px 0;">CIN: ${escapeHTML(company.cin)}</p>
      <p style="text-align:center; margin:4px 0;">Registered Office: ${escapeHTML(company.regdOffice)}</p>
      <p style="text-align:center; margin:4px 0;">Email: ${escapeHTML(company.email)} | Phone: ${escapeHTML(company.phone)}</p>
      <h3 style="text-align:center; margin-top:12px; text-decoration:underline;">NOTICE OF ANNUAL GENERAL MEETING</h3>
      <p>Notice is hereby given that the Annual General Meeting (AGM) of the members of <b>${escapeHTML(company.name)}</b> will be held on <b>${escapeHTML(agm.date)}</b> at <b>${escapeHTML(agm.time)}</b> at <b>${escapeHTML(agm.venue)}</b> to transact the ordinary business of adoption of standalone financial statements and appointment of statutory auditor (<b>${escapeHTML(agm.auditorFirm)}</b>, FRN: ${escapeHTML(agm.auditorFrn)}).</p>
    </div>`;
  }, [company, agm]);

  const mgt9HTML = useMemo(() => {
    return `
      <div style="font-family: ui-sans-serif, system-ui; line-height:1.6;">
        <h2 style="text-align:center;">FORM NO. MGT-9</h2>
        <p style="text-align:center;">(Pursuant to Section 92(3) of the Companies Act, 2013 and Rule 12(1) of the Companies (Management and Administration) Rules, 2014)</p>
        <h3 style="text-align:center;">EXTRACT OF ANNUAL RETURN</h3>
        <p style="text-align:center;">As on the financial year ended on 31st March, 2025</p>
        <h4>I. Registration and other details</h4>
        <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse; width:100%">
          <tr><td>CIN</td><td>${escapeHTML(company.cin)}</td></tr>
          <tr><td>Registration Date</td><td>[●]</td></tr>
          <tr><td>Name of the Company</td><td>${escapeHTML(company.name)}</td></tr>
          <tr><td>Category / Sub-Category</td><td>Company limited by Shares / Private</td></tr>
          <tr><td>Registered Office & Contact</td><td>${escapeHTML(company.regdOffice)}<br/>Email: ${escapeHTML(company.email)} | Phone: ${escapeHTML(company.phone)}</td></tr>
          <tr><td>Whether listed company</td><td>No</td></tr>
          <tr><td>RTA</td><td>Not Applicable</td></tr>
        </table>
        <h4>II. Principal business activities of the Company</h4>
        <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse; width:100%">
          <tr><th>Sl. No.</th><th>Main products/services</th><th>NIC Code</th><th>% to total turnover</th></tr>
          <tr><td>1</td><td>Travel, Tourism and Destination Services</td><td>7911</td><td>100%</td></tr>
        </table>
        <h4>III. Particulars of holding, subsidiary and associate companies</h4>
        <p>Nil</p>
        <h4>IV. Shareholding Pattern (Equity Share Capital breakup as % of total equity)</h4>
        <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse; width:100%">
          <tr><th>Category</th><th>No. of Shares (beginning)</th><th>%</th><th>No. of Shares (end)</th><th>%</th></tr>
          <tr><td>Promoters</td><td>10,000</td><td>100%</td><td>10,000</td><td>100%</td></tr>
          <tr><td>Public</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
          <tr><td><b>Total</b></td><td><b>10,000</b></td><td><b>100%</b></td><td><b>10,000</b></td><td><b>100%</b></td></tr>
        </table>
        <h4>V. Indebtedness</h4>
        <p>Indebtedness of the Company including interest outstanding/accrued: Nil</p>
        <h4>VI. Remuneration of Directors & KMP</h4>
        <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse; width:100%">
          <tr><th>Particulars</th><th>Amount (₹)</th></tr>
          <tr><td>Remuneration to MD/WTD/Manager</td><td>Nil</td></tr>
          <tr><td>Remuneration to Other Directors</td><td>Nil</td></tr>
          <tr><td>Remuneration to KMP (CEO, CFO, CS)</td><td>Nil</td></tr>
        </table>
        <h4>VII. Penalties / Punishment / Compounding of Offences</h4>
        <p>Nil</p>
      </div>`;
  }, [company]);

  // ---------------- Exports ----------------
  // Safer download helper (works across Chrome, Edge, Firefox, Safari)
  const triggerDownload = (blob, filename) => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.target = "_self";
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    // Delay revoke to avoid race conditions in some browsers
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const downloadHTML = (html, filename) => {
    const blob = new Blob(
      [
        `<!doctype html><html><head><meta charset="utf-8"><title>${filename}</title></head><body>${html}</body></html>`,
      ],
      { type: "text/html" }
    );
    triggerDownload(blob, `${filename}.html`);
  };

  const downloadDOC = (html, filename) => {
    const header = `<!doctype html><html><head><meta charset="utf-8"><title>${filename}</title></head><body>`;
    const footer = `</body></html>`;
    const blob = new Blob([header + html + footer], { type: "application/msword" });
    triggerDownload(blob, `${filename}.doc`);
  };

  // ---------------- Tiny self‑tests ----------------
  const runTests = () => {
    const results = [];
    const assert = (cond, msg) => results.push(`${cond ? "✅" : "❌"} ${msg}`);

    // Currency formatting tests
    assert(currency("27213") === "27,213.00", "currency formats 27213 → 27,213.00 (en‑IN)");
    assert(currency("-213") === "-213.00", "currency keeps negative sign and 2dp");
    assert(currency(100000) === "1,00,000.00", "currency formats 100000 → 1,00,000.00");

    // HTML & DOC blob smoke tests
    try { new Blob(["<html>ok</html>"], { type: "text/html" }); assert(true, "HTML Blob ok"); } catch { assert(false, "HTML Blob fail"); }
    try { new Blob(["<html>ok</html>"], { type: "application/msword" }); assert(true, "DOC Blob ok"); } catch { assert(false, "DOC Blob fail"); }

    setTestOutput(results.join("\n"));
  };

  // ---------------- UI helpers ----------------
  const Section = ({ title, children }) => (
    <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, boxShadow: "0 1px 2px rgba(0,0,0,0.05)", padding: 16, marginBottom: 16 }}>
      <div style={{ fontWeight: 600, marginBottom: 12 }}>{title}</div>
      {children}
    </div>
  );
  const Row = ({ label, children }) => (
    <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 12, alignItems: "center", marginBottom: 10 }}>
      <label style={{ fontSize: 13, color: "#374151" }}>{label}</label>
      {children}
    </div>
  );
  const TextInput = (props) => (
    <input {...props} style={{ width: "100%", border: "1px solid #d1d5db", borderRadius: 8, padding: "8px 10px" }} />
  );
  const TextArea = (props) => (
    <textarea {...props} rows={props.rows || 3} style={{ width: "100%", border: "1px solid #d1d5db", borderRadius: 8, padding: "8px 10px" }} />
  );
  const Button = ({ onClick, children, variant }) => (
    <button onClick={onClick} style={{
      background: variant === "secondary" ? "#e5e7eb" : "#111827",
      color: variant === "secondary" ? "#111827" : "#fff",
      border: "1px solid #d1d5db",
      borderRadius: 10,
      padding: "8px 12px",
      cursor: "pointer",
      fontWeight: 600,
    }}>{children}</button>
  );

  // ---------------- Render ----------------
  return (
    <div style={{ padding: 24, maxWidth: 1100, margin: "0 auto", fontFamily: "ui-sans-serif, system-ui" }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>AGM & Statutory Documents Builder</h1>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {["board", "notice", "mgt9", "fin", "export", "tests"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "8px 12px",
              borderRadius: 10,
              border: "1px solid #d1d5db",
              background: tab === t ? "#111827" : "#fff",
              color: tab === t ? "#fff" : "#111827",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {t === "board" ? "Board’s Report" : t === "notice" ? "AGM Notice" : t === "mgt9" ? "MGT‑9" : t === "fin" ? "Financials" : t === "export" ? "Preview & Export" : "Self‑Tests"}
          </button>
        ))}
      </div>

      {/* Company Profile */}
      <Section title="Company Profile">
        <Row label="Company Name"><TextInput value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} /></Row>
        <Row label="CIN"><TextInput value={company.cin} onChange={(e) => setCompany({ ...company, cin: e.target.value })} /></Row>
        <Row label="Registered Office"><TextArea rows={2} value={company.regdOffice} onChange={(e) => setCompany({ ...company, regdOffice: e.target.value })} /></Row>
        <Row label="Email"><TextInput value={company.email} onChange={(e) => setCompany({ ...company, email: e.target.value })} /></Row>
        <Row label="Phone"><TextInput value={company.phone} onChange={(e) => setCompany({ ...company, phone: e.target.value })} /></Row>
        <Row label="Financial Year label"><TextInput value={company.fy} onChange={(e) => setCompany({ ...company, fy: e.target.value })} /></Row>
        <Row label="FY End (display)"><TextInput value={company.fyEnd} onChange={(e) => setCompany({ ...company, fyEnd: e.target.value })} /></Row>
      </Section>

      {tab === "board" && (
        <>
          <Section title="Board’s Report Settings">
            <Row label="Report Date (for signature)"><TextInput value={reportMeta.reportDate} onChange={(e) => setReportMeta({ ...reportMeta, reportDate: e.target.value })} /></Row>
            <Row label="Report Place (for signature)"><TextInput value={reportMeta.reportPlace} onChange={(e) => setReportMeta({ ...reportMeta, reportPlace: e.target.value })} /></Row>
            <Row label="Board Meetings (comma separated)"><TextInput value={board.meetings.join(', ')} onChange={(e) => setBoard({ ...board, meetings: e.target.value.split(/,\s*/).filter(Boolean) })} /></Row>
            <Row label="Directors – one per line (Name|DIN|Designation|Date)"><TextArea rows={3} value={board.directorsRaw.join('\n')} onChange={(e) => setBoard({ ...board, directorsRaw: e.target.value.split(/\n/).filter(Boolean) })} /></Row>
          </Section>
          <Section title="Board’s Report – Live Preview">
            <div dangerouslySetInnerHTML={{ __html: boardsReportHTML }} />
          </Section>
        </>
      )}

      {tab === "notice" && (
        <>
          <Section title="AGM Notice Settings">
            <Row label="AGM Date"><TextInput value={agm.date} onChange={(e) => setAgm({ ...agm, date: e.target.value })} /></Row>
            <Row label="AGM Time"><TextInput value={agm.time} onChange={(e) => setAgm({ ...agm, time: e.target.value })} /></Row>
            <Row label="AGM Venue"><TextInput value={agm.venue} onChange={(e) => setAgm({ ...agm, venue: e.target.value })} /></Row>
            <Row label="Statutory Auditor Firm"><TextInput value={agm.auditorFirm} onChange={(e) => setAgm({ ...agm, auditorFirm: e.target.value })} /></Row>
            <Row label="FRN"><TextInput value={agm.auditorFrn} onChange={(e) => setAgm({ ...agm, auditorFrn: e.target.value })} /></Row>
          </Section>
          <Section title="AGM Notice – Live Preview">
            <div dangerouslySetInnerHTML={{ __html: noticeHTML }} />
          </Section>
        </>
      )}

      {tab === "mgt9" && (
        <Section title="MGT‑9 – Preview">
          <div dangerouslySetInnerHTML={{ __html: mgt9HTML }} />
        </Section>
      )}

      {tab === "fin" && (
        <Section title="Financial Inputs">
          <Row label="Revenue from Operations (₹)"><TextInput value={financials.revenue} onChange={(e) => setFinancials({ ...financials, revenue: e.target.value })} /></Row>
          <Row label="Other Income (₹)"><TextInput value={financials.otherIncome} onChange={(e) => setFinancials({ ...financials, otherIncome: e.target.value })} /></Row>
          <Row label="Other Income Note"><TextInput value={financials.otherIncomeNote} onChange={(e) => setFinancials({ ...financials, otherIncomeNote: e.target.value })} /></Row>
          <Row label="Total Revenue (₹)"><TextInput value={financials.totalRevenue} onChange={(e) => setFinancials({ ...financials, totalRevenue: e.target.value })} /></Row>
          <Row label="Cost Of Materials (₹)"><TextInput value={financials.materials} onChange={(e) => setFinancials({ ...financials, materials: e.target.value })} /></Row>
          <Row label="Purchase of Stock‑in‑trade (₹)"><TextInput value={financials.stockInTrade} onChange={(e) => setFinancials({ ...financials, stockInTrade: e.target.value })} /></Row>
          <Row label="Inventory Changes (₹)"><TextInput value={financials.inventoryChanges} onChange={(e) => setFinancials({ ...financials, inventoryChanges: e.target.value })} /></Row>
          <Row label="Employee Benefits (₹)"><TextInput value={financials.employeeBenefits} onChange={(e) => setFinancials({ ...financials, employeeBenefits: e.target.value })} /></Row>
          <Row label="Finance Costs (₹)"><TextInput value={financials.financeCosts} onChange={(e) => setFinancials({ ...financials, financeCosts: e.target.value })} /></Row>
          <Row label="Other Expenses (₹)"><TextInput value={financials.otherExpenses} onChange={(e) => setFinancials({ ...financials, otherExpenses: e.target.value })} /></Row>
          <Row label="Total Expenses (₹)"><TextInput value={financials.totalExpenses} onChange={(e) => setFinancials({ ...financials, totalExpenses: e.target.value })} /></Row>
          <Row label="Profit before Tax (₹)"><TextInput value={financials.pbt} onChange={(e) => setFinancials({ ...financials, pbt: e.target.value })} /></Row>
          <Row label="Current Tax (₹)"><TextInput value={financials.currentTax} onChange={(e) => setFinancials({ ...financials, currentTax: e.target.value })} /></Row>
          <Row label="Deferred Tax (₹)"><TextInput value={financials.deferredTax} onChange={(e) => setFinancials({ ...financials, deferredTax: e.target.value })} /></Row>
          <Row label="Net Profit after Tax (₹)"><TextInput value={financials.pat} onChange={(e) => setFinancials({ ...financials, pat: e.target.value })} /></Row>
          <Row label="Paid‑up Share Capital (₹)"><TextInput value={financials.shareCapital} onChange={(e) => setFinancials({ ...financials, shareCapital: e.target.value })} /></Row>
          <Row label="Forex Earnings (₹)"><TextInput value={financials.fxEarnings} onChange={(e) => setFinancials({ ...financials, fxEarnings: e.target.value })} /></Row>
          <Row label="Forex Outgo (₹)"><TextInput value={financials.fxOutgo} onChange={(e) => setFinancials({ ...financials, fxOutgo: e.target.value })} /></Row>
        </Section>
      )}

      {tab === "export" && (
        <Section title="Preview & Export">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>Board’s Report</div>
              <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 10, maxHeight: 320, overflow: "auto" }} dangerouslySetInnerHTML={{ __html: boardsReportHTML }} />
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <Button onClick={() => downloadHTML(boardsReportHTML, `Boards_Report_${company.fy}`)}>Download HTML</Button>
                <Button variant="secondary" onClick={() => downloadDOC(boardsReportHTML, `Boards_Report_${company.fy}`)}>Download DOC (Word)</Button>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>AGM Notice</div>
              <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 10, maxHeight: 320, overflow: "auto" }} dangerouslySetInnerHTML={{ __html: noticeHTML }} />
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <Button onClick={() => downloadHTML(noticeHTML, `AGM_Notice_${company.fy}`)}>Download HTML</Button>
                <Button variant="secondary" onClick={() => downloadDOC(noticeHTML, `AGM_Notice_${company.fy}`)}>Download DOC (Word)</Button>
              </div>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>MGT‑9</div>
              <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 10, maxHeight: 320, overflow: "auto" }} dangerouslySetInnerHTML={{ __html: mgt9HTML }} />
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <Button onClick={() => downloadHTML(mgt9HTML, `MGT9_${company.fy}`)}>Download HTML</Button>
                <Button variant="secondary" onClick={() => downloadDOC(mgt9HTML, `MGT9_${company.fy}`)}>Download DOC (Word)</Button>
              </div>
            </div>
          </div>
        </Section>
      )}

      {tab === "tests" && (
        <Section title="Self‑Tests">
          <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            <Button onClick={runTests}>Run tests</Button>
          </div>
          <pre style={{ background: "#0b1021", color: "#e5e7eb", padding: 12, borderRadius: 8, minHeight: 100 }}>{testOutput || "(no output yet)"}</pre>
          <div style={{ fontSize: 12, color: "#6b7280", marginTop: 8 }}>
            Tests cover currency formatting and Blob export creation.
          </div>
        </Section>
      )}

      <div style={{ fontSize: 12, color: "#6b7280", marginTop: 12 }}>
        Tip: Exports use HTML or Word‑compatible <b>.DOC</b> to avoid external dependencies.
      </div>
    </div>
  );
}
