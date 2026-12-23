// Ad spots. An ad only ever shows where the clock is stopped: today that's the
// end screen of a solo run and of a room game (<aside class="ad-slot">).
//
// Off by default: with no ad set, every slot stays hidden and takes no space.
//   window.RAREFY_ADS = { sample: true }          the made-up sample ad
//   window.RAREFY_ADS = { image, link, alt }      one real picture ad, 300x250
// Adding ?ads=sample to the address shows the sample too, for pictures.
//
// Nothing here loads outside scripts, sets cookies or tracks anyone. Keep it
// that way while the game is for all ages.
(function () {
  let ad = window.RAREFY_ADS || null;
  if (/[?&]ads=sample\b/.test(location.search)) ad = { sample: true };
  if (!ad) { window.Ads = { fill() {} }; return; }

  // One jigsaw seam: a line with a knob halfway along each piece.
  function seam(len, step, at, vertical, flip) {
    let d = vertical ? `M${at} 0` : `M0 ${at}`;
    for (let i = 0, p = 0; p < len; i++, p += step) {
      const k = (i + flip) % 2 ? 1 : -1, a = p + step * 0.38, b = p + step * 0.62, m = 8 * k, w = 5;
      const pt = (u, v) => (vertical ? `${at + v} ${u}` : `${u} ${at + v}`);
      d += `L${pt(a, 0)}C${pt(a + 4, m * 0.4)} ${pt(a - w, m * 1.5)} ${pt((a + b) / 2, m * 1.5)}S${pt(b - 4, m * 0.4)} ${pt(b, 0)}L${pt(p + step, 0)}`;
    }
    return d;
  }
  function sampleArt() {
    const seams = [50, 100, 150, 200, 250].map((x, i) => seam(180, 45, x, true, i)).concat([45, 90, 135].map((y, i) => seam(300, 50, y, false, i))).join("");
    const pines = [[18, 150, 1], [40, 158, 1.3], [66, 152, .9], [236, 154, 1.1], [262, 160, 1.4], [286, 152, 1]]
      .map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-34 10-16H5L14 0H-14L-5-16H-10Z" fill="#173b3f"/><path d="M0-34 10-16H5L14 0H0Z" fill="#0f2b33"/></g>`).join("");
    return `<svg viewBox="0 0 300 250" role="img" aria-label="Sample ad for Wobblewood Puzzles, a made-up company">
  <defs>
    <linearGradient id="adSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3f86"/><stop offset=".45" stop-color="#e8708a"/><stop offset=".8" stop-color="#ffc67a"/></linearGradient>
    <linearGradient id="adLake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb37d"/><stop offset="1" stop-color="#3b4f8f"/></linearGradient>
    <clipPath id="adPic"><path d="M0 0H300V180H0Z"/></clipPath>
  </defs>
  <rect width="300" height="250" fill="#fff4df"/>
  <g clip-path="url(#adPic)">
    <rect width="300" height="180" fill="url(#adSky)"/>
    <circle cx="188" cy="84" r="20" fill="#fff0c2"/><circle cx="188" cy="84" r="34" fill="#fff0c2" opacity=".22"/>
    <path d="M0 118 46 62 74 92 118 34 168 104 206 76 300 126V180H0Z" fill="#7a4a86"/>
    <path d="M118 34 133 55 122 62 112 54 101 57ZM46 62 57 74 47 78 36 74Z" fill="#ffe9dc"/>
    <path d="M118 34 168 104 206 76 300 126V180H150Z" fill="#5a3576" opacity=".55"/>
    <path d="M0 138Q80 116 150 134T300 130V180H0Z" fill="#2c5a57"/>
    <path d="M60 180Q96 142 176 146T262 180Z" fill="url(#adLake)"/>
    <path d="M176 153h26M166 160h44M172 167h32" stroke="#fff0c2" stroke-width="2" stroke-linecap="round" opacity=".75"/>
    ${pines}
    <path d="${seams}" fill="none" stroke="#1b1433" stroke-opacity=".42" stroke-width="1.3"/>
    <path d="${seams}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".8" transform="translate(-.9 -.9)"/>
  </g>
  <text x="16" y="208" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#3a2350">Wobblewood Puzzles</text>
  <text x="16" y="230" font-family="Inter,sans-serif" font-weight="600" font-size="13" fill="#7b5b6e">1,000 pieces. One long, cozy weekend.</text>
</svg>`;
  }

  function fill(screen) {
    const slot = screen && screen.querySelector(".ad-slot");
    if (!slot || slot.dataset.ready) return;
    slot.dataset.ready = "1";
    slot.innerHTML = `<small>${ad.sample ? "Sample ad · made-up company" : "Advertisement"}</small>`;
    const box = document.createElement(ad.link ? "a" : "div");
    box.className = "ad-box";
    if (ad.link) { box.href = ad.link; box.target = "_blank"; box.rel = "sponsored noopener noreferrer"; }
    if (ad.sample) box.innerHTML = sampleArt();
    else {
      const img = new Image(300, 250);
      img.alt = ad.alt || "Advertisement";
      img.referrerPolicy = "no-referrer";
      img.onerror = () => { slot.hidden = true; };
      img.src = ad.image;
      box.appendChild(img);
    }
    slot.appendChild(box);
    slot.hidden = false;
  }
  window.Ads = { fill };
})();
