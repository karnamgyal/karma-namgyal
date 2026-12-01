// Moonwalking dancers in outfits from different eras, drifting behind the page.
(function () {
  // ------------------------------------------------------------------
  // Add your own sprite images:
  //   1. Put PNGs with transparent backgrounds in assets/sprites/
  //   2. List them below, e.g. ["./assets/sprites/slurp.png", ...]
  // Each listed image joins the built-in sprites below.
  var CUSTOM_IMAGES = [];
  var CUSTOM_HEIGHT = 56; // display height in px on desktop (phones: 2/3)
  // ------------------------------------------------------------------

  // Pixel art: one palette letter per pixel, "." is transparent.
  var PAL_THRILLER = {"H":  "#1a1310",  "I":  "#3a2a22",  "s":  "#b07a5b",  "S":  "#8c5e44",  "k":  "#141418",  "e":  "#1a1310",  "W":  "#f4efe8",  "m":  "#6a3a2e",  "t":  "#f4f4f0",  "b":  "#e9e9e9",  "h":  "#1e1e22",  "i":  "#3a3a42",  "g":  "#ffffff",  "q":  "#141418",  "j":  "#b8322e",  "K":  "#8e2522",  "J":  "#1e1e22",  "n":  "#d9d6ce",  "w":  "#f1f1f1",  "p":  "#9e2b27",  "L":  "#7d2220",  "o":  "#f1f1f1",  "f":  "#1a1a1a",  "F":  "#4a4a50"};
  var PAL_BILLIEJEAN = {"H":  "#1a1310",  "I":  "#3a2a22",  "s":  "#b07a5b",  "S":  "#8c5e44",  "k":  "#141418",  "e":  "#1a1310",  "W":  "#f4efe8",  "m":  "#6a3a2e",  "t":  "#f4f4f0",  "b":  "#e9e9e9",  "h":  "#1e1e22",  "i":  "#3a3a42",  "g":  "#ffffff",  "q":  "#141418",  "j":  "#26262c",  "K":  "#18181c",  "J":  "#d9dce4",  "n":  "#3a3a42",  "w":  "#e9a6b8",  "p":  "#1e1e22",  "L":  "#141418",  "o":  "#f4f4f4",  "f":  "#0f0f12",  "F":  "#3a3a42"};
  var PAL_SMOOTHCRIMINAL = {"H":  "#1a1310",  "I":  "#3a2a22",  "s":  "#b07a5b",  "S":  "#8c5e44",  "k":  "#141418",  "e":  "#1a1310",  "W":  "#f4efe8",  "m":  "#6a3a2e",  "t":  "#f4f4f0",  "b":  "#1e1e22",  "h":  "#efede7",  "i":  "#ffffff",  "g":  "#ffffff",  "q":  "#141418",  "j":  "#e8e6df",  "K":  "#cfcbc1",  "J":  "#3a6fb0",  "n":  "#c9c4b8",  "w":  "#4f7fc0",  "p":  "#e3e0d8",  "L":  "#c9c5bb",  "o":  "#f4f2ec",  "f":  "#f4f2ec",  "F":  "#ffffff"};
  var PAL_BAD = {"H":  "#1a1310",  "I":  "#3a2a22",  "s":  "#b07a5b",  "S":  "#8c5e44",  "k":  "#141418",  "e":  "#1a1310",  "W":  "#f4efe8",  "m":  "#6a3a2e",  "t":  "#f4f4f0",  "b":  "#e9e9e9",  "h":  "#1e1e22",  "i":  "#3a3a42",  "g":  "#ffffff",  "q":  "#141418",  "j":  "#1c1c20",  "K":  "#121215",  "J":  "#c7cbd2",  "n":  "#2a2a30",  "w":  "#1c1c20",  "p":  "#1c1c20",  "L":  "#121215",  "o":  "#f4f4f4",  "f":  "#0f0f12",  "F":  "#3a3a42"};
  var PAL_DANGEROUS = {"H":  "#1a1310",  "I":  "#3a2a22",  "s":  "#b07a5b",  "S":  "#8c5e44",  "k":  "#141418",  "e":  "#1a1310",  "W":  "#f4efe8",  "m":  "#6a3a2e",  "t":  "#f4f4f0",  "b":  "#e9e9e9",  "h":  "#1e1e22",  "i":  "#3a3a42",  "g":  "#ffffff",  "q":  "#141418",  "j":  "#22252e",  "K":  "#181a21",  "J":  "#d4b04a",  "n":  "#2f3340",  "w":  "#f1f1f1",  "p":  "#1e1e22",  "L":  "#141418",  "o":  "#f4f4f4",  "f":  "#0f0f12",  "F":  "#3a3a42"};

  var SPRITES = {
    thriller: {
      kind: "dancer",
      pal: PAL_THRILLER,
      fps: 3,
      poses: [
        [
          "......................",
          "........kkkkkk........",
          ".......kHHIHHHk.......",
          "......kHHHHIHHk.......",
          "......kHHHHHHHk.......",
          "......kHHHHHHHk.......",
          "......kHHSssssk.......",
          "......kHHSssSsk.......",
          "......kHHSsseWsk......",
          "......kHHSsssssk......",
          "......kHHSssssSk......",
          "......kHHSsssmk.......",
          ".......kSSssssk.......",
          "........kssssk........",
          ".........kSSk.........",
          ".......kkkSSkkk.......",
          "......kKKKnwnjjk......",
          "......kKKKnwjjjjk.....",
          "......kKJKnwjjjjk.....",
          "......kKKJnwjjjjk.....",
          "......kKKKJwjjjjk.....",
          "......kKKKnwjjJjk.....",
          "......kKKKnwjjjjk.....",
          "......kKKKwwjjjjk.....",
          "......kKJKjjjjJjk.....",
          "......kKKJjjjjjjk.....",
          "......kKKKjjjjjk......",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kqqqqqqqqjk.....",
          "......kLpppppppsk.....",
          "......kLpppppppsk.....",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppooookk.....",
          ".....kkooookfFfffk....",
          "....kfFFfffkkkkkk.....",
          ".....kkkkkk...........",
          "......................",
          "......................",
        ],
        [
          "......................",
          "........kkkkkk........",
          ".......kHHIHHHk.......",
          "......kHHHHIHHk.......",
          "......kHHHHHHHk.......",
          "......kHHHHHHHk.......",
          "......kHHSssssk.......",
          "......kHHSssSsk.......",
          "......kHHSsseWsk......",
          "......kHHSsssssk......",
          "......kHHSssssSk......",
          "......kHHSsssmk.......",
          ".......kSSssssk.......",
          "........kssssk........",
          ".........kSSk.........",
          ".......kkkSSkkk.......",
          "......kKKKnwnjjk......",
          "......kKKKnwjjjjk.....",
          "......kKJKnwjjjjk.....",
          "......kKKJnwjjjjk.....",
          "......kKKKJwjjjjk.....",
          "......kKKKnwjjJjk.....",
          "......kKKKnwjjjjk.....",
          "......kKKKwwjjjjk.....",
          "......kKJKjjjjJjk.....",
          "......kKKJjjjjjjk.....",
          "......kKKKjjjjjk......",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kqqqqqqqqjk.....",
          "......kLpppppppsk.....",
          "......kLpppppppsk.....",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kooooppppk......",
          ".....kffffkooookkk....",
          "......kkkkkffffFFfk...",
          "...........kkkkkkk....",
          "......................",
          "......................",
        ],
      ],
    },
    billiejean: {
      kind: "dancer",
      pal: PAL_BILLIEJEAN,
      fps: 3,
      poses: [
        [
          "........kkkkkk........",
          ".......khiiiihk.......",
          ".......khhhhhhk.......",
          ".......khhhhhhk.......",
          ".....kkkbbbbbbkkk.....",
          "....khiHHssssshhhk....",
          ".....kkHHSsssskkk.....",
          "......kHHSssSsk.......",
          "......kHHSsseWsk......",
          "......kHHSsssssk......",
          "......kHHSssssSk......",
          "......kHHSsssmk.......",
          ".......kSSssssk.......",
          "........kssssk........",
          ".........kSSk.........",
          ".......kkkSSkkk.......",
          "......kKKKnwnjjk......",
          "......kKKKnwjjjjk.....",
          "......kKJKnwjjjjk.....",
          "......kKKKnwjJjjk.....",
          "......kKKKnwjjjjk.....",
          "......kKKKnwjjjjk.....",
          "......kKKKnwjjjjk.....",
          "......kKJKwwjjJjk.....",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjJk.....",
          "......kKKJjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kqqqqqqqqjk.....",
          "......kLpppppppgk.....",
          "......kLpppppppgk.....",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppooookk.....",
          ".....kkooookfFfffk....",
          "....kfFFfffkkkkkk.....",
          ".....kkkkkk...........",
          "......................",
          "......................",
        ],
        [
          "........kkkkkk........",
          ".......khiiiihk.......",
          ".......khhhhhhk.......",
          ".......khhhhhhk.......",
          ".....kkkbbbbbbkkk.....",
          "....khiHHssssshhhk....",
          ".....kkHHSsssskkk.....",
          "......kHHSssSsk.......",
          "......kHHSsseWsk......",
          "......kHHSsssssk......",
          "......kHHSssssSk......",
          "......kHHSsssmk.......",
          ".......kSSssssk.......",
          "........kssssk........",
          ".........kSSk.........",
          ".......kkkSSkkk.......",
          "......kKKKnwnjjk......",
          "......kKKKnwjjjjk.....",
          "......kKJKnwjjjjk.....",
          "......kKKKnwjJjjk.....",
          "......kKKKnwjjjjk.....",
          "......kKKKnwjjjjk.....",
          "......kKKKnwjjjjk.....",
          "......kKJKwwjjJjk.....",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjJk.....",
          "......kKKJjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kqqqqqqqqjk.....",
          "......kLpppppppgk.....",
          "......kLpppppppgk.....",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kooooppppk......",
          ".....kffffkooookkk....",
          "......kkkkkffffFFfk...",
          "...........kkkkkkk....",
          "......................",
          "......................",
        ],
      ],
    },
    smoothcriminal: {
      kind: "dancer",
      pal: PAL_SMOOTHCRIMINAL,
      fps: 3,
      poses: [
        [
          "........kkkkkk........",
          ".......khiiiihk.......",
          ".......khhhhhhk.......",
          ".......khhhhhhk.......",
          ".....kkkbbbbbbkkk.....",
          "....khiHHssssshhhk....",
          ".....kHHHSsssskkk.....",
          ".....kHHHSssSsk.......",
          ".....kHHHSsseWsk......",
          ".....kHIHSsssssk......",
          ".....kHHHSssssSk......",
          ".....kHHHSsssmk.......",
          ".....kHHHSssssk.......",
          ".....kHIHssssk........",
          ".....kHHHkSSk.........",
          ".....kHHHkSSkkk.......",
          ".....kHKKKnwnjjk......",
          ".....kHKKKntjjjjk.....",
          "......kKKKntjjjjk.....",
          "......kKKKntjjjjk.....",
          "......kKKKntjjjjk.....",
          "......kKKKntjjjjk.....",
          "......kKKKntJJJJk.....",
          "......kKKKwtJJJJk.....",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjk......",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kqqqqqqqqjk.....",
          "......kLpppppppsk.....",
          "......kLpppppppsk.....",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppooookk.....",
          ".....kkooookfFfffk....",
          "....kfFFfffkkkkkk.....",
          ".....kkkkkk...........",
          "......................",
          "......................",
        ],
        [
          "........kkkkkk........",
          ".......khiiiihk.......",
          ".......khhhhhhk.......",
          ".......khhhhhhk.......",
          ".....kkkbbbbbbkkk.....",
          "....khiHHssssshhhk....",
          ".....kHHHSsssskkk.....",
          ".....kHHHSssSsk.......",
          ".....kHHHSsseWsk......",
          ".....kHIHSsssssk......",
          ".....kHHHSssssSk......",
          ".....kHHHSsssmk.......",
          ".....kHHHSssssk.......",
          ".....kHIHssssk........",
          ".....kHHHkSSk.........",
          ".....kHHHkSSkkk.......",
          ".....kHKKKnwnjjk......",
          ".....kHKKKntjjjjk.....",
          "......kKKKntjjjjk.....",
          "......kKKKntjjjjk.....",
          "......kKKKntjjjjk.....",
          "......kKKKntjjjjk.....",
          "......kKKKntJJJJk.....",
          "......kKKKwtJJJJk.....",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjk......",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kqqqqqqqqjk.....",
          "......kLpppppppsk.....",
          "......kLpppppppsk.....",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kooooppppk......",
          ".....kffffkooookkk....",
          "......kkkkkffffFFfk...",
          "...........kkkkkkk....",
          "......................",
          "......................",
        ],
      ],
    },
    bad: {
      kind: "dancer",
      pal: PAL_BAD,
      fps: 3,
      poses: [
        [
          "......................",
          "........kkkkkk........",
          ".......kHHIHHHk.......",
          "......kHHHHIHHk.......",
          "......kHHHHHHHk.......",
          "......kHHHHHHHk.......",
          ".....kHHHSssssk.......",
          ".....kHHHSssSsk.......",
          ".....kHHHSsseWsk......",
          ".....kHIHSsssssk......",
          ".....kHHHSssssSk......",
          ".....kHHHSsssmk.......",
          ".....kHHHSssssk.......",
          ".....kHIHssssk........",
          ".....kHHHkSSk.........",
          ".....kHHHkSSkkk.......",
          ".....kHKKKnwnjjk......",
          ".....kHKKKnwjjjjk.....",
          "......kKJKnwjjjjk.....",
          "......kKKKnwjjJjk.....",
          "......kKKKnwjjjjk.....",
          "......kKJKnwjjjjk.....",
          "......kKKKnwjjJjk.....",
          "......kKKKwwjjjjk.....",
          "......kKJKjjjjjjk.....",
          "......kKKKjjjjjJk.....",
          "......kKKKjjjjjk......",
          "......kKJKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kqqqqqqqqjk.....",
          "......kLpppppppsk.....",
          "......kLpppppppsk.....",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppooookk.....",
          ".....kkooookfFfffk....",
          "....kfFFfffkkkkkk.....",
          ".....kkkkkk...........",
          "......................",
          "......................",
        ],
        [
          "......................",
          "........kkkkkk........",
          ".......kHHIHHHk.......",
          "......kHHHHIHHk.......",
          "......kHHHHHHHk.......",
          "......kHHHHHHHk.......",
          ".....kHHHSssssk.......",
          ".....kHHHSssSsk.......",
          ".....kHHHSsseWsk......",
          ".....kHIHSsssssk......",
          ".....kHHHSssssSk......",
          ".....kHHHSsssmk.......",
          ".....kHHHSssssk.......",
          ".....kHIHssssk........",
          ".....kHHHkSSk.........",
          ".....kHHHkSSkkk.......",
          ".....kHKKKnwnjjk......",
          ".....kHKKKnwjjjjk.....",
          "......kKJKnwjjjjk.....",
          "......kKKKnwjjJjk.....",
          "......kKKKnwjjjjk.....",
          "......kKJKnwjjjjk.....",
          "......kKKKnwjjJjk.....",
          "......kKKKwwjjjjk.....",
          "......kKJKjjjjjjk.....",
          "......kKKKjjjjjJk.....",
          "......kKKKjjjjjk......",
          "......kKJKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kqqqqqqqqjk.....",
          "......kLpppppppsk.....",
          "......kLpppppppsk.....",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kooooppppk......",
          ".....kffffkooookkk....",
          "......kkkkkffffFFfk...",
          "...........kkkkkkk....",
          "......................",
          "......................",
        ],
      ],
    },
    dangerous: {
      kind: "dancer",
      pal: PAL_DANGEROUS,
      fps: 3,
      poses: [
        [
          "......................",
          "........kkkkkk........",
          ".......kHHIHHHk.......",
          "......kHHHHIHHk.......",
          "......kHHHHHHHk.......",
          "......kHHHHHHHk.......",
          ".....kHHHSssssk.......",
          ".....kHHHSssSsk.......",
          ".....kHHHSsseWsk......",
          ".....kHIHSsssssk......",
          ".....kHHHSssssSk......",
          ".....kHHHSsssmk.......",
          ".....kHHHSssssk.......",
          ".....kHIHssssk........",
          ".....kHHHkSSk.........",
          ".....kHHHkSSkkk.......",
          ".....kHJJKnwnJJk......",
          ".....kHKKKnwJJJJk.....",
          "......kKKKnwjjjjk.....",
          "......kKKJnwjjjjk.....",
          "......kKKKnwjjjjk.....",
          "......kKKJnwjjjjk.....",
          "......kKKKnwjjjjk.....",
          "......kKKJwwjjjjk.....",
          "......kKKKjjJJJJk.....",
          "......kKKJjjjjjjk.....",
          "......kKKKjjjjjk......",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kqqqqqqqqjk.....",
          "......kLpppppppgk.....",
          "......kLpppppppgk.....",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppooookk.....",
          ".....kkooookfFfffk....",
          "....kfFFfffkkkkkk.....",
          ".....kkkkkk...........",
          "......................",
          "......................",
        ],
        [
          "......................",
          "........kkkkkk........",
          ".......kHHIHHHk.......",
          "......kHHHHIHHk.......",
          "......kHHHHHHHk.......",
          "......kHHHHHHHk.......",
          ".....kHHHSssssk.......",
          ".....kHHHSssSsk.......",
          ".....kHHHSsseWsk......",
          ".....kHIHSsssssk......",
          ".....kHHHSssssSk......",
          ".....kHHHSsssmk.......",
          ".....kHHHSssssk.......",
          ".....kHIHssssk........",
          ".....kHHHkSSk.........",
          ".....kHHHkSSkkk.......",
          ".....kHJJKnwnJJk......",
          ".....kHKKKnwJJJJk.....",
          "......kKKKnwjjjjk.....",
          "......kKKJnwjjjjk.....",
          "......kKKKnwjjjjk.....",
          "......kKKJnwjjjjk.....",
          "......kKKKnwjjjjk.....",
          "......kKKJwwjjjjk.....",
          "......kKKKjjJJJJk.....",
          "......kKKJjjjjjjk.....",
          "......kKKKjjjjjk......",
          "......kKKKjjjjjjk.....",
          "......kKKKjjjjjjk.....",
          "......kqqqqqqqqjk.....",
          "......kLpppppppgk.....",
          "......kLpppppppgk.....",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kLpppppppk......",
          "......kooooppppk......",
          ".....kffffkooookkk....",
          "......kkkkkffffFFfk...",
          "...........kkkkkkk....",
          "......................",
          "......................",
        ],
      ],
    },
  };
  var CAST = ["thriller", "billiejean", "smoothcriminal", "bad", "dangerous"];

  var root = document.documentElement;
  var reduceMotion =
    window.matchMedia &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  var canvas = document.createElement("canvas");
  canvas.id = "bg-sprites";
  canvas.setAttribute("aria-hidden", "true");
  document.body.insertBefore(canvas, document.body.firstChild);
  var ctx = canvas.getContext("2d");

  var W = 0, H = 0, dpr = 1, px = 0;
  var colL = 0, colR = 0, narrow = false;
  var kinds = {};       // built-in sprite name -> baked frames and sizes
  var customKinds = []; // one per loaded custom image
  var sprites = [];
  var particles = [];
  var mouse = { x: -9999, y: -9999 };

  function rand(a, b) {
    return a + Math.random() * (b - a);
  }

  function bake(rows, size, pal) {
    var c = document.createElement("canvas");
    c.width = rows[0].length * size;
    c.height = rows.length * size;
    var g = c.getContext("2d");
    rows.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        var col = pal[row[x]];
        if (!col) continue;
        g.fillStyle = col;
        g.fillRect(x * size, y * size, size, size);
      }
    });
    return c;
  }

  function bakeGlow(hex, radius) {
    var c = document.createElement("canvas");
    c.width = c.height = Math.ceil(radius * 2 * dpr);
    var g = c.getContext("2d");
    var r = c.width / 2;
    var grad = g.createRadialGradient(r, r, 0, r, r, r);
    grad.addColorStop(0, hex + "55");
    grad.addColorStop(1, hex + "00");
    g.fillStyle = grad;
    g.fillRect(0, 0, c.width, c.height);
    return c;
  }

  function swap(rows, map) {
    return rows.map(function (r) {
      var out = "";
      for (var i = 0; i < r.length; i++) out += map[r[i]] || r[i];
      return out;
    });
  }

  function buildKinds() {
    kinds = {};
    for (var name in SPRITES) {
      var sp = SPRITES[name], pal = sp.pal;
      var frames = sp.poses.map(function (rows) {
        var f = [bake(rows, px * dpr, pal)];
        if (sp.blink) f.push(bake(swap(rows, sp.blink), px * dpr, pal));
        return f;
      });
      var w = frames[0][0].width / dpr, h = frames[0][0].height / dpr;
      var trail = sp.trail ? pal[sp.trail] : null;
      kinds[name] = {
        name: name,
        kind: sp.kind,
        frames: frames,
        fps: sp.fps || 0,
        w: w,
        h: h,
        trail: trail,
        glow: sp.kind === "wisp" ? bakeGlow(trail, Math.max(w, h) * 0.9) : null,
      };
    }
  }

  function loadCustom(done) {
    if (!CUSTOM_IMAGES.length) return;
    var left = CUSTOM_IMAGES.length;
    customKinds = [];
    CUSTOM_IMAGES.forEach(function (src, i) {
      var img = new Image();
      img.onload = function () {
        var h = narrow ? CUSTOM_HEIGHT * 0.66 : CUSTOM_HEIGHT;
        customKinds.push({
          name: "custom" + i, kind: "wisp", smooth: true, frames: [[img]], fps: 0,
          h: h, w: (img.naturalWidth / img.naturalHeight) * h,
        });
        if (--left === 0) done();
      };
      img.onerror = function () {
        if (--left === 0) done();
      };
      img.src = src;
    });
  }

  function measure() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    var r = document.body.getBoundingClientRect();
    colL = r.left;
    colR = r.right;
    narrow = W < 760;
    px = 2;
  }

  function makeSprite(k, x, y) {
    var s = {
      k: k,
      x: x,
      y: y,
      heading: rand(0, Math.PI * 2),
      speed: rand(10, 18),
      turn: rand(0.5, 1.1),
      phase: rand(0, Math.PI * 2),
      t: rand(0, 10),
      face: 1,
      nextBlink: rand(1, 5), blinkT: 0,
      nextDash: rand(3, 9), dashT: -1,
      emit: 0,
      pushX: 0, pushY: 0,
    };
    if (k.kind === "disc") s.speed = rand(70, 90);
    if (k.kind === "dog") s.speed = rand(52, 60);
    if (k.kind === "dancer" || k.kind === "walker") {
      s.dir = Math.random() < 0.5 ? -1 : 1;
      s.speed = k.kind === "dancer" ? rand(20, 26) : rand(24, 30);
      s.nextTurn = rand(10, 20);
      s.nextSpin = rand(5, 10); s.spinT = -1;
      s.nextJump = rand(3, 7); s.jumpT = -1;
    }
    return s;
  }

  // evenly spread starting spots: one per cell of a jittered grid
  function spots(n) {
    var cols = Math.max(2, Math.round(Math.sqrt((n * W) / H)));
    var rows = Math.ceil(n / cols);
    var cells = [];
    for (var r = 0; r < rows; r++)
      for (var c = 0; c < cols; c++) cells.push([c, r]);
    cells.sort(function () { return Math.random() - 0.5; });
    return cells.slice(0, n).map(function (cell) {
      return [
        ((cell[0] + rand(0.2, 0.8)) / cols) * W,
        ((cell[1] + rand(0.2, 0.8)) / rows) * H,
      ];
    });
  }

  function populate() {
    var list = CAST.map(function (n) { return kinds[n]; }).concat(customKinds);
    var pos = spots(list.length);
    sprites = list.map(function (k, i) { return makeSprite(k, pos[i][0], pos[i][1]); });
    particles = [];
  }

  // faint behind the text column, clearer out in the margins
  function alphaAt(x) {
    var dark = root.classList.contains("dark");
    if (narrow) return dark ? 0.18 : 0.2;
    var inner = dark ? 0.12 : 0.13;
    var outer = 0.85;
    var d = Math.max(colL - x, x - colR); // >0 outside the column
    var k = Math.min(1, Math.max(0, (d + 10) / 70));
    return inner + (outer - inner) * k;
  }

  function find(kind) {
    for (var i = 0; i < sprites.length; i++) if (sprites[i].k.kind === kind) return sprites[i];
    return null;
  }

  function steer(s, target, rate, dt) {
    var want = Math.atan2(target.y - s.y, target.x - s.x);
    var d = ((want - s.heading + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    s.heading += Math.max(-rate * dt, Math.min(rate * dt, d));
  }

  function step(dt) {
    var disc = find("disc");
    for (var i = 0; i < sprites.length; i++) {
      var s = sprites[i], k = s.k;
      s.t += dt;
      s.lift = 0;
      var vx, vy, boost = 1;

      if (k.kind === "dancer" || k.kind === "walker") {
        s.nextTurn -= dt;
        if (s.nextTurn <= 0) { s.dir *= -1; s.nextTurn = rand(10, 20); }
        vx = s.dir * s.speed;
        vy = Math.sin(s.t * 0.4 + s.phase) * 6;
        if (k.kind === "dancer") {
          // moonwalk: slide one way while facing the other, spin now and then
          s.face = -s.dir;
          s.nextSpin -= dt;
          if (s.nextSpin <= 0 && s.spinT < 0) { s.spinT = 0; s.nextSpin = rand(7, 13); }
          if (s.spinT >= 0) {
            s.spinT += dt;
            vx = 0;
            s.face = Math.floor(s.spinT / 0.09) % 2 ? 1 : -1;
            if (s.spinT > 0.72) s.spinT = -1;
          }
        } else {
          // the avatar walks where it faces and jumps every few seconds
          s.face = s.dir;
          s.nextJump -= dt;
          if (s.nextJump <= 0 && s.jumpT < 0) { s.jumpT = 0; s.nextJump = rand(3, 7); }
          if (s.jumpT >= 0) {
            s.jumpT += dt;
            var jp = s.jumpT / 0.5;
            s.lift = Math.sin(Math.min(1, jp) * Math.PI) * 22;
            if (jp >= 1) s.jumpT = -1;
          }
        }
      } else if (k.kind === "dog" && disc) {
        steer(s, disc, 2.6, dt); // chase the frisbee
        vx = Math.cos(s.heading) * s.speed;
        vy = Math.sin(s.heading) * s.speed;
      } else if (k.kind === "disc") {
        s.heading += Math.sin(s.t * 0.45 + s.phase) * 0.7 * dt; // long arcs
        vx = Math.cos(s.heading) * s.speed;
        vy = Math.sin(s.heading) * s.speed * 0.7;
      } else {
        // wisp (and custom images): wander, with the odd quick dash
        s.heading += Math.sin(s.t * s.turn + s.phase) * 0.9 * dt + rand(-0.6, 0.6) * dt;
        s.nextDash -= dt;
        if (s.nextDash <= 0 && s.dashT < 0) { s.dashT = 0; s.nextDash = rand(5, 12); }
        if (s.dashT >= 0) {
          s.dashT += dt;
          var p = s.dashT / 0.6;
          boost = 1 + 5 * Math.sin(Math.min(1, p) * Math.PI);
          if (p >= 1) s.dashT = -1;
        }
        vx = Math.cos(s.heading) * s.speed * boost;
        vy = Math.sin(s.heading) * s.speed * 0.6 * boost;
      }

      // keep some space from the others (the dog is allowed to catch up)
      for (var j = 0; j < sprites.length; j++) {
        if (j === i) continue;
        var o = sprites[j];
        if ((k.kind === "dog" && o.k.kind === "disc") || (k.kind === "disc" && o.k.kind === "dog")) continue;
        var ox = s.x - o.x, oy = s.y - o.y, od = Math.sqrt(ox * ox + oy * oy);
        if (od < 180 && od > 0.01) {
          var rf = ((180 - od) / 180) * 40 * dt;
          s.pushX += (ox / od) * rf;
          s.pushY += (oy / od) * rf;
        }
      }

      // shy: drift away from the cursor
      var dx = s.x - mouse.x, dy = s.y - mouse.y, dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120 && dist > 0.01) {
        var f = ((120 - dist) / 120) * 160 * dt;
        s.pushX += (dx / dist) * f;
        s.pushY += (dy / dist) * f;
      }
      s.pushX *= Math.pow(0.15, dt);
      s.pushY *= Math.pow(0.15, dt);

      var mvx = vx + s.pushX * 3, mvy = vy + s.pushY * 3;
      s.x += mvx * dt;
      s.y += mvy * dt;
      if (k.kind !== "dancer" && k.kind !== "walker") {
        if (mvx > 4) s.face = 1;
        else if (mvx < -4) s.face = -1;
      }

      var m = 80;
      if (s.x < -m) s.x = W + m;
      if (s.x > W + m) s.x = -m;
      if (s.y < -m) s.y = H + m;
      if (s.y > H + m) s.y = -m;

      s.nextBlink -= dt;
      if (s.nextBlink <= 0) { s.blinkT = 0.12; s.nextBlink = rand(2.5, 6); }
      if (s.blinkT > 0) s.blinkT -= dt;

      // trail (the wisp and the frisbee)
      if (k.trail) {
        s.emit -= dt;
        if (s.emit <= 0 && particles.length < 200) {
          s.emit = k.kind === "disc" ? 0.03 : boost > 1.5 ? 0.025 : 0.09;
          particles.push({
            x: s.x + rand(-k.w * 0.2, k.w * 0.2),
            y: s.y - k.h * 0.45 + rand(-k.h * 0.2, k.h * 0.2),
            vx: -mvx * 0.15 + rand(-6, 6),
            vy: k.kind === "disc" ? rand(-3, 3) : rand(-10, -2),
            life: 0,
            max: k.kind === "disc" ? rand(0.4, 0.7) : rand(0.7, 1.3),
            size: px * (Math.random() < 0.3 ? 2 : 1),
            color: k.trail,
          });
        }
      }
    }

    for (var q = particles.length - 1; q >= 0; q--) {
      var pt = particles[q];
      pt.life += dt;
      if (pt.life >= pt.max) { particles.splice(q, 1); continue; }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
    }
  }

  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (var j = 0; j < particles.length; j++) {
      var pt = particles[j], fade = 1 - pt.life / pt.max;
      ctx.globalAlpha = alphaAt(pt.x) * fade * 0.8;
      ctx.fillStyle = pt.color;
      var sz = pt.size * (0.5 + fade * 0.5);
      ctx.fillRect(Math.round((pt.x - sz / 2) * dpr), Math.round((pt.y - sz / 2) * dpr), Math.ceil(sz * dpr), Math.ceil(sz * dpr));
    }

    for (var i = 0; i < sprites.length; i++) {
      var s = sprites[i], k = s.k;
      var pose = k.fps ? Math.floor(s.t * k.fps) % k.frames.length : 0;
      if (k.kind === "walker" && s.jumpT >= 0) pose = 0; // legs together mid-air
      var set = k.frames[pose];
      var img = set[s.blinkT > 0 && set[1] ? 1 : 0];
      var bob = k.kind === "wisp" ? Math.sin(s.t * 2.2 + s.phase) * 3
              : k.kind === "dog" ? -Math.abs(Math.sin(s.t * 8)) * 1.5 : 0;
      var a = alphaAt(s.x);
      var cy = s.y + bob - (s.lift || 0);
      if (k.glow) {
        var gs = k.glow.width / dpr;
        ctx.globalAlpha = a * (0.8 + 0.2 * Math.sin(s.t * 3 + s.phase));
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(k.glow, (s.x - gs / 2) * dpr, (cy - k.h / 2 - gs / 2) * dpr);
      }
      ctx.imageSmoothingEnabled = !!k.smooth;
      ctx.globalAlpha = a;
      ctx.setTransform(dpr, 0, 0, dpr, s.x * dpr, cy * dpr);
      ctx.scale(s.face, 1);
      ctx.drawImage(img, -k.w / 2, -k.h, k.w, k.h);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
  }

  var last = 0;
  function frame(now) {
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    step(dt);
    draw();
    requestAnimationFrame(frame);
  }

  function rebuild(repopulate) {
    buildKinds();
    if (repopulate || !sprites.length) populate();
    else sprites.forEach(function (s) { if (kinds[s.k.name]) s.k = kinds[s.k.name]; });
    if (reduceMotion) draw();
  }

  measure();
  rebuild(true);
  loadCustom(function () {
    // custom images arrive after the built-ins; give each one a spot
    var pos = spots(customKinds.length);
    customKinds.forEach(function (k, i) { sprites.push(makeSprite(k, pos[i][0], pos[i][1])); });
    if (reduceMotion) draw();
  });

  window.addEventListener("resize", function () {
    var oldW = W, oldH = H, oldPx = px, oldDpr = dpr;
    measure();
    var big = Math.abs(W - oldW) > 120 || Math.abs(H - oldH) > 200;
    if (big || px !== oldPx || dpr !== oldDpr) rebuild(big);
    else if (reduceMotion) draw();
  });
  window.addEventListener("mousemove", function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });
  document.addEventListener("mouseleave", function () {
    mouse.x = mouse.y = -9999;
  });

  if (reduceMotion) {
    new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ["class"] });
  } else {
    requestAnimationFrame(frame);
  }
})();
