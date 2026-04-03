// item.js — populates item detail page with tips, details, materials + animations
document.addEventListener('DOMContentLoaded', () => {
  const item = loadState('currentItem');
  if (!item) { window.location.href = 'index.html'; return; }

  // ── FADE IN ──
  document.body.classList.add('page-fade');

  // ── ITEM NAME ──
  const nameEl = document.getElementById('displayItemName');
  if (nameEl) nameEl.textContent = item.name.toUpperCase();

  // ── ITEM IMAGE ──
  const imgEl = document.getElementById('itemPicture');
  if (imgEl) {
    imgEl.src = item.image || 'images/placeholder.png';
    imgEl.alt = item.name;
    imgEl.onerror = () => { imgEl.src = 'images/placeholder.png'; };
  }

  // ── TIPS (exactly 3, on this page) ──
  const tipsEl = document.getElementById('tipsList');
  const tips = DB.tips[item.id] || ["Rinse before recycling.","Check your local bin guide.","When in doubt, ask your council."];
  if (tipsEl) {
    tips.slice(0,3).forEach((tip, i) => {
      const div = document.createElement('div');
      div.className = `tip-item anim-item d${i+1}`;
      div.innerHTML = `<span class="tip-num">${i+1}.</span><span>${tip}</span>`;
      tipsEl.appendChild(div);
    });
  }

  // ── DETAILS ──
  const detailsContainer = document.getElementById('detailsSection');
  const selectedDetails = {};
  const details = DB.details[item.id] || [];

  if (detailsContainer && details.length > 0) {
    details.forEach((det, di) => {
      const group = document.createElement('div');
      group.className = `detail-spec-section anim-item d${di+2}`;
      group.innerHTML = `<h3>${det.question}</h3><div class="detail-options" id="det_${det.id}"></div>`;
      detailsContainer.appendChild(group);

      const optCont = group.querySelector('.detail-options');
      det.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'detail-option';
        btn.textContent = opt.label;
        btn.addEventListener('click', () => {
          optCont.querySelectorAll('.detail-option').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          selectedDetails[det.id] = opt.val;
          saveState('selectedDetails', selectedDetails);
          updateNextBtn();
        });
        optCont.appendChild(btn);
      });
    });
  }

  // ── MATERIALS (exactly 4) ──
  const grid = document.getElementById('materialGrid');
  const materials = DB.materials[item.id] || [];
  let selectedMaterial = null;

  if (grid) {
    materials.slice(0,4).forEach((mat, mi) => {
      const card = document.createElement('div');
      card.className = `material-card anim-item d${mi+3}`;
      card.innerHTML = `
        <div class="material-header">
          <div class="material-code">${triSVG(mat.code, mat.col)}</div>
          <div>
            <div class="mat-name">${mat.sym}
              <span class="mat-fullname">${mat.full}</span>
            </div>
          </div>
        </div>
        <div class="mat-detail">
          <span>Common use:</span> ${mat.use}<br>
          <span>Properties:</span> ${mat.props}
        </div>`;
      card.addEventListener('click', () => {
        grid.querySelectorAll('.material-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedMaterial = mat;
        saveState('selectedMaterial', mat);
        updateNextBtn();
      });
      grid.appendChild(card);
    });
  }

  function updateNextBtn() {
    const btn = document.getElementById('nextBtn');
    if (!btn) return;
    const detOk = details.length === 0 || Object.keys(selectedDetails).length >= details.length;
    const matOk = selectedMaterial !== null;
    if (detOk && matOk) {
      btn.style.display = 'inline-block';
      btn.classList.add('anim-item');
      void btn.offsetWidth; // reflow for animation restart
    }
  }

  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      document.body.style.opacity = '0';
      document.body.style.transition = 'opacity 0.3s ease';
      setTimeout(() => { window.location.href = 'recycle.html'; }, 290);
    });
  }
});

function triSVG(code, color) {
  const isShort = code.length <= 2;
  const fs = isShort ? 12 : 8;
  return `<svg viewBox="0 0 46 46" xmlns="http://www.w3.org/2000/svg">
    <polygon points="23,3 43,41 3,41" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>
    <text x="23" y="31" text-anchor="middle" font-family="Oswald,sans-serif" font-size="${fs}" font-weight="700" fill="${color}">${code}</text>
  </svg>`;
}
