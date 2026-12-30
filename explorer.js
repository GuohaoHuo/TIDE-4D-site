/* TIDE-4D. Source crops and labels from the archived validation reel.
   No inference or network API is required. Each domain uses one lossless WebP. */
(() => {
  "use strict";
  const host = document.getElementById("explorer");
  if (!host || host.dataset.ready) return;
  host.dataset.ready = "true";
  const media = new URL("./", document.currentScript?.src || document.baseURI);
  const models = ["TIDE-4D", "ConvLSTM", "PredRNN", "PhyDNet", "SimVP", "SimVPv2",
                  "TAU", "STLight", "PredFormer", "PFGNet", "uniVIP"];
  // One row per forecast step, in model order. Values are printed PSNR × 100.
  const domains = [
    {"key":"spring","title":"Double spring","clips":[{"id":14,"frames":[[4080,3219,3265,3290,3357,3627,3632,3308,3194,3779,3865],[4061,3244,3283,3297,3360,3631,3640,3409,3161,3763,3813],[3939,3256,3282,3301,3355,3641,3632,3422,3146,3764,3780],[3874,3228,3245,3263,3357,3567,3551,3314,3057,3688,3654]]},{"id":13,"frames":[[4161,3238,3331,3316,3418,3647,3673,3382,3307,3729,3923],[4083,3239,3326,3326,3400,3640,3673,3419,3251,3713,3851],[4065,3202,3316,3310,3456,3623,3652,3394,3221,3687,3682],[3829,3155,3270,3259,3373,3521,3552,3320,3132,3595,3433]]},{"id":15,"frames":[[3998,3203,3275,3279,3372,3644,3684,3320,3139,3774,3638],[3898,3260,3311,3291,3390,3635,3652,3389,3153,3759,3583],[3854,3263,3329,3251,3339,3584,3666,3379,3080,3814,3444],[3596,3230,3303,3190,3280,3492,3527,3305,2986,3698,3211]]}]},
    {"key":"hamiballs-1","title":"HamiBalls 1","clips":[{"id":2,"frames":[[4272,3495,3587,3682,3514,3973,3972,3533,3520,3977,4152],[4242,3512,3592,3649,3484,3917,3972,3655,3507,3908,4090],[4162,3439,3492,3542,3426,3731,3782,3590,3362,3744,3918],[3766,3407,3415,3430,3358,3542,3642,3440,3218,3612,3636]]},{"id":3,"frames":[[4163,3414,3479,3552,3518,3803,3924,3567,3495,3850,3993],[4008,3391,3414,3501,3478,3746,3825,3589,3429,3750,3821],[3971,3319,3308,3407,3364,3628,3678,3508,3348,3654,3664],[3823,3282,3250,3394,3357,3531,3532,3389,3249,3570,3434]]},{"id":6,"frames":[[4177,3514,3679,3768,3589,4096,4000,3601,3596,4085,4189],[4120,3475,3566,3623,3500,3869,3901,3668,3408,4004,4150],[4022,3433,3503,3595,3429,3731,3846,3622,3102,3935,4065],[3870,3359,3411,3555,3304,3493,3680,3478,2832,3812,3889]]}]},
    {"key":"hamiballs-2","title":"HamiBalls 2","clips":[{"id":7,"frames":[[4246,3471,3488,3614,3540,4020,3828,3494,3633,3947,4123],[3934,3381,3426,3470,3451,3809,3633,3474,3344,3774,3859],[3436,3237,3220,3214,3282,3370,3342,3301,3122,3386,3373],[3151,3062,2984,2991,3102,3074,3127,3140,2867,3107,3057]]},{"id":3,"frames":[[3893,3104,3196,3305,2983,3472,3487,3195,3156,3430,3485],[3477,3002,3056,3148,2833,3249,3241,3085,2823,3243,3108],[3186,2837,2903,2939,2716,2977,3020,2849,2594,3007,2888],[2968,2665,2728,2754,2576,2759,2810,2622,2436,2807,2697]]},{"id":10,"frames":[[3907,3304,3435,3494,3259,3856,3847,3279,3465,3663,4021],[3214,2998,3059,3154,2903,3109,3109,3048,3015,3277,3028],[3100,2872,2871,2918,2820,2923,2914,2887,2827,3277,2818],[3024,2828,2810,2851,2763,2892,2891,2776,2778,3174,2763]]}]},
    {"key":"moving-mnist","title":"Moving MNIST","clips":[{"id":5,"frames":[[3193,2293,2426,2692,2495,2802,2716,2476,2066,2826,1710],[2795,2069,2249,2323,2117,2478,2418,2051,1846,2484,1552],[2527,1848,2052,2144,1845,2103,2144,1821,1685,2220,1516],[2190,1716,1906,1969,1731,1905,1915,1724,1599,1947,1476]]},{"id":14,"frames":[[2558,1898,1927,2077,2066,2227,2237,2033,1758,2400,1511],[2220,1776,1887,1977,1865,2090,2111,1880,1678,2169,1314],[2115,1652,1808,1897,1634,1858,1948,1726,1611,1925,1355],[1859,1426,1548,1616,1487,1585,1623,1574,1449,1609,1379]]},{"id":3,"frames":[[2096,1921,1948,1980,1947,1956,2023,1908,1791,2236,1979],[1626,1542,1549,1581,1609,1747,1712,1613,1571,1682,1538],[1722,1474,1536,1638,1629,1675,1727,1647,1578,1706,1486],[1697,1475,1539,1636,1619,1613,1683,1593,1561,1680,1460]]}]},
    {"key":"clevrer","title":"CLEVRER","clips":[{"id":12,"frames":[[3168,2986,2998,3027,2888,3017,3029,3002,2998,3038,3137],[2757,2658,2647,2683,2619,2656,2680,2698,2640,2706,2715],[2573,2510,2496,2518,2470,2503,2526,2524,2457,2538,2510],[2466,2436,2391,2416,2388,2407,2423,2403,2360,2435,2409]]},{"id":4,"frames":[[3777,3024,3052,3068,3002,3247,3206,3018,3000,3291,3087],[3374,2887,2933,2931,2899,3046,2945,2858,2799,3042,2791],[3197,2762,2849,2825,2813,2889,2766,2709,2725,2910,2651],[3111,2714,2782,2726,2767,2776,2710,2647,2659,2811,2555]]},{"id":5,"frames":[[3060,3070,3089,2981,3006,3259,3132,3141,2994,3101,2867],[2901,2802,2908,2718,2773,2872,2858,2999,2823,2857,2514],[2719,2651,2667,2559,2664,2734,2743,2805,2596,2744,2330],[2539,2516,2447,2413,2506,2601,2588,2541,2468,2579,2207]]}]},
    {"key":"bair","title":"BAIR","clips":[{"id":10,"frames":[[2196,2115,2111,2101,2118,2148,2182,2177,2099,2145,2396],[2057,2007,1996,1988,2022,2045,2072,2071,1973,2060,2171],[2075,2006,1991,1979,1964,2009,2039,2015,1948,2023,1956],[1982,1904,1916,1885,1838,1876,1904,1893,1898,1929,1741]]},{"id":5,"frames":[[2215,2007,1946,1939,1943,1989,1984,1897,1959,1923,2086],[1765,1655,1665,1677,1660,1705,1689,1645,1677,1653,1539],[1763,1675,1692,1691,1678,1725,1719,1677,1687,1720,1509],[1760,1704,1709,1724,1664,1681,1675,1679,1667,1716,1510]]},{"id":1,"frames":[[2340,2108,2089,2055,2022,2156,2230,2033,2080,2129,2255],[1914,1917,1927,1893,1870,1913,1918,1914,1927,1898,1945],[1916,1882,1889,1849,1826,1907,1895,1906,1913,1888,2160],[1860,1814,1817,1794,1778,1851,1825,1873,1840,1875,2080]]}]},
    {"key":"kth","title":"KTH","clips":[{"id":10,"frames":[[3998,3051,2879,3003,3013,3147,3284,2936,3121,3229,3767],[3643,2999,2759,3021,2969,3089,3213,2917,3069,3188,3541],[3412,2916,2666,2978,2927,3052,3146,2841,2986,3123,3341],[3282,2830,2600,2919,2889,3017,3092,2792,2935,3039,3220]]},{"id":12,"frames":[[3432,2960,2918,2988,2839,3128,3112,2740,2629,3137,3102],[2930,2837,2868,2844,2695,2898,2899,2687,2485,2908,2633],[2828,2705,2752,2680,2576,2756,2736,2551,2394,2718,2480],[2867,2705,2690,2673,2594,2765,2732,2552,2468,2744,2533]]},{"id":0,"frames":[[3454,3085,2866,3127,3094,3192,3212,3005,3076,3247,3533],[3223,2914,2813,3050,2959,3080,3080,2958,2936,3101,3324],[3136,2777,2796,2975,2909,2998,3011,2837,2833,2993,3197],[3170,2690,2814,2900,2811,2976,2941,2753,2765,2907,3160]]}]},
    {"key":"physiformer","title":"PhysiFormer toy","clips":[{"id":9,"frames":[[2537,2286,2328,2328,2170,2403,2372,2213,2239,2383,2061],[2268,2154,2173,2166,2062,2157,2175,2061,2083,2189,1865],[2133,2084,2116,2077,2021,2026,2068,1983,2028,2083,1723],[2000,1981,2009,2015,1948,2016,1993,1902,2014,2010,1651]]},{"id":6,"frames":[[2667,2367,2412,2398,2351,2479,2511,2292,2316,2409,2294],[2433,2274,2330,2280,2223,2329,2343,2182,2167,2255,2035],[2365,2213,2230,2179,2159,2234,2218,2127,2109,2175,1873],[2277,2125,2120,2060,2125,2133,2117,2066,2086,2115,1833]]},{"id":4,"frames":[[2381,2282,2289,2345,2203,2326,2280,2261,2220,2291,2152],[2094,2021,2029,2154,2093,2000,2058,2038,2111,2030,1938],[1963,1973,1922,2053,2004,1928,1989,1990,2084,1940,1956],[1956,1974,1895,2041,2024,1989,1974,1999,2094,1917,1981]]}]}
  ];
  const options = (list) => list.map((item, i) =>
    '<option value="' + i + '">' + item + '</option>').join("");
  const chevron = '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const slot = (name, label) => '<label class="ex-choice"><span>' + label +
    '</span><span class="ex-select"><select data-field="' + name + '"></select>' + chevron + '</span></label>';
  const panel = (key, title) => '<figure class="ex-panel ex-' + key + '">' +
    '<figcaption><strong>' + title + '</strong><span></span></figcaption>' +
    '<canvas width="214" height="214" role="img"></canvas></figure>';
  const strip = [0,1,2,3].map(i => '<canvas width="214" height="214" role="img" aria-label="Observed frame ' + (i+1) + ' of 4"></canvas>').join("");
  const steps = [1,2,3,4].map(i => '<button type="button" data-step="' + i +
    '" aria-label="Show forecast step ' + i + '">+' + i + '</button>').join("");
  host.innerHTML = '<div class="ex-body" role="group" aria-label="Interactive validation comparison">' +
    '<div class="ex-filters">' + slot("domain", "Dataset") + slot("clip", "Validation clip") +
    slot("baseline", "Compare with") +
    '<div class="ex-switch" role="group" aria-label="Display mode">' +
    '<button type="button" data-view="rgb" aria-pressed="true">RGB</button>' +
    '<button type="button" data-view="error" aria-pressed="false">Error</button></div>' +
    '<button type="button" class="ex-zoom" aria-label="Magnify all three panels" aria-pressed="false" title="Zoom all three panels together">' +
    '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6.2"/><path d="M13 13l5 5M5.8 8.5h5.4"/><path class="ex-plus" d="M8.5 5.8v5.4"/></svg>2×</button></div>' +
    '<div class="ex-images">' + panel("truth", "Ground truth") + panel("control", "") + panel("tide","TIDE-4D") +
    '<div class="ex-status" role="status" hidden></div></div>' +
    '<div class="ex-transport">' +
    '<div class="ex-inputs"><span>Input<br>frames</span>' + strip + '</div>' +
    '<div class="ex-playback"><button class="ex-play" type="button" aria-label="Play forecast">' +
    '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">' +
    '<path class="ex-start" d="M5 2.5L18 10 5 17.5z"/><path class="ex-stop" d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg></button>' +
    '<div class="ex-timeline"><input type="range" min="1" max="4" step="1" value="4" aria-label="Forecast step">' +
    '<div class="ex-steps">' + steps + '</div></div></div></div>' +
    '<div class="ex-note"><span>Full-frame PSNR in dB. Higher is better.</span>' +
    '<span class="ex-key" hidden>RGB error <span>0</span><i aria-hidden="true"></i><span>0.32+</span></span>' +
    '<span class="ex-instructions"></span></div></div>';
  const $ = q => host.querySelector(q);
  const list = q => Array.from(host.querySelectorAll(q));
  const domain = $('[data-field="domain"]'), clip = $('[data-field="clip"]');
  const baseline = $('[data-field="baseline"]'), slider = $('input[type="range"]');
  const zoom = $('.ex-zoom'), play = $('.ex-play'), notice = $('.ex-status');
  const frames = list(".ex-panel canvas"), inputs = list(".ex-inputs canvas");
  const modes = list("[data-view]"), ticks = list("[data-step]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let atlas = null, request = 0, playing = !reduceMotion.matches, visible = true;
  let timer = null, errorMap = false, magnified = false, focusX = .5, focusY = .5;
  let step = 3;
  domain.innerHTML = options(domains.map(d => d.title));
  baseline.innerHTML = options(models.slice(1));
  baseline.value = String(models.indexOf("PFGNet")-1);

  function draw(target, x, y, size, enlarge) {
    if (target.width !== size) target.width = target.height = size;
    const ctx = target.getContext("2d");
    if (!enlarge) {
      ctx.drawImage(atlas, x, y, size, size, 0, 0, size, size);
      return;
    }
    const crop = size / 2;
    const left = Math.max(0, Math.min(size - crop, Math.round(focusX*size - crop/2)));
    const top = Math.max(0, Math.min(size - crop, Math.round(focusY*size - crop/2)));
    ctx.drawImage(atlas, x+left, y+top, crop, crop, 0, 0, size, size);
  }

  function paint() {
    if (!atlas) return;
    // First four strips: input, target, forecast and error. Here the x coordinate
    // selects one of three clips and one of four steps within the clip.
    const row = Number(clip.value)*4 + step;
    const ref = Number(baseline.value), err = Number(errorMap);
    draw(frames[0], row*214, 214, 214, magnified);
    draw(frames[2], row*214, (2 + err)*214, 214, magnified);
    // Remaining rows store each baseline and its error map in adjacent columns.
    draw(frames[1], (ref*2 + err)*164, 856 + row*164, 164, magnified);
  }

  function render() {
    const domainInfo = domains[+domain.value];
    const sample = domainInfo.clips[+clip.value];
    const scores = sample.frames[step], ref = Number(baseline.value) + 1;
    const db = value => (value / 100).toFixed(2) + " dB";
    const stepLabel = "Forecast step +" + (step + 1);
    const describe = domainInfo.title + " clip " + sample.id + ", " + stepLabel;
    $(".ex-control strong").textContent = models[ref];
    $(".ex-control figcaption span").textContent = db(scores[ref]);
    $(".ex-tide figcaption span").textContent = db(scores[0]);
    $(".ex-truth figcaption span").textContent = "+" + (step + 1);
    [ "Ground truth", models[ref], models[0] ].forEach((name,i) => {
      frames[i].setAttribute("aria-label", describe + ", " + name +
        (i && errorMap ? " absolute RGB error" : " RGB"));
    });
    slider.value = String(step + 1);
    slider.setAttribute("aria-valuetext", stepLabel);
    slider.style.setProperty("--progress", (step/3*100) + "%");
    ticks.forEach((el,i) => el.setAttribute("aria-pressed", String(i === step)));
    modes.forEach(el => el.setAttribute("aria-pressed", String((el.dataset.view === "error") === errorMap)));
    zoom.setAttribute("aria-pressed", String(magnified));
    $(".ex-images").classList.toggle("is-zoomed", magnified);
    $(".ex-key").hidden = !errorMap;
    $(".ex-instructions").textContent = magnified ? "Drag any panel to pan." : "";
    paint();
  }

  function updatePlayback() {
    clearInterval(timer);
    play.setAttribute("aria-label", playing ? "Pause forecast" : "Play forecast");
    play.classList.toggle("is-playing", playing);
    if (atlas && playing && visible && !document.hidden) {
      timer = setInterval(() => {
        step = (step+1)%4;
        render();
      }, 850);
    }
  }
  function changeStep(i) {
    playing = false;
    step = i;
    updatePlayback();
    render();
  }
  function selectClip() {
    step = 3;
    focusX = focusY = .5;
    if (atlas) inputs.forEach((el,i) => draw(el, (Number(clip.value)*4+i)*214, 0, 214, false));
    render();
    updatePlayback();
  }
  function selectDomain() {
    const n = ++request, entry = domains[+domain.value];
    clip.innerHTML = options(entry.clips.map(s => "Clip " + s.id));
    clip.value = domain.value === "0" ? "1" : "0";
    atlas = null;
    notice.hidden = false;
    notice.textContent = "Loading " + entry.title + "…";
    host.setAttribute("aria-busy", "true");
    [...inputs,...frames].forEach(el => el.getContext("2d").clearRect(0,0,el.width,el.height));
    selectClip();
    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      if (n !== request) return;
      atlas = image;
      notice.hidden = true;
      host.setAttribute("aria-busy", "false");
      inputs.forEach((el,i) => draw(el, (Number(clip.value)*4+i)*214, 0, 214, false));
      render();
      updatePlayback();
    };
    image.onerror = () => {
      if (n !== request) return;
      host.setAttribute("aria-busy", "false");
      notice.textContent = "Frames unavailable. ";
      const retry = document.createElement("button");
      retry.type = "button";
      retry.textContent = "Try again";
      retry.addEventListener("click", selectDomain);
      notice.appendChild(retry);
    };
    image.src = new URL(entry.key + ".webp", media).href;
  }

  domain.addEventListener("change", selectDomain);
  clip.addEventListener("change", selectClip);
  baseline.addEventListener("change", render);
  modes.forEach(el => el.addEventListener("click", () => {
    errorMap = el.dataset.view === "error";
    render();
  }));
  slider.addEventListener("input", () => changeStep(+slider.value-1));
  ticks.forEach((el,i) => el.addEventListener("click", () => changeStep(i)));
  play.addEventListener("click", () => {
    if (!playing && step===3) { step = 0; render(); }
    playing = !playing;
    updatePlayback();
  });
  zoom.addEventListener("click", () => {
    magnified = !magnified;
    focusX = focusY = .5;
    render();
  });
  // Zoom uses one shared, normalized location. PSNR stays a full-frame label.
  frames.forEach(el => {
    let drag;
    el.addEventListener("pointerdown", e => {
      if (!magnified || e.button!==0 || drag) return;
      el.setPointerCapture(e.pointerId);
      drag = { id:e.pointerId, x:e.clientX, y:e.clientY, fx:focusX, fy:focusY };
    });
    el.addEventListener("pointermove", e => {
      if (!drag || e.pointerId!==drag.id || !magnified) return;
      const clamp = n => Math.max(.25, Math.min(.75,n));
      focusX = clamp(drag.fx - (e.clientX-drag.x)/(2*el.clientWidth));
      focusY = clamp(drag.fy - (e.clientY-drag.y)/(2*el.clientHeight));
      paint();
    });
    el.addEventListener("lostpointercapture", () => { drag = null; });
  });
  host.addEventListener("keydown", e => {
    if (!magnified) return;
    if (e.key==="Escape") { magnified=false; render(); return; }
    if (e.target!==zoom) return;
    const diff={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
    if (diff) {
      e.preventDefault();
      focusX = Math.max(.25,Math.min(.75,focusX + diff[0]*.05));
      focusY = Math.max(.25,Math.min(.75,focusY + diff[1]*.05));
      paint();
    }
  });
  document.addEventListener("visibilitychange", updatePlayback);
  if ("IntersectionObserver" in window) {
    visible=false;
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible && !request) selectDomain();
      updatePlayback();
    }, { rootMargin:"160px 0px" });
    observer.observe(host);
    clip.innerHTML = options(domains[0].clips.map(s => "Clip " + s.id));
    clip.value = "1";
    render();
  } else selectDomain();
})();
