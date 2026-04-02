const body = document.body;
const presentationBtn = document.getElementById('presentationBtn');
const a4Btn = document.getElementById('a4Btn');
const presentationView = document.getElementById('presentationView');
const a4View = document.getElementById('a4View');
const pdfBtn = document.getElementById('pdfBtn');
const docBtn = document.getElementById('docBtn');
const copyBtn = document.getElementById('copyBtn');
const statusMessage = document.getElementById('statusMessage');

const summaryText = `Pareto Bootcamp — Day 3 Summary\n\nAdvanced AI: Claude & Lovable\n\nOverview\nDay 3 focused on advanced AI workflows, Claude use cases, vibe coding, and how AI-assisted tools can help create high-converting landing pages and practical web products faster.\n\nKey Takeaways\n- Claude works well for deep analysis, coding, file creation, and long context-heavy work.\n- Chat, desktop app, and project/context folders each have different strengths.\n- Vibe coding means describing the desired experience and letting AI generate the code.\n- You are still the architect; AI is the builder.\n- First outputs are usually incomplete and need iteration.\n- AI tools can build landing pages, dashboards, forms, portals, and internal tools.\n- Good landing pages need structure, trust, clarity, and strong calls to action.\n\nClaude Summary\n- Chat is best for one-off work.\n- Desktop app is useful for file and folder workflows.\n- Projects and context folders improve consistency across ongoing tasks.\n\nVibe Coding\n- Describe what you want to see and feel.\n- Use references.\n- Explain mood and style.\n- Use visual language.\n- Iterate based on feedback.\n- Quality input = quality output.\n\nWhat You Can Build\n- Landing pages\n- Funnels\n- Forms and surveys\n- Dashboards\n- Internal tools\n- Client portals\n- Simple web apps\n\nLanding Page Foundations\n- Landing Page: one page, one goal.\n- Website: multiple pages, multiple goals.\n- Funnel: sequence of pages guiding action.\n- Key sections: Hero, Problem/Solution, Social Proof, How It Works/Features, Benefits/Transformation, Guarantees, Final CTA.\n\nHomework\nCreate a high-converting landing page for Kasim Aslam promoting a 2-hour online webinar on delegation. Use the knowledge base, write the structure and copy, define the 7 sections, start building in Lovable, include AI chat evidence, and submit as PDF or Google Doc.`;

function setStatus(message) {
  statusMessage.textContent = message;
}

function setMode(mode) {
  const isPresentation = mode === 'presentation';
  body.dataset.view = mode;
  presentationView.classList.toggle('is-visible', isPresentation);
  a4View.classList.toggle('is-visible', !isPresentation);
  presentationBtn.classList.toggle('is-active', isPresentation);
  a4Btn.classList.toggle('is-active', !isPresentation);
  presentationBtn.setAttribute('aria-selected', String(isPresentation));
  a4Btn.setAttribute('aria-selected', String(!isPresentation));
  setStatus(`Switched to ${isPresentation ? 'Presentation View' : 'A4 View'}.`);
}

presentationBtn.addEventListener('click', () => setMode('presentation'));
a4Btn.addEventListener('click', () => setMode('a4'));

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(summaryText);
    setStatus('Summary copied to clipboard.');
  } catch (error) {
    setStatus('Copy failed. Your browser may be blocking clipboard access.');
  }
});

docBtn.addEventListener('click', () => {
  const activeNode = body.dataset.view === 'presentation'
    ? document.getElementById('presentationExportRoot').outerHTML
    : document.getElementById('a4ExportRoot').outerHTML;

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Pareto Day 3 Summary</title>
  <style>
    body{font-family:Arial,Helvetica,sans-serif;color:#1f2a22;margin:32px;line-height:1.5}
    h1,h2,h3,h4{color:#2F6B3F}
    .panel,.slide,.a4-sheet{border:1px solid #d9e6d9;border-radius:12px;padding:18px;margin-bottom:16px}
    .slide-tag,.section-kicker{font-size:12px;font-weight:bold;letter-spacing:.08em;text-transform:uppercase;color:#2F6B3F}
    ul,ol{padding-left:20px}
  </style></head><body>${activeNode}</body></html>`;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `pareto-day3-summary-${body.dataset.view}.doc`;
  link.click();
  URL.revokeObjectURL(link.href);
  setStatus('DOC download started.');
});

pdfBtn.addEventListener('click', async () => {
  const root = body.dataset.view === 'presentation'
    ? document.getElementById('presentationExportRoot')
    : document.getElementById('a4ExportRoot');

  const fileName = `pareto-day3-summary-${body.dataset.view}.pdf`;

  if (window.html2pdf) {
    try {
      setStatus('Generating PDF...');
      await window.html2pdf().set({
        margin: body.dataset.view === 'a4' ? 8 : 10,
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: {
          unit: 'mm',
          format: body.dataset.view === 'a4' ? 'a4' : 'a4',
          orientation: body.dataset.view === 'presentation' ? 'landscape' : 'portrait'
        },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      }).from(root).save();
      setStatus('PDF download started.');
      return;
    } catch (error) {
      console.error(error);
    }
  }

  setStatus('PDF library unavailable. Opening print dialog instead.');
  window.print();
});

setMode('presentation');
