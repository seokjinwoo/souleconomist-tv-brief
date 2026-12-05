'use strict';
const source = document.getElementById('brief-data');
const panel = document.getElementById('quarter-readout');
const select = document.getElementById('brief-quarter');
const readout = document.getElementById('brief-values');
if (source && panel && select && readout) {
  const data = JSON.parse(source.textContent);
  const labels = { consumption: '민간소비', retail: '실질 소매판매' };
  const number = new Intl.NumberFormat('ko-KR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const format = (n) => (n < 0 ? '−' : '+') + number.format(Math.abs(n));
  function update() {
    const quarter = select.value;
    document.querySelectorAll('.quarter-band').forEach((band) => {
      band.classList.toggle('selected', band.dataset.quarter === quarter);
    });
    readout.replaceChildren();
    if (quarter === data.anchor) {
      const p = document.createElement('p');
      p.className = 'anchor-text';
      p.textContent = '실측 기준점으로 두 모형의 격차는 0이며 신뢰구간은 계산하지 않았습니다.';
      readout.append(p);
      return;
    }
    for (const key of Object.keys(labels)) {
      const item = data.quarters[quarter][key];
      const block = document.createElement('div');
      const heading = document.createElement('strong');
      heading.textContent = labels[key];
      block.append(heading);
      for (const [model, label] of [['base','GDP 미포함'], ['lag','GDP 시차 포함']]) {
        const [gap, low, high] = item[model];
        const line = document.createElement('p');
        line.textContent = label + ' ' + format(gap) + '%p (' + format(low) + '~' + format(high) + ')';
        block.append(line);
      }
      readout.append(block);
    }
  }
  select.addEventListener('change', update);
  update();
  panel.hidden = false;
}
