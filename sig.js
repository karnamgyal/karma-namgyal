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

  function burst(color) {
    for (var i = 0; i < 10; i++) {
      var p = document.createElement("span");
      p.className = "sig-bit";
      var a = (i / 10) * Math.PI * 2, d = 22 + Math.random() * 14;
      p.style.background = color;
      p.style.setProperty("--dx", Math.cos(a) * d + "px");
      p.style.setProperty("--dy", Math.sin(a) * d + "px");
      btn.appendChild(p);
      setTimeout(p.remove.bind(p), 600);
    }
  }

  function show() {
    btn.querySelector(".sig-art").innerHTML = svg(names[idx]);
    btn.title = "Click to shuffle";
  }

  btn.innerHTML = '<span class="sig-art"></span>';
  show();
  btn.addEventListener("click", function () {
    burst(PAL[SPRITES[names[idx]].trail]);
    btn.classList.remove("pop");
    void btn.offsetWidth; // restart the animation
    btn.classList.add("pop");
    setTimeout(function () {
      idx = (idx + 1) % names.length;
      show();
    }, 140);
  });
})();
