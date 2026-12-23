// Ad spots, numbered the way companies see them:
//   1 and 2  left and right of the game, on wide windows only (made here)
//   3        the end screen on phones and small windows (<aside class="ad-slot">)
//   4        a billboard in the Hideout's town square (part of the 3D world)
// The side spots sit in the empty space beside the game. They never cover it,
// never move, and stay away from phones and the Hideout.
//
// Off by default: with no ad set, every spot stays hidden and takes no space.
//   window.RAREFY_ADS = { sample: true }     made-up sample ads in every spot
//   window.RAREFY_ADS = {                    real picture ads, any of the four
//     left:  { tall, short, link, alt },     tall is 300x600, short is 300x250
//     right: { tall, short, link, alt },     (short shows on low windows)
//     end:   { short, link, alt },
//     billboard: { short },                  can't be clicked, it's scenery
//   }
// Adding ?ads=sample to the address shows the samples too, for pictures.
//
// Nothing here loads outside scripts, sets cookies or tracks anyone. Keep it
// that way while the game is for all ages.
(function () {
  let ads = window.RAREFY_ADS || null;
  if (/[?&]ads=sample\b/.test(location.search)) ads = { sample: true };
  if (!ads) { window.Ads = { fill() {} }; return; }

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
  function puzzleShort(id) {
    const seams = [50, 100, 150, 200, 250].map((x, i) => seam(180, 45, x, true, i)).concat([45, 90, 135].map((y, i) => seam(300, 50, y, false, i))).join("");
    const pines = [[18, 150, 1], [40, 158, 1.3], [66, 152, .9], [236, 154, 1.1], [262, 160, 1.4], [286, 152, 1]]
      .map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-34 10-16H5L14 0H-14L-5-16H-10Z" fill="#173b3f"/><path d="M0-34 10-16H5L14 0H0Z" fill="#0f2b33"/></g>`).join("");
    return `<svg viewBox="0 0 300 250" role="img" aria-label="Sample ad for Wobblewood Puzzles, a made-up company">
  <defs>
    <linearGradient id="${id}adSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3f86"/><stop offset=".45" stop-color="#e8708a"/><stop offset=".8" stop-color="#ffc67a"/></linearGradient>
    <linearGradient id="${id}adLake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb37d"/><stop offset="1" stop-color="#3b4f8f"/></linearGradient>
    <clipPath id="${id}adPic"><path d="M0 0H300V180H0Z"/></clipPath>
  </defs>
  <rect width="300" height="250" fill="#fff4df"/>
  <g clip-path="url(#${id}adPic)">
    <rect width="300" height="180" fill="url(#${id}adSky)"/>
    <circle cx="188" cy="84" r="20" fill="#fff0c2"/><circle cx="188" cy="84" r="34" fill="#fff0c2" opacity=".22"/>
    <path d="M0 118 46 62 74 92 118 34 168 104 206 76 300 126V180H0Z" fill="#7a4a86"/>
    <path d="M118 34 133 55 122 62 112 54 101 57ZM46 62 57 74 47 78 36 74Z" fill="#ffe9dc"/>
    <path d="M118 34 168 104 206 76 300 126V180H150Z" fill="#5a3576" opacity=".55"/>
    <path d="M0 138Q80 116 150 134T300 130V180H0Z" fill="#2c5a57"/>
    <path d="M60 180Q96 142 176 146T262 180Z" fill="url(#${id}adLake)"/>
    <path d="M176 153h26M166 160h44M172 167h32" stroke="#fff0c2" stroke-width="2" stroke-linecap="round" opacity=".75"/>
    ${pines}
    <path d="${seams}" fill="none" stroke="#1b1433" stroke-opacity=".42" stroke-width="1.3"/>
    <path d="${seams}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".8" transform="translate(-.9 -.9)"/>
  </g>
  <text x="16" y="208" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#3a2350">Wobblewood Puzzles</text>
  <text x="16" y="230" font-family="Inter,sans-serif" font-weight="600" font-size="13" fill="#7b5b6e">1,000 pieces. One long, cozy weekend.</text>
</svg>`;
  }

  // The same company, drawn for the tall 300x600 spot.
  function puzzleTall(id) {
    const xs = [50, 100, 150, 200, 250], ys = [...Array(9)].map((_, i) => (i + 1) * 50);
    const seams = xs.map((x, i) => seam(500, 50, x, true, i)).concat(ys.map((y, i) => seam(300, 50, y, false, i))).join("");
    const pines = [[20, 440, 2.4], [58, 470, 3], [104, 492, 2.2], [206, 488, 2.3], [246, 468, 3.1], [286, 436, 2.3]]
      .map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-34 10-16H5L14 0H-14L-5-16H-10Z" fill="#173b3f"/><path d="M0-34 10-16H5L14 0H0Z" fill="#0f2b33"/></g>`).join("");
    return `<svg viewBox="0 0 300 600" role="img" aria-label="Sample ad for Wobblewood Puzzles, a made-up company">
  <defs>
    <linearGradient id="${id}Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26357a"/><stop offset=".3" stop-color="#8a4f93"/><stop offset=".5" stop-color="#ee7f85"/><stop offset=".68" stop-color="#ffc67a"/></linearGradient>
    <linearGradient id="${id}Lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb37d"/><stop offset="1" stop-color="#3b4f8f"/></linearGradient>
  </defs>
  <rect width="300" height="600" fill="#fff4df"/>
  <svg width="300" height="500" viewBox="0 0 300 500">
    <rect width="300" height="500" fill="url(#${id}Sky)"/>
    <g fill="#fff" opacity=".8"><circle cx="42" cy="38" r="1.6"/><circle cx="96" cy="84" r="1.2"/><circle cx="150" cy="30" r="1.4"/><circle cx="228" cy="62" r="1.7"/><circle cx="270" cy="24" r="1.2"/></g>
    <circle cx="206" cy="196" r="62" fill="#fff0c2" opacity=".2"/><circle cx="206" cy="196" r="36" fill="#fff0c2"/>
    <path d="M0 330 52 226 88 276 142 150 214 296 252 246 300 330V500H0Z" fill="#7a4a86"/>
    <path d="M142 150 168 203 152 214 140 198 124 212 118 206ZM52 226 70 251 56 260 40 250Z" fill="#ffe9dc"/>
    <path d="M142 150 214 296 252 246 300 330V500H190Z" fill="#5a3576" opacity=".55"/>
    <path d="M0 362Q80 322 150 350T300 340V500H0Z" fill="#2c5a57"/>
    <path d="M40 500Q96 372 172 376T276 500Z" fill="url(#${id}Lake)"/>
    <path d="M150 396h42M136 416h70M146 436h56M132 458h84" stroke="#fff0c2" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    ${pines}
    <path d="${seams}" fill="none" stroke="#1b1433" stroke-opacity=".42" stroke-width="1.3"/>
    <path d="${seams}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".8" transform="translate(-.9 -.9)"/>
  </svg>
  <text x="20" y="538" font-family="Fredoka,sans-serif" font-weight="700" font-size="25" fill="#3a2350">Wobblewood Puzzles</text>
  <text x="20" y="563" font-family="Inter,sans-serif" font-weight="600" font-size="14" fill="#7b5b6e">1,000 pieces.</text>
  <text x="20" y="583" font-family="Inter,sans-serif" font-weight="600" font-size="14" fill="#7b5b6e">One long, cozy weekend.</text>
</svg>`;
  }

  // A second made-up company for the right side: an open book glowing on the
  // sea floor, with lanternfish swimming out of it.
  function bookArt(id, h) {
    const tall = h > 300, pic = tall ? 500 : 180;
    const fish = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="-25" cy="-19" r="15" fill="#ffe08a" opacity=".22"/><path d="M-12-9Q-16-24-25-20" fill="none" stroke="${c}" stroke-width="2"/><circle cx="-25" cy="-19" r="4.5" fill="#fff0b8"/><path d="M15 0 31-12Q27 0 31 12Z" fill="${c}"/><ellipse rx="20" ry="13" fill="${c}"/><path d="M-3-12Q5-21 13-9Z" fill="${c}"/><path d="M-18 5Q-4 14 12 8" fill="none" stroke="#06283d" stroke-opacity=".3" stroke-width="2"/><circle cx="-9" cy="-3" r="4" fill="#fff"/><circle cx="-10" cy="-3" r="2" fill="#06283d"/></g>`;
    const shoal = tall
      ? fish(196, 92, 1.5, "#ff9f7a") + fish(98, 172, 1.15, "#7fe3d4") + fish(214, 238, 1.05, "#c9a7ff") + fish(122, 296, .8, "#ffd27a")
      : fish(232, 48, .9, "#ff9f7a") + fish(74, 56, .85, "#7fe3d4") + fish(160, 34, .6, "#c9a7ff");
    const by = tall ? 424 : 142, bs = tall ? 1.25 : .74;
    return `<svg viewBox="0 0 300 ${h}" role="img" aria-label="Sample ad for Lanternfish Books, a made-up company">
  <defs>
    <linearGradient id="${id}Sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c7f97"/><stop offset=".5" stop-color="#0e4a6e"/><stop offset="1" stop-color="#0a2246"/></linearGradient>
    <radialGradient id="${id}Glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="300" height="${h}" fill="#f3fbf6"/>
  <svg width="300" height="${pic}" viewBox="0 0 300 ${pic}">
    <rect width="300" height="${pic}" fill="url(#${id}Sea)"/>
    <path d="M40 0H92L150 ${pic}H20ZM170 0H206L286 ${pic}H200Z" fill="#fff" opacity=".06"/>
    <ellipse cx="150" cy="${by - 34 * bs}" rx="${150 * bs}" ry="${120 * bs}" fill="url(#${id}Glow)" opacity=".7"/>
    <path d="M0 ${pic - 26 * bs}Q70 ${pic - 52 * bs} 150 ${pic - 32 * bs}T300 ${pic - 36 * bs}V${pic}H0Z" fill="#0b1a38"/>
    <g fill="none" stroke-linecap="round" stroke-width="${7 * bs}"><path d="M26 ${pic}q-14 ${-34 * bs} 2 ${-62 * bs}t-4 ${-52 * bs}M46 ${pic}q12 ${-26 * bs} 0 ${-50 * bs}" stroke="#1f8f7f"/><path d="M276 ${pic}q14 ${-34 * bs} -2 ${-60 * bs}t4 ${-46 * bs}M256 ${pic}q-12 ${-22 * bs} 0 ${-42 * bs}" stroke="#d9608a"/></g>
    <g transform="translate(150 ${by}) scale(${bs})">
      <path d="M-86 26Q-44 8 0 30 44 8 86 26V34Q44 18 0 40-44 18-86 34Z" fill="#c2475f"/>
      <path d="M0 28Q-42 2-80 18L-72-24Q-36-38 0-14Z" fill="#fffaf0"/><path d="M0 28Q42 2 80 18L72-24Q36-38 0-14Z" fill="#f4e6cd"/>
      <path d="M-62-14Q-36-22-12-8M-64-4Q-38-12-12 2M-67 6Q-40-2-12 12M62-14Q36-22 12-8M64-4Q38-12 12 2M67 6Q40-2 12 12" fill="none" stroke="#b7a78f" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g fill="none" stroke="#dffaff" stroke-opacity=".55" stroke-width="1.5"><circle cx="150" cy="${pic * .55}" r="5"/><circle cx="164" cy="${pic * .47}" r="3"/><circle cx="36" cy="${pic * .3}" r="4"/><circle cx="268" cy="${pic * .36}" r="5"/></g>
    ${shoal}
  </svg>
  <text x="${tall ? 20 : 16}" y="${tall ? 538 : 208}" font-family="Fredoka,sans-serif" font-weight="700" font-size="${tall ? 26 : 22}" fill="#0b3552">Lanternfish Books</text>
  ${tall
    ? `<text x="20" y="563" font-family="Inter,sans-serif" font-weight="600" font-size="14" fill="#4a7183">Deep-sea stories for</text><text x="20" y="583" font-family="Inter,sans-serif" font-weight="600" font-size="14" fill="#4a7183">reading under the covers.</text>`
    : `<text x="16" y="230" font-family="Inter,sans-serif" font-weight="600" font-size="13" fill="#4a7183">Stories for reading under the covers.</text>`}
</svg>`;
  }

  const SAMPLE = {
    left: { tall: () => puzzleTall("adL"), short: () => puzzleShort("adl") },
    right: { tall: () => bookArt("adR", 600), short: () => bookArt("adr", 250) },
    end: { short: () => puzzleShort("ade") },
  };
  const LABEL = { left: "Ad spot 1 · sample", right: "Ad spot 2 · sample", end: "Ad spot 3 · sample" };

  // Puts one spot's ad into el. Returns false when there's no ad for it.
  function build(el, spot) {
    const ad = ads.sample ? SAMPLE[spot] : ads[spot];
    if (!ad || !ad.short) return false;
    el.innerHTML = `<small>${ads.sample ? LABEL[spot] : "Advertisement"}</small>`;
    const box = document.createElement(ad.link ? "a" : "div");
    box.className = "ad-box";
    if (ad.link) { box.href = ad.link; box.target = "_blank"; box.rel = "sponsored noopener noreferrer"; }
    for (const size of ["tall", "short"]) {
      if (!ad[size]) continue;
      const pic = document.createElement("div");
      pic.className = `ad-${size}`;
      if (ads.sample) pic.innerHTML = ad[size]();
      else {
        const img = new Image(300, size === "tall" ? 600 : 250);
        img.alt = ad.alt || "Advertisement";
        img.referrerPolicy = "no-referrer";
        img.loading = "lazy"; // the size that isn't showing never loads
        img.onerror = () => { el.hidden = true; };
        img.src = ad[size];
        pic.appendChild(img);
      }
      box.appendChild(pic);
    }
    el.classList.toggle("has-tall", !!ad.tall);
    el.appendChild(box);
    el.hidden = false;
    return true;
  }

  let sides = 0;
  for (const spot of ["left", "right"]) {
    const el = document.createElement("aside");
    el.className = `ad-side ad-${spot}`;
    el.dataset.ad = spot;
    if (build(el, spot)) { document.body.appendChild(el); sides++; }
  }
  // On wide windows the sides already hold the ads, so the end screen has none.
  if (sides) document.body.classList.add("has-ad-sides");

  function fill(screen) {
    const slot = screen && screen.querySelector(".ad-slot");
    if (!slot || slot.dataset.ready) return;
    slot.dataset.ready = "1";
    build(slot, "end");
  }

  // Spot 4: a billboard at the south edge of the town square, behind the crate
  // shrine, facing the spot where players arrive in town. The picture is drawn onto a canvas, then hung in the scene.
  function billboard(THREE, scene, C) {
    const ad = ads.sample ? { short: () => bookArt("adb", 250) } : ads.billboard;
    if (!ad || !ad.short) return;
    const cv = document.createElement("canvas"), g = cv.getContext("2d");
    cv.width = 900; cv.height = 750;
    const img = new Image();
    if (!ads.sample) img.crossOrigin = "anonymous";
    img.onload = async () => {
      g.drawImage(img, 0, 0, 900, 750);
      if (ads.sample) { // pictures made from SVG can't use the page's fonts, so the words go on here
        try { await document.fonts.load("700 66px Fredoka"); } catch (_) {}
        g.fillStyle = "#0b3552"; g.font = "700 66px Fredoka, sans-serif"; g.fillText("Lanternfish Books", 48, 624);
        g.fillStyle = "#4a7183"; g.font = "600 38px Inter, sans-serif"; g.fillText("Ad spot 4 · sample", 48, 692);
      }
      const tex = new THREE.CanvasTexture(cv);
      tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
      const x = C.TOWN.x0 + 10, z = C.TOWN.z0 + 18.5, y = C.PLAZA;
      const wood = new THREE.MeshLambertMaterial({ color: "#6d4a2f" });
      const box = (w, h, d, px, py, pz) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wood); m.position.set(px, py, pz); scene.add(m); };
      box(0.35, 4, 0.35, x - 2.6, y + 2, z); box(0.35, 4, 0.35, x + 2.6, y + 2, z);
      box(7.6, 6.4, 0.3, x, y + 6.6, z);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 6), new THREE.MeshBasicMaterial({ map: tex }));
      face.position.set(x, y + 6.6, z - 0.17);
      face.rotation.y = Math.PI;
      scene.add(face);
    };
    img.src = ads.sample
      ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(ad.short().replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="750" ').replace(/<text[\s\S]*?<\/text>/g, ""))
      : ad.short;
  }
  window.Ads = { fill, billboard };
})();
