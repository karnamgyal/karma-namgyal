// Clickable sprite next to the name: each click pops it into the next one.
(function () {
  var PAL = {
    e: "#fffbe6", E: "#fff3c4", w: "#ffffff",
    r: "#e0603e", o: "#f09a3a", y: "#f6d36b", R: "#7a2e1f", O: "#8a5a1a",
    c: "#5aa7d6", C: "#a9d6ef", D: "#3a7bb0", Q: "#1f4466",
    x: "#3d2c63", X: "#2a1f47", u: "#9b86d6", Z: "#17112a",
    n: "#5fae93", N: "#3f8670", l: "#bfe8d8", K: "#1f4a3d",
    i: "#bfe3ef", I: "#8cc3d6", F: "#3f6f80",
  };
  var SPRITES = {
    ember: { trail: "o", rows: ["..........R.....", ".........RrR....", "........RrrR....", ".......RrrrR....", "...R..RrrrrR....", "..RrR.RrrrrR....", ".RrrRRrrrrrR....", ".RrrrroooorrR...", ".RrrroooooorR...", "..RroooyyoooR...", "..RrooeyyyeorR..", "..RrooEyyyEorR..", "..RrooyyyyoorR..", "...RroyyyyorR...", "....RroyyorR....", ".....RRrrRR.....", ".......RR......."] },
    tide: { trail: "C", rows: [".....Q..........", "....QcQ.........", "....QccQ........", "....QcccQ.......", "....QccccQ......", "....QcccccQ.....", "....QccccccQ....", "...QccccccccQ...", "...QcccccccccQ..", "...QcCcccccccQ..", "..QccCcecceccDQ.", "..QccCcEccEDDDQ.", "...QccccccDDDQ..", "...QccccDDDDDQ..", "....QcDDDDDDQ...", ".....QQDDDQQ....", ".......QQQ......"] },
    void: { trail: "u", rows: ["..................", "..................", "..................", "......ZZZZZ.......", ".ZZ..ZxxxxxZ......", "ZuuZZuuxxxxxZ.....", "ZuZZxxxxuxxxxZ....", ".ZuZxxxxxxuxxZ....", "..ZuxxxexxexuZ....", "...ZxxxExxExXuZ...", "...ZxxxxxxXXXZuZ..", "...ZxxxxXXXXXZZuZ.", "....ZxXXXXXXZZuuZ.", ".....ZXXXXXZ..ZZ..", "......ZZZZZ.......", "..................", "..................", ".................."] },
    shard: { trail: "l", rows: ["........K.........", ".......KnK........", "......KnnNK.......", ".....KnnnNNK......", ".....KlnnNNK...K..", ".K...KlnnNNK..KNK.", "KnK..KlnnNNK.KNNK.", "KnnK.KlnnNNKKnNNK.", "KnnNKKlnnNNKKnNNK.", "KnnNKKlenNeKKnNNK.", "KnnNKKnEnNEKKnNNK.", "KnnNKKnnnNNKKnNNK.", "KnnNKKnnnNNKKnNNK.", "KnnNKKnnnNNKKnNNK.", "KnnNKKnnnNNKKnNNK.", ".KnNKKnnnNNKKnNNK.", "..KK..KKKKK..KKK.."] },
    storm: { trail: "y", rows: ["........O........", ".......OoO.......", ".......OoO.......", "......OOoOO......", ".....OoyyyoO.....", "....OyyyyyyyO....", "...OoywwwyyyoO...", ".OOOyywwwyyyyOOO.", "OoooyyweyyeyyoooO", ".OOOyyyEyyEyyOOO.", "...OoyyyyyyyoO...", "....OyyyyyyyO....", ".....OoyyyoO.....", "......OOoOO......", ".......OoO.......", ".......OoO.......", "........O........"] },
    frost: { trail: "w", rows: [".......FiF.......", ".......FiF.......", ".......FiF.......", ".FF....FiF....FF.", "FiiFF.FiiiF.FFiIF", ".FiiiFiwiiiFiiIF.", "..FFiiwwwiiiiFF..", "...FiiiwiiiiIF...", "...FiiieiieIIF...", "...FiiiEiiEIIF...", "..FFiiiiiIIIIFF..", ".FiiiFiiIIIFIIIF.", "FiiFF.FIIIF.FFIIF", ".FF....FIF....FF.", ".......FIF.......", ".......FIF.......", ".......FIF......."] }
  };
  var names = Object.keys(SPRITES);
  var btn = document.getElementById("sig");
  if (!btn) return;
  var idx = Math.floor(Math.random() * names.length);

  function svg(name) {
    var rows = SPRITES[name].rows, r = "";
    rows.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        var c = PAL[row[x]];
        if (c) r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + c + '"/>';
      }
    });
    return '<svg viewBox="0 0 ' + rows[0].length + " " + rows.length +
      '" shape-rendering="crispEdges" aria-hidden="true">' + r + "</svg>";
  }

  // each sprite arrives with its own effect
  var FX = {
    ember: { n: 9, color: ["#f09a3a", "#f6d36b"], spread: Math.PI * 0.8, dir: -Math.PI / 2, dist: [18, 34], cls: "bit-rise" },
    tide:  { n: 10, color: ["#5aa7d6", "#a9d6ef"], spread: Math.PI * 1.2, dir: -Math.PI / 2, dist: [14, 24], cls: "bit-fall" },
    void:  { n: 12, color: ["#9b86d6", "#3d2c63"], spread: Math.PI * 2, dir: 0, dist: [26, 36], cls: "bit-in" },
    shard: { n: 6, color: ["#5fae93", "#bfe8d8"], spread: Math.PI * 2, dir: 0, dist: [20, 30], cls: "bit-shard" },
    storm: { n: 8, color: ["#f6d36b", "#ffffff"], spread: Math.PI * 2, dir: 0, dist: [24, 40], cls: "bit-zap" },
    frost: { n: 6, color: ["#bfe3ef", "#ffffff"], spread: Math.PI * 2, dir: -Math.PI / 2, dist: [26, 30], cls: "bit-frost" },
  };

  function burst(name) {
    var fx = FX[name];
    for (var i = 0; i < fx.n; i++) {
      var p = document.createElement("span");
      p.className = "sig-bit " + fx.cls;
      var a = fx.dir - fx.spread / 2 + (fx.n > 1 ? (i / (fx.n - (fx.spread >= Math.PI * 2 ? 0 : 1))) : 0.5) * fx.spread;
      var d = fx.dist[0] + Math.random() * (fx.dist[1] - fx.dist[0]);
      p.style.background = fx.color[i % fx.color.length];
      p.style.setProperty("--dx", Math.cos(a) * d + "px");
      p.style.setProperty("--dy", Math.sin(a) * d + "px");
      p.style.setProperty("--rot", (a * 180 / Math.PI) + "deg");
      btn.appendChild(p);
      setTimeout(p.remove.bind(p), 800);
    }
  }

  function show() {
    btn.querySelector(".sig-art").innerHTML = svg(names[idx]);
    btn.title = "Click to shuffle";
  }

  btn.innerHTML = '<span class="sig-art"></span>';
  show();
  btn.addEventListener("click", function () {
    btn.classList.remove("out");
    void btn.offsetWidth;
    btn.classList.add("out");
    setTimeout(function () {
      idx = (idx + 1) % names.length;
      var name = names[idx];
      show();
      btn.className = "sig-btn in-" + name;
      burst(name);
    }, 150);
  });
})();
