// recycle.js — DIY ideas (exactly 3), calculator, filter tags
document.addEventListener('DOMContentLoaded', () => {
  const item = loadState('currentItem');
  const material = loadState('selectedMaterial');
  if (!item) { window.location.href = 'index.html'; return; }

  document.body.classList.add('page-fade');

  // ── FILTER TAGS ──
  const tagsEl = document.getElementById('filterTags');
  if (tagsEl) {
    const details = loadState('selectedDetails') || {};
    const tags = [
      item.name,
      material ? `${material.sym} — ${material.full}` : null,
      ...Object.values(details).map(v => v.replace(/_/g,' '))
    ].filter(Boolean);
    tags.forEach((t, i) => {
      const tag = document.createElement('span');
      tag.className = `filter-tag anim-item d${i+1}`;
      tag.innerHTML = `${t} <span class="rm">✕</span>`;
      tag.querySelector('.rm').addEventListener('click', () => tag.remove());
      tagsEl.appendChild(tag);
    });
  }

  // ── ITEM IMAGE ──
  const imgEl = document.getElementById('itemImage');
  if (imgEl) {
    imgEl.src = item.image || 'images/placeholder.png';
    imgEl.alt = item.name;
    imgEl.onerror = () => { imgEl.src = 'images/placeholder.png'; };
  }

  // ── DIY CARDS (exactly 3) ──
  const diys = DB.diy[item.id] || [];
  for (let i = 0; i < 3; i++) {
    const el = document.getElementById(`diy-${i}`);
    if (!el) continue;
    if (diys[i]) {
      const d = diys[i];
      el.innerHTML = `<div class="lifehack-card-title">${d.name}</div>
        <ol>${d.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`;
    }
    el.classList.add('anim-item', `d${i+2}`);
  }

  // ── CALCULATOR ──
  const key = material ? `${item.id}_${material.id}` : null;
  const calc = (key && DB.calculator[key])
    ? DB.calculator[key]
    : DB.calculator[Object.keys(DB.calculator).find(k => k.startsWith(item.id+'_'))]
    || {water:1, energy:1, co2:0.1};

  let qty = 1;
  const qtyEl    = document.getElementById('calcQty');
  const waterEl  = document.getElementById('saveWater');
  const energyEl = document.getElementById('saveEnergy');
  const co2El    = document.getElementById('saveCO2');

  function updateCalc() {
    setValue(waterEl,  +(calc.water  * qty).toFixed(2));
    setValue(energyEl, +(calc.energy * qty).toFixed(2));
    setValue(co2El,    +(calc.co2    * qty).toFixed(3));
  }
  function setValue(el, v) {
    if (!el) return;
    el.classList.remove('pop');
    void el.offsetWidth;
    el.textContent = v;
    el.classList.add('pop');
  }

  if (qtyEl) qtyEl.addEventListener('input', () => {
    qty = Math.max(1, parseInt(qtyEl.value)||1); updateCalc();
  });
  document.getElementById('qtyPlus')?.addEventListener('click',  () => { qty++; if(qtyEl) qtyEl.value=qty; updateCalc(); });
  document.getElementById('qtyMinus')?.addEventListener('click', () => { if(qty>1){qty--; if(qtyEl) qtyEl.value=qty; updateCalc();} });

  updateCalc();
});
