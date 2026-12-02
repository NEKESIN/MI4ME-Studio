(() => {
  "use strict";

  const icons = {
    add: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12m0 0 4.5-4.5M12 16l-4.5-4.5"/><path d="M5 17v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h12l3 3v13H4V5a1 1 0 0 1 1-1Z"/><path d="M8 4v6h8V4M8 20v-6h8v6"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/></svg>',
    redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/></svg>',
    check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 8 3 3 6-6"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M5 14v4a2 2 0 0 0 2 2h14"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    compare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3v18M4 6h5v12H4zM15 6h5v12h-5z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/><path d="M12 14v3"/></svg>',
    unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.4-2"/><path d="M12 14v3"/></svg>',
    dimensions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 5v3m4-3v2m4-2v3M4 10h3m-3 4h2m-2 4h3"/></svg>',
    adjust: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>',
    format: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h9l5 5v11H5z"/><path d="M14 4v5h5M8 14h8m-8 3h6"/></svg>',
    local: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 21h8M12 19v2M7 9h.01M10 9h7"/></svg>',
    environment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="6" r="2.5"/><path d="m3 19 6-7 4 4 2-2 6 5H3Z"/><path d="M4 5h6M7 2v6"/></svg>',
    pointer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3 19 11l-7 1-4 7L5 3Z"/></svg>',
    lasso: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7c2-3 10-4 14-1 4 3 0 8-5 10-4 2-9 1-10-2-.6-2 1-3 2-2 1 1 0 2-1 2"/></svg>',
    frame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v18M17 3v18M3 7h18M3 17h18"/></svg>',
    rect: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4.5" y="4.5" width="15" height="15" rx="2"/></svg>',
    ellipse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8"/></svg>',
    line: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5 19 19 5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M9 5h10v10"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m4 20 4.2-1 10.5-10.5a2.5 2.5 0 0 0-3.5-3.5L4.7 15.5 4 20Z"/><path d="m13.5 7 3.5 3.5"/></svg>',
    text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 5h16M12 5v15M8 20h8"/></svg>',
    media: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m5 17 5-4 3 2 3-3 4 5"/></svg>'
  };
  const $ = (id) => document.getElementById(id);
  const setIcon = (id, name) => { const el = $(id); if (el) el.innerHTML = icons[name] || ""; };
  setIcon("saveIcon","save"); setIcon("importIcon","upload"); setIcon("exportIcon","download");
  setIcon("undoButton","undo"); setIcon("redoButton","redo"); setIcon("searchIcon","search");
  setIcon("dropIcon","drop"); setIcon("shieldIcon","shield");
  setIcon("dimensionsIcon","dimensions"); setIcon("adjustIcon","adjust"); setIcon("exportSettingsIcon","format");
  setIcon("localIcon","local"); setIcon("environmentIcon","environment"); setIcon("addImageButton","add");
  setIcon("emptyImportIcon","upload"); setIcon("batchImportIcon","add"); setIcon("batchExportIcon","download");
  setIcon("dropLargeIcon","upload");
  setIcon("selectToolIcon","pointer"); setIcon("frameToolIcon","frame"); setIcon("shapeToolIcon","rect");
  setIcon("penToolIcon","pen"); setIcon("textToolIcon","text"); setIcon("propertiesEmptyIcon","dimensions");

  const state = {
    images: [],
    selectedIds: [],
    activeId: null,
    compare: false,
    zoom: 50,
    objects: [],
    selectedObjectIds: [],
    activeTool: "select",
    canvasZoom: 0.4,
    pan: { x: 0, y: 0 },
    spaceDown: false,
    lastFramePreset: { name: "Desktop", width: 1440, height: 900 },
    locked: true,
    history: [],
    future: [],
    exporting: false,
    search: "",
    output: { format: "image/png", quality: 0.9 }
  };
  let toastTimer = 0;
  let dragCounter = 0;
  let canvasGesture = null;
  let historyTransaction = null;

  function id() {
    return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "mi4me-" + Date.now() + "-" + Math.random().toString(16).slice(2);
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function bytesLabel(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "예시 이미지";
    return bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + " KB" : (bytes / 1024 / 1024).toFixed(1) + " MB";
  }
  function currentImage() {
    return state.images.find(function (img) { return img.id === state.activeId; }) ||
      state.images.find(function (img) { return state.selectedIds.includes(img.id); }) || null;
  }
  function selectedImages() {
    return state.images.filter(function (img) { return state.selectedIds.includes(img.id); });
  }
  function ratioLabel(width, height) {
    if (!width || !height) return "사용자 설정";
    const ratio = width / height;
    const known = [[16/9,"16:9"],[4/3,"4:3"],[1,"1:1"],[3/2,"3:2"]];
    for (const item of known) if (Math.abs(ratio - item[0]) < 0.025) return item[1];
    return "사용자 설정";
  }
  function settingDefaults(width, height) {
    return { width: width, height: height, brightness: 0, contrast: 0, saturation: 0, temperature: 0 };
  }
  function formatAdjustment(value) {
    const rounded = Math.round((Number(value) || 0) * 10) / 10;
    return String(Number(rounded.toFixed(1)));
  }
  function cloneHistoryImage(image) {
    const copy = Object.assign({}, image);
    copy.settings = Object.assign({}, image.settings);
    return copy;
  }
  function cloneHistoryObject(item) {
    const copy = Object.assign({}, item);
    if (item.points) copy.points = item.points.map(function (point) { return { x: point.x, y: point.y }; });
    return copy;
  }
  function makeHistorySnapshot() {
    return {
      images: state.images.map(cloneHistoryImage),
      objects: state.objects.map(cloneHistoryObject),
      selectedIds: state.selectedIds.slice(),
      selectedObjectIds: state.selectedObjectIds.slice(),
      activeId: state.activeId
    };
  }
  function historyKey(snapshot) {
    return JSON.stringify({
      images: snapshot.images.map(function (img) {
        return { id: img.id, name: img.name, width: img.width, height: img.height, size: img.size, settings: img.settings };
      }),
      objects: snapshot.objects
    });
  }
  function pushHistorySnapshot(snapshot) {
    state.history.push(snapshot);
    if (state.history.length > 40) state.history.shift();
    state.future = [];
    updateHistoryButtons();
  }
  function captureHistory() {
    if (historyTransaction) commitHistoryTransaction();
    pushHistorySnapshot(makeHistorySnapshot());
  }
  function beginHistoryTransaction() {
    if (!historyTransaction) historyTransaction = makeHistorySnapshot();
  }
  function commitHistoryTransaction() {
    if (!historyTransaction) return;
    const before = historyTransaction;
    historyTransaction = null;
    if (historyKey(before) !== historyKey(makeHistorySnapshot())) pushHistorySnapshot(before);
  }
  function updateHistoryButtons() {
    $("undoButton").disabled = state.history.length === 0;
    $("redoButton").disabled = state.future.length === 0;
  }
  function applyPatchToTargets(patch, recordHistory) {
    const targets = selectedImages();
    if (!targets.length) return;
    const patches = targets.map(function (img) { return patch(img); });
    const changed = targets.some(function (img, index) {
      return Object.keys(patches[index]).some(function (key) { return img.settings[key] !== patches[index][key]; });
    });
    if (changed && recordHistory !== false) captureHistory();
    targets.forEach(function (img, index) { Object.assign(img.settings, patches[index]); });
    updatePreview();
    updateDimensionFields();
  }
  function updateStatus(message) {
    $("saveStatus").textContent = message;
  }
  function showToast(message) {
    const el = $("toast");
    el.textContent = message;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("visible"); }, 2600);
  }
  function makeDemoSvg(index) {
    const palettes = [
      { sky: "#d6e5e0", sun: "#edc18d", far: "#a7c0b0", near: "#677f71", wall: "#d7d2c3", shade: "#9b9e8c", glass: "#728c80" },
      { sky: "#c9d9d6", sun: "#e9c195", far: "#a6b7a7", near: "#60766b", wall: "#e0d8c7", shade: "#aaa18d", glass: "#738e88" },
      { sky: "#d1ded9", sun: "#e8c28f", far: "#9fb9ad", near: "#647d71", wall: "#ddd7c8", shade: "#999b88", glass: "#728b82" }
    ][index % 3];
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 1800 1200"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="' + palettes.sky + '"/><stop offset="1" stop-color="#f0e8d8"/></linearGradient><linearGradient id="glass" x2="0" y2="1"><stop stop-color="#9aafa6"/><stop offset="1" stop-color="' + palettes.glass + '"/></linearGradient><filter id="grain"><feTurbulence baseFrequency=".7" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .025 0"/></filter></defs><rect width="1800" height="1200" fill="url(#sky)"/><circle cx="1380" cy="230" r="92" fill="' + palettes.sun + '" opacity=".8"/><path d="M0 645 285 465 530 620 760 410 1080 640 1320 475 1800 690V1200H0Z" fill="' + palettes.far + '" opacity=".62"/><path d="M0 780 350 595 590 760 885 525 1190 770 1460 580 1800 780V1200H0Z" fill="' + palettes.near + '" opacity=".72"/><rect y="790" width="1800" height="410" fill="#87917e"/><path d="M0 920c280-85 520-55 760 6 320 80 680 63 1040-38v312H0Z" fill="#768675"/><rect x="195" y="350" width="1020" height="600" rx="3" fill="' + palettes.wall + '"/><rect x="195" y="350" width="1020" height="34" fill="#f0eee6"/><rect x="195" y="926" width="1020" height="25" fill="#8a8b7e"/><path d="M175 350h1080l-75-78H250Z" fill="#6f7d73"/><path d="M300 423h300v465H300zM654 423h235v465H654zM925 423h245v465H925z" fill="url(#glass)"/><path d="M315 438h270v207H315zM670 438h203v207H670zM941 438h213v207H941z" fill="#cad6ce" opacity=".28"/><path d="M300 664h300M654 664h235M925 664h245M610 423v465M900 423v465" stroke="#f2efe7" stroke-width="17"/><path d="M250 950c90-100 185-115 275-50 68-85 180-90 250-5 92-110 190-122 295-17 60-63 129-70 199-7v329H250Z" fill="#516958"/><path d="M0 1080c310-70 620-70 900 0s590 70 900-8v128H0Z" fill="#526b5c"/><rect width="1800" height="1200" filter="url(#grain)" opacity=".14"/></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function loadDemoImages() {
    const names = ["01 — 숲가의 주택.jpg", "02 — 코트야드 렌더.jpg", "03 — 파사드 스터디.jpg"];
    state.images = names.map(function (name, index) {
      return {
        id: id(), name: name, width: 1800, height: 1200, size: 0,
        url: makeDemoSvg(index), objectUrl: null,
        settings: settingDefaults(1800, 1200), demo: true
      };
    });
    state.selectedIds = [state.images[0].id];
    state.activeId = state.images[0].id;
    renderAll();
  }
  function renderAll() {
    renderImageList();
    renderBatchStrip();
    renderSelectionState();
    renderProperties();
    updatePreview();
    updateHistoryButtons();
  }
  function getLayerEntries() {
    const entries = [];
    state.images.forEach(function (image) {
      const placements = state.objects.filter(function (item) { return item.type === "image" && item.imageId === image.id; });
      if (!placements.length) {
        entries.push({ type: "image", image: image, object: null, duplicate: false });
        return;
      }
      placements.forEach(function (object) {
        entries.push({ type: "image", image: image, object: object, duplicate: !!object.duplicateOf });
      });
    });
    state.objects.filter(function (item) { return item.type === "frame"; }).forEach(function (object) {
      entries.push({ type: "frame", image: null, object: object, duplicate: false });
    });
    return entries;
  }
  function renderImageList() {
    const list = $("imageList");
    const entries = getLayerEntries();
    const filtered = entries.filter(function (entry) {
      const name = entry.type === "frame" ? entry.object.name : (entry.duplicate && entry.object ? entry.object.name : entry.image.name);
      return name.toLowerCase().includes(state.search.toLowerCase());
    });
    $("layerCount").textContent = "레이어 " + entries.length + "개";
    if (!filtered.length) {
      list.innerHTML = '<div class="no-results">' + (entries.length ? "검색 결과가 없어요." : "아직 이미지나 프레임이 없어요.") + "</div>";
      return;
    }
    list.innerHTML = filtered.map(function (entry) {
      const image = entry.image;
      const object = entry.object;
      const objectId = object ? object.id : "";
      const imageId = image ? image.id : "";
      const name = entry.type === "frame" ? object.name : (entry.duplicate && object ? object.name : image.name);
      const selectedByAsset = !state.selectedObjectIds.length && image && state.selectedIds.includes(image.id);
      const selected = (object && state.selectedObjectIds.includes(object.id)) || selectedByAsset || (!object && image && state.selectedIds.includes(image.id));
      const thumbnail = entry.type === "frame"
        ? '<span class="layer-thumb layer-frame-thumb">' + icons.frame + "</span>"
        : '<img class="layer-thumb" src="' + image.url + '" alt="">';
      const detail = entry.type === "frame"
        ? "프레임 · " + object.width + " × " + object.height
        : image.width + " × " + image.height + " · " + bytesLabel(image.size);
      const canReorder = entry.type === "image" && !entry.duplicate;
      return '<div class="layer-item ' + (entry.type === "frame" ? "frame-layer " : "") + (selected ? "selected" : "") + '" data-object-id="' + objectId + '" data-image-id="' + imageId + '" data-kind="' + entry.type + '" data-duplicate="' + entry.duplicate + '" draggable="' + canReorder + '" role="button" tabindex="0" aria-pressed="' + !!selected + '">' +
        '<span class="layer-check">' + (selected ? icons.check : "") + '</span>' +
        thumbnail +
        '<span class="layer-copy"><span class="layer-name" title="두 번 클릭해 이름 변경">' + escapeHtml(name) + '</span><span class="layer-size">' + detail + "</span></span>" +
        '<button class="layer-menu" data-layer-remove title="' + (entry.type === "frame" || entry.duplicate ? "레이어 삭제" : "이미지 삭제") + '" aria-label="' + (entry.type === "frame" || entry.duplicate ? "레이어 삭제" : "이미지 삭제") + '">×</button></div>';
    }).join("");
    list.querySelectorAll(".layer-item").forEach(function (row) {
      row.addEventListener("click", function (event) {
        if (event.target.closest("[data-layer-remove]")) return;
        const targetObjectId = row.dataset.objectId;
        const targetImageId = row.dataset.imageId;
        if (targetObjectId) {
          selectCanvasObject(targetObjectId, event.ctrlKey || event.metaKey || event.shiftKey);
          return;
        }
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          const next = new Set(state.selectedIds);
          if (next.has(targetImageId)) next.delete(targetImageId); else next.add(targetImageId);
          state.selectedIds = Array.from(next);
          if (!state.selectedIds.length) state.selectedIds = [targetImageId];
        } else {
          state.selectedIds = [targetImageId];
        }
        state.selectedObjectIds = [];
        state.activeId = targetImageId;
        state.compare = false;
        renderAll();
      });
      row.addEventListener("keydown", function (event) {
        if (event.target === row && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); row.click(); }
      });
      row.addEventListener("dblclick", function (event) {
        if (event.target.closest("[data-layer-remove]")) return;
        const image = state.images.find(function (entry) { return entry.id === row.dataset.imageId; });
        const object = state.objects.find(function (entry) { return entry.id === row.dataset.objectId; });
        const currentName = object && (object.type === "frame" || object.duplicateOf) ? object.name : (image ? image.name : (object && object.name));
        if (!currentName) return;
        const nextName = window.prompt("레이어 이름", currentName);
        if (nextName && nextName.trim()) {
          const renamed = nextName.trim();
          if (renamed === currentName) return;
          captureHistory();
          if (object && (object.type === "frame" || object.duplicateOf)) {
            object.name = renamed;
          } else if (image) {
            image.name = renamed;
            state.objects.forEach(function (item) {
              if (item.type === "image" && item.imageId === image.id && !item.duplicateOf) item.name = renamed;
            });
          }
          renderAll();
          updateStatus("이름 업데이트됨");
        }
      });
      row.addEventListener("dragstart", function (event) {
        if (!row.dataset.imageId || row.dataset.duplicate === "true") { event.preventDefault(); return; }
        event.dataTransfer.setData("text/plain", row.dataset.imageId);
        event.dataTransfer.effectAllowed = "move";
      });
      row.addEventListener("dragover", function (event) { event.preventDefault(); });
      row.addEventListener("drop", function (event) {
        event.preventDefault();
        if (row.dataset.imageId && row.dataset.duplicate !== "true") moveImage(event.dataTransfer.getData("text/plain"), row.dataset.imageId);
      });
    });
    list.querySelectorAll("[data-layer-remove]").forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.stopPropagation();
        const row = button.closest(".layer-item");
        if (row.dataset.kind === "frame" || row.dataset.duplicate === "true") {
          const object = state.objects.find(function (item) { return item.id === row.dataset.objectId; });
          if (object) {
            state.selectedObjectIds = [object.id];
            deleteSelectedCanvasObjects();
          }
        } else if (row.dataset.imageId) {
          removeImages([row.dataset.imageId]);
        }
      });
    });
  }
  function renderBatchStrip() {
    const strip = $("batchStrip");
    strip.innerHTML = state.images.map(function (img) {
      const selected = state.selectedIds.includes(img.id);
      return '<button class="batch-thumb ' + (selected ? "selected" : "") + '" data-id="' + img.id + '" aria-pressed="' + selected + '" title="' + escapeHtml(img.name) + '">' +
        '<img src="' + img.url + '" alt=""><span class="batch-check">' + (selected ? icons.check : "") + '</span><span class="batch-thumb-label">' + escapeHtml(img.name) + "</span></button>";
    }).join("");
    strip.querySelectorAll(".batch-thumb").forEach(function (button) {
      button.addEventListener("click", function (event) {
        const targetId = button.dataset.id;
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          const next = new Set(state.selectedIds);
          if (next.has(targetId)) next.delete(targetId); else next.add(targetId);
          state.selectedIds = next.size ? Array.from(next) : [targetId];
        } else {
          state.selectedIds = [targetId];
        }
        state.selectedObjectIds = [];
        state.activeId = targetId;
        renderAll();
      });
    });
    $("batchCount").textContent = state.images.length;
  }
  function renderSelectionState() {
    const count = state.selectedIds.length;
    $("selectionSummary").textContent = (state.selectedObjectIds.length || count) + "개 선택";
    $("batchSelection").textContent = count + "개 선택됨";
    $("targetTitle").textContent = "조정값 선택 적용";
    $("targetAvatar").textContent = count > 9 ? "9+" : String(count || 0);
    const object = state.objects.find(function (item) { return state.selectedObjectIds.includes(item.id); });
    const active = currentImage();
    $("activeFilename").textContent = object ? object.name : (active ? active.name : "빈 작업 공간");
  }
  function selectedCanvasObjects() {
    return state.objects.filter(function (item) { return state.selectedObjectIds.includes(item.id); });
  }
  function updateSidebarMode() {
    const frameMode = state.activeTool === "frame";
    $("propertiesView").hidden = frameMode;
    $("frameToolPanel").hidden = !frameMode;
    if (frameMode) return;
    const selectedObjects = selectedCanvasObjects();
    const hasCanvasObjects = selectedObjects.some(function (item) { return item.type !== "image"; });
    const showImageSettings = !!currentImage() && !hasCanvasObjects;
    $("emptyProperties").hidden = showImageSettings || hasCanvasObjects;
    $("imageSettingsView").hidden = !showImageSettings;
    $("canvasObjectProperties").hidden = !hasCanvasObjects;
    $("resetAllButton").hidden = !showImageSettings;
    if (hasCanvasObjects) {
      const item = selectedObjects.find(function (entry) { return entry.type !== "image"; });
      $("canvasObjectName").textContent = selectedObjects.length > 1 ? selectedObjects.length + "개 선택" : item.name;
      $("objectAvatar").textContent = selectedObjects.length > 9 ? "9+" : String(selectedObjects.length);
      $("objectWidth").value = Math.round(item.width);
      $("objectHeight").value = Math.round(item.height);
      $("objectTypeNote").textContent = item.type === "frame" ? "빈 대지 프레임 · 캔버스에서 이동할 수 있어요." : "선택한 개체를 캔버스에서 이동할 수 있어요.";
    }
  }
  function renderProperties() {
    updateSidebarMode();
    const image = currentImage();
    if (!image) {
      $("widthInput").value = ""; $("heightInput").value = "";
      ["brightness","contrast","saturation","temperature"].forEach(function (key) {
        $(key + "Slider").value = 0; $(key + "Number").value = "0";
      });
      return;
    }
    $("widthInput").value = image.settings.width;
    $("heightInput").value = image.settings.height;
    $("ratioLabel").textContent = ratioLabel(image.settings.width, image.settings.height);
    $("brightnessSlider").value = image.settings.brightness;
    $("contrastSlider").value = image.settings.contrast;
    $("saturationSlider").value = image.settings.saturation;
    $("temperatureSlider").value = image.settings.temperature;
    $("brightnessNumber").value = formatAdjustment(image.settings.brightness);
    $("contrastNumber").value = formatAdjustment(image.settings.contrast);
    $("saturationNumber").value = formatAdjustment(image.settings.saturation);
    $("temperatureNumber").value = formatAdjustment(image.settings.temperature);
    $("brightnessSlider").value = image.settings.brightness;
    $("contrastSlider").value = image.settings.contrast;
    $("saturationSlider").value = image.settings.saturation;
    $("temperatureSlider").value = image.settings.temperature;
    $("formatSelect").value = state.output.format;
    $("qualitySlider").value = Math.round(state.output.quality * 100);
    $("qualityOutput").value = Math.round(state.output.quality * 100) + "%";
    $("qualityControl").style.display = state.output.format === "image/png" ? "none" : "flex";
    $("aspectLock").classList.toggle("locked", state.locked);
    $("aspectLock").innerHTML = state.locked ? icons.lock : icons.unlock;
  }
  function updateDimensionFields() {
    const image = currentImage();
    if (!image) return;
    $("widthInput").value = image.settings.width;
    $("heightInput").value = image.settings.height;
    $("ratioLabel").textContent = ratioLabel(image.settings.width, image.settings.height);
  }
  function updatePreview() {
    updateCanvasViewport();
    renderCanvasObjects();
  }
  function updateCanvasViewport() {
    const world = $("boardWorld");
    if (!world) return;
    world.style.left = "calc(50% + " + state.pan.x + "px)";
    world.style.top = "calc(50% + " + state.pan.y + "px)";
    world.style.transform = "scale(" + state.canvasZoom + ")";
    $("zoomValue").textContent = Math.round(state.canvasZoom * 100) + "%";
  }
  function canvasObjectMarkup(item) {
    const selected = state.selectedObjectIds.includes(item.id) || (item.type === "image" && !state.selectedObjectIds.length && state.selectedIds.includes(item.imageId));
    const style = 'left:' + item.x + 'px;top:' + item.y + 'px;width:' + item.width + 'px;height:' + item.height + 'px;';
    if (item.type === "frame") {
      return '<div class="canvas-object board-frame ' + (selected ? "selected" : "") + '" data-object-id="' + item.id + '" style="' + style + '"><div class="frame-object-label">' + escapeHtml(item.name) + '<span class="frame-object-size">' + item.width + ' × ' + item.height + '</span></div></div>';
    }
    if (item.type === "image") {
      const image = state.images.find(function (entry) { return entry.id === item.imageId; });
      if (!image) return "";
      const filter = "brightness(" + (100 + image.settings.brightness * .48) + "%) contrast(" + (100 + image.settings.contrast * .6) + "%) saturate(" + (100 + image.settings.saturation * .65) + "%) sepia(" + Math.abs(image.settings.temperature) / 12 + "%)";
      return '<div class="canvas-object canvas-image-item ' + (selected ? "selected" : "") + '" data-object-id="' + item.id + '" style="' + style + '" title="' + escapeHtml(item.name) + '"><img draggable="false" src="' + image.url + '" alt="' + escapeHtml(item.name) + '" style="filter:' + filter + '"></div>';
    }
    if (item.type === "line" || item.type === "arrow") {
      const markerId = "arrow-" + item.id.replace(/[^a-zA-Z0-9_-]/g, "");
      const marker = item.type === "arrow" ? '<defs><marker id="' + markerId + '" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z"/></marker></defs>' : "";
      return '<div class="canvas-object canvas-line-object ' + (selected ? "selected" : "") + '" data-object-id="' + item.id + '" style="' + style + '"><svg viewBox="0 0 ' + Math.max(1,item.width) + ' ' + Math.max(1,item.height) + '" preserveAspectRatio="none">' + marker + '<line x1="1" y1="1" x2="' + Math.max(1,item.width - 1) + '" y2="' + Math.max(1,item.height - 1) + '" ' + (item.type === "arrow" ? 'marker-end="url(#' + markerId + ')"' : "") + '/></svg></div>';
    }
    if (item.type === "pen") {
      const points = (item.points || []).map(function (point) { return point.x + "," + point.y; }).join(" ");
      return '<div class="canvas-object canvas-pen-object" style="' + style + '"><svg viewBox="0 0 ' + Math.max(1,item.width) + ' ' + Math.max(1,item.height) + '"><polyline points="' + points + '"/></svg></div>';
    }
    if (item.type === "text") {
      return '<div class="canvas-object canvas-text-object ' + (selected ? "selected" : "") + '" data-object-id="' + item.id + '" style="' + style + '">' + escapeHtml(item.text) + '</div>';
    }
    return '<div class="canvas-object canvas-shape shape-' + item.type + ' ' + (selected ? "selected" : "") + '" data-object-id="' + item.id + '" style="' + style + '"></div>';
  }
  function renderCanvasObjects() {
    const world = $("boardWorld");
    if (!world) return;
    world.innerHTML = state.objects.map(canvasObjectMarkup).join("");
    $("emptyState").hidden = state.objects.length > 0;
  }
  function addCanvasObject(item) {
    item.id = item.id || id();
    captureHistory();
    state.objects.push(item);
    state.selectedObjectIds = [item.id];
    if (item.type === "image" && item.imageId) {
      state.selectedIds = [item.imageId];
      state.activeId = item.imageId;
    }
    renderAll();
    return item;
  }
  function addFrame(width, height, name, point) {
    const index = state.objects.filter(function (item) { return item.type === "frame"; }).length;
    const centerX = 2000 - state.pan.x / state.canvasZoom;
    const centerY = 1500 - state.pan.y / state.canvasZoom;
    const frame = {
      type: "frame", name: name || ("프레임 " + (index + 1)), width: Math.round(width), height: Math.round(height),
      x: point ? Math.round(point.x) : Math.round(centerX - width / 2 + (index % 3) * 42),
      y: point ? Math.round(point.y) : Math.round(centerY - height / 2 + (index % 3) * 42)
    };
    state.lastFramePreset = { name: frame.name, width: frame.width, height: frame.height };
    setActiveTool("frame");
    addCanvasObject(frame);
    setActiveTool("select");
    updateStatus("프레임 추가됨");
  }
  function setActiveTool(tool) {
    state.activeTool = tool;
    closeToolMenu();
    const canvas = $("canvasArea");
    Array.from(canvas.classList).filter(function (name) { return name.indexOf("tool-") === 0; }).forEach(function (name) { canvas.classList.remove(name); });
    canvas.classList.add("tool-" + tool);
    $("selectToolButton").classList.toggle("active", tool === "select" || tool === "lasso");
    $("frameToolButton").classList.toggle("active", tool === "frame");
    $("shapeToolButton").classList.toggle("active", ["rect","line","arrow","ellipse"].includes(tool));
    $("penToolButton").classList.toggle("active", tool === "pen");
    $("textToolButton").classList.toggle("active", tool === "text");
    setIcon("shapeToolIcon", ["rect","line","arrow","ellipse"].includes(tool) ? tool : "rect");
    updateSidebarMode();
  }
  function menuItem(action, label, iconName, shortcut, active) {
    return '<button class="tool-menu-item ' + (active ? "active" : "") + '" role="menuitem" data-action="' + action + '"><span>' + icons[iconName] + '</span><span>' + label + '</span>' + (shortcut ? '<kbd>' + shortcut + '</kbd>' : "") + '</button>';
  }
  function openToolMenu(type, caret) {
    const menu = $("toolMenu");
    let html = "";
    if (type === "select") {
      html = menuItem("tool:select","선택","pointer","V",state.activeTool === "select") + menuItem("tool:lasso","올가미 선택","lasso","Q",state.activeTool === "lasso");
    } else if (type === "frame") {
      html = menuItem("frame:슬라이드 16:9:1920:1080","슬라이드 16:9","frame","",false) + menuItem("frame:Desktop:1440:900","Desktop","frame","",false) + menuItem("frame:A4 세로:794:1123","A4 세로","frame","",false);
    } else {
      html = menuItem("tool:rect","직사각형","rect","R",state.activeTool === "rect") + menuItem("tool:line","선","line","L",state.activeTool === "line") + menuItem("tool:arrow","화살표","arrow","Shift+L",state.activeTool === "arrow") + menuItem("tool:ellipse","타원","ellipse","O",state.activeTool === "ellipse") + '<div class="tool-menu-separator"></div>' + menuItem("media","이미지 / 미디어…","media","",false);
    }
    menu.innerHTML = html;
    menu.hidden = false;
    document.querySelectorAll(".tool-caret").forEach(function (button) { button.classList.toggle("open", button === caret); });
    const areaRect = $("canvasArea").getBoundingClientRect();
    const caretRect = caret.getBoundingClientRect();
    const left = Math.max(10, Math.min(caretRect.left - areaRect.left - 30, areaRect.width - 250));
    menu.style.left = left + "px";
  }
  function closeToolMenu() {
    const menu = $("toolMenu");
    if (menu) menu.hidden = true;
    document.querySelectorAll(".tool-caret.open").forEach(function (button) { button.classList.remove("open"); });
  }
  function fitCanvasToContent() {
    const items = state.objects.filter(function (item) { return item.type !== "pen"; });
    if (!items.length) { state.canvasZoom = .4; state.pan = { x: 0, y: 0 }; updateCanvasViewport(); return; }
    const minX = Math.min.apply(null, items.map(function (item) { return item.x; }));
    const minY = Math.min.apply(null, items.map(function (item) { return item.y; }));
    const maxX = Math.max.apply(null, items.map(function (item) { return item.x + item.width; }));
    const maxY = Math.max.apply(null, items.map(function (item) { return item.y + item.height; }));
    const area = $("canvasArea").getBoundingClientRect();
    const boundsWidth = Math.max(200, maxX - minX);
    const boundsHeight = Math.max(160, maxY - minY);
    state.canvasZoom = Math.max(.12, Math.min(.8, (area.width - 100) / boundsWidth, (area.height - 130) / boundsHeight));
    state.pan.x = (2000 - (minX + maxX) / 2) * state.canvasZoom;
    state.pan.y = (1500 - (minY + maxY) / 2) * state.canvasZoom;
    updateCanvasViewport();
  }
  function worldPoint(clientX, clientY) {
    const rect = $("boardWorld").getBoundingClientRect();
    return { x: (clientX - rect.left) / state.canvasZoom, y: (clientY - rect.top) / state.canvasZoom };
  }
  function selectCanvasObject(objectId, additive) {
    const object = state.objects.find(function (item) { return item.id === objectId; });
    if (!object) return;
    if (additive) {
      const next = new Set(state.selectedObjectIds);
      if (next.has(objectId)) next.delete(objectId); else next.add(objectId);
      state.selectedObjectIds = Array.from(next);
    } else {
      state.selectedObjectIds = [objectId];
    }
    state.selectedIds = Array.from(new Set(state.objects
      .filter(function (item) { return item.type === "image" && state.selectedObjectIds.includes(item.id); })
      .map(function (item) { return item.imageId; })));
    state.activeId = object.type === "image" && state.selectedObjectIds.includes(object.id)
      ? object.imageId
      : (state.selectedIds[0] || null);
    renderAll();
  }
  function drawObject(type, start, end, points) {
    const minX = Math.min(start.x, end.x), minY = Math.min(start.y, end.y);
    const width = Math.max(1, Math.abs(end.x - start.x)), height = Math.max(1, Math.abs(end.y - start.y));
    if (type === "frame") {
      const frameWidth = width < 32 ? state.lastFramePreset.width : width;
      const frameHeight = height < 32 ? state.lastFramePreset.height : height;
      const framePoint = width < 32 ? { x: start.x - frameWidth / 2, y: start.y - frameHeight / 2 } : { x: minX, y: minY };
      addFrame(frameWidth, frameHeight, width < 32 ? state.lastFramePreset.name : "사용자 프레임", framePoint);
      return;
    }
    if (type === "pen") {
      const minPointX = Math.min.apply(null, points.map(function (p) { return p.x; }));
      const minPointY = Math.min.apply(null, points.map(function (p) { return p.y; }));
      const maxPointX = Math.max.apply(null, points.map(function (p) { return p.x; }));
      const maxPointY = Math.max.apply(null, points.map(function (p) { return p.y; }));
      addCanvasObject({ type: "pen", name: "펜 경로", x: minPointX, y: minPointY, width: Math.max(1,maxPointX-minPointX), height: Math.max(1,maxPointY-minPointY), points: points.map(function (p) { return { x: p.x-minPointX, y: p.y-minPointY }; }) });
      return;
    }
    const objWidth = width < 8 ? 96 : width, objHeight = height < 8 ? 72 : height;
    addCanvasObject({ type: type, name: ({rect:"직사각형",ellipse:"타원",line:"선",arrow:"화살표"})[type] || "도형", x: minX, y: minY, width: objWidth, height: objHeight });
  }
  function deleteSelectedCanvasObjects() {
    if (!state.selectedObjectIds.length) return;
    const removeSet = new Set(state.selectedObjectIds);
    captureHistory();
    state.objects = state.objects.filter(function (item) { return !removeSet.has(item.id); });
    state.selectedObjectIds = [];
    state.selectedIds = [];
    state.activeId = null;
    renderAll();
  }
  function startCanvasGesture(event) {
    const canvas = $("canvasArea");
    const target = event.target.closest("[data-object-id]");
    const point = worldPoint(event.clientX, event.clientY);
    try { canvas.setPointerCapture(event.pointerId); } catch (_) {}
    if (state.spaceDown || event.button === 1) {
      canvasGesture = { type: "pan", clientX: event.clientX, clientY: event.clientY, pan: { x: state.pan.x, y: state.pan.y } };
      return;
    }
    if (state.activeTool === "select") {
      if (target) {
        const objectId = target.dataset.objectId;
        const alreadySelected = state.selectedObjectIds.includes(objectId);
        if (!alreadySelected || event.shiftKey) selectCanvasObject(objectId, event.shiftKey);
        if (state.selectedObjectIds.includes(objectId)) {
          const selected = selectedCanvasObjects();
          if (event.altKey) {
            canvasGesture = {
              type: "duplicate", clientX: event.clientX, clientY: event.clientY,
              originals: selected.map(cloneHistoryObject)
            };
          } else {
            beginHistoryTransaction();
            canvasGesture = { type: "move", clientX: event.clientX, clientY: event.clientY, point: point, origins: new Map(selected.map(function (item) { return [item.id, { x: item.x, y: item.y }]; })) };
          }
        }
      } else {
        state.selectedObjectIds = []; state.selectedIds = []; state.activeId = null; renderAll();
      }
      return;
    }
    if (state.activeTool === "text") {
      const text = window.prompt("캔버스에 입력할 텍스트", "텍스트");
      if (text && text.trim()) addCanvasObject({ type: "text", name: text.trim().slice(0,24), text: text.trim(), x: point.x, y: point.y, width: 360, height: 48 });
      setActiveTool("select");
      return;
    }
    const type = state.activeTool;
    if (["frame","rect","ellipse","line","arrow","pen","lasso"].includes(type)) {
      canvasGesture = { type: type, start: point, end: point, clientX: event.clientX, clientY: event.clientY, points: type === "pen" ? [point] : [] };
      if (type === "lasso") state.selectedObjectIds = [];
      updateGestureBox(event.clientX, event.clientY);
    }
  }
  function updateGestureBox(clientX, clientY) {
    if (!canvasGesture || !["lasso","frame","rect","ellipse","line","arrow"].includes(canvasGesture.type)) return;
    const box = $("lassoBox");
    const area = $("canvasArea").getBoundingClientRect();
    const left = Math.min(canvasGesture.clientX, clientX) - area.left;
    const top = Math.min(canvasGesture.clientY, clientY) - area.top;
    box.style.left = left + "px";
    box.style.top = top + "px";
    box.style.width = Math.abs(clientX - canvasGesture.clientX) + "px";
    box.style.height = Math.abs(clientY - canvasGesture.clientY) + "px";
    box.hidden = false;
  }
  function moveCanvasGesture(event) {
    if (!canvasGesture) return;
    if (canvasGesture.type === "pan") {
      state.pan.x = canvasGesture.pan.x + event.clientX - canvasGesture.clientX;
      state.pan.y = canvasGesture.pan.y + event.clientY - canvasGesture.clientY;
      updateCanvasViewport();
      return;
    }
    if (canvasGesture.type === "duplicate") {
      const distance = Math.hypot(event.clientX - canvasGesture.clientX, event.clientY - canvasGesture.clientY);
      if (distance < 2) return;
      beginHistoryTransaction();
      const copies = canvasGesture.originals.map(function (original) {
        const copy = cloneHistoryObject(original);
        copy.id = id();
        copy.name = (original.name || "레이어") + " 복사";
        if (original.type === "image") copy.duplicateOf = original.duplicateOf || original.id;
        return copy;
      });
      state.objects.push.apply(state.objects, copies);
      state.selectedObjectIds = copies.map(function (item) { return item.id; });
      state.selectedIds = Array.from(new Set(copies.filter(function (item) { return item.type === "image"; }).map(function (item) { return item.imageId; })));
      state.activeId = state.selectedIds[0] || null;
      const originX = canvasGesture.clientX;
      const originY = canvasGesture.clientY;
      canvasGesture = {
        type: "move", clientX: originX, clientY: originY,
        origins: new Map(copies.map(function (item) { return [item.id, { x: item.x, y: item.y }]; }))
      };
      renderAll();
      moveCanvasGesture(event);
      return;
    }
    if (canvasGesture.type === "move") {
      const dx = (event.clientX - canvasGesture.clientX) / state.canvasZoom;
      const dy = (event.clientY - canvasGesture.clientY) / state.canvasZoom;
      canvasGesture.origins.forEach(function (origin, objectId) {
        const item = state.objects.find(function (entry) { return entry.id === objectId; });
        if (item) { item.x = origin.x + dx; item.y = origin.y + dy; }
      });
      updatePreview();
      return;
    }
    canvasGesture.end = worldPoint(event.clientX, event.clientY);
    if (canvasGesture.type === "pen") canvasGesture.points.push(canvasGesture.end);
    updateGestureBox(event.clientX, event.clientY);
  }
  function finishCanvasGesture(event) {
    if (!canvasGesture) return;
    const gesture = canvasGesture;
    canvasGesture = null;
    $("lassoBox").hidden = true;
    if (gesture.type === "duplicate") { renderAll(); return; }
    if (gesture.type === "move") { commitHistoryTransaction(); renderAll(); return; }
    if (gesture.type === "pan") { renderAll(); return; }
    if (gesture.type === "lasso") {
      const box = { left: Math.min(gesture.clientX, event.clientX), right: Math.max(gesture.clientX, event.clientX), top: Math.min(gesture.clientY, event.clientY), bottom: Math.max(gesture.clientY, event.clientY) };
      state.selectedObjectIds = Array.from($("boardWorld").querySelectorAll("[data-object-id]")).filter(function (node) {
        const rect = node.getBoundingClientRect();
        return rect.right >= box.left && rect.left <= box.right && rect.bottom >= box.top && rect.top <= box.bottom;
      }).map(function (node) { return node.dataset.objectId; });
      state.selectedIds = state.objects.filter(function (item) { return state.selectedObjectIds.includes(item.id) && item.type === "image"; }).map(function (item) { return item.imageId; });
      state.selectedIds = Array.from(new Set(state.selectedIds));
      state.activeId = state.selectedIds[0] || null;
      renderAll();
      setActiveTool("select");
      return;
    }
    const end = worldPoint(event.clientX, event.clientY);
    drawObject(gesture.type, gesture.start, end, gesture.points.length ? gesture.points : [gesture.start,end]);
    setActiveTool("select");
  }
  function removeImages(ids) {
    const removeSet = new Set(ids);
    const found = state.images.some(function (img) { return removeSet.has(img.id); });
    if (!found) return;
    captureHistory();
    state.images = state.images.filter(function (img) {
      if (!removeSet.has(img.id)) return true;
      if (img.objectUrl) URL.revokeObjectURL(img.objectUrl);
      return false;
    });
    state.selectedIds = state.selectedIds.filter(function (value) { return !removeSet.has(value); });
    const removedObjectIds = state.objects.filter(function (item) { return item.type === "image" && removeSet.has(item.imageId); }).map(function (item) { return item.id; });
    state.objects = state.objects.filter(function (item) { return item.type !== "image" || !removeSet.has(item.imageId); });
    state.selectedObjectIds = state.selectedObjectIds.filter(function (value) { return !removedObjectIds.includes(value); });
    if (!state.selectedIds.length && state.images.length) state.selectedIds = [state.images[0].id];
    if (!state.images.some(function (img) { return img.id === state.activeId; })) state.activeId = state.selectedIds[0] || null;
    renderAll();
    updateStatus("이미지 정리됨");
  }
  function moveImage(fromId, toId) {
    if (!fromId || !toId || fromId === toId) return;
    const from = state.images.findIndex(function (img) { return img.id === fromId; });
    const to = state.images.findIndex(function (img) { return img.id === toId; });
    if (from < 0 || to < 0) return;
    if (from === to) return;
    captureHistory();
    const moved = state.images.splice(from, 1)[0];
    state.images.splice(to, 0, moved);
    renderAll();
  }
  function openFilePicker() { $("fileInput").click(); }
  async function addFiles(files) {
    const allowed = Array.from(files).filter(function (file) {
      return /^image\/(jpeg|png|webp)$/i.test(file.type) || /\.(jpe?g|png|webp)$/i.test(file.name);
    });
    if (!allowed.length) {
      showToast("JPG, PNG, WebP 파일을 선택해 주세요.");
      return;
    }
    let added = 0;
    let historyCaptured = false;
    const pasteStamp = Date.now();
    for (let index = 0; index < allowed.length; index++) {
      const file = allowed[index];
      const extension = file.type === "image/jpeg" ? ".jpg" : (file.type === "image/webp" ? ".webp" : ".png");
      const fileName = file.name && file.name.trim() ? file.name : "붙여넣은 이미지 " + pasteStamp + "-" + (index + 1) + extension;
      try {
        const url = URL.createObjectURL(file);
        const image = await new Promise(function (resolve, reject) {
          const probe = new Image();
          probe.onload = function () { resolve(probe); };
          probe.onerror = function () { reject(new Error("이미지를 읽을 수 없습니다.")); };
          probe.src = url;
        });
        const width = image.naturalWidth || image.width;
        const height = image.naturalHeight || image.height;
        const imageRecord = { id: id(), name: fileName, width: width, height: height, size: file.size, url: url, objectUrl: url, file: file, settings: settingDefaults(width, height), demo: false };
        if (!historyCaptured) { captureHistory(); historyCaptured = true; }
        state.images.push(imageRecord);
        const canvasScale = Math.min(1, 900 / width, 620 / height);
        const objectIndex = state.objects.filter(function (item) { return item.type === "image"; }).length;
        const canvasCenterX = 2000 - state.pan.x / state.canvasZoom;
        const canvasCenterY = 1500 - state.pan.y / state.canvasZoom;
        state.objects.push({ id: id(), type: "image", imageId: imageRecord.id, name: fileName, x: Math.round(canvasCenterX - width * canvasScale / 2 + (objectIndex % 3) * 90), y: Math.round(canvasCenterY - height * canvasScale / 2 + (objectIndex % 3) * 90), width: Math.round(width * canvasScale), height: Math.round(height * canvasScale) });
        added++;
      } catch (error) {
        showToast(fileName + " 파일을 읽지 못했어요.");
      }
    }
    if (added) {
      state.selectedIds = state.images.slice(-added).map(function (img) { return img.id; });
      state.activeId = state.selectedIds[0];
      state.selectedObjectIds = state.objects.filter(function (item) { return item.type === "image" && state.selectedIds.includes(item.imageId); }).map(function (item) { return item.id; });
      state.compare = false;
      renderAll();
      updateStatus("로컬에서 처리 중");
      showToast(added + "개 이미지를 가져왔어요.");
    }
    $("fileInput").value = "";
  }
  function handleClipboardPaste(event) {
    const activeElement = document.activeElement;
    const editingText = activeElement.isContentEditable || ["INPUT","TEXTAREA"].includes(activeElement.tagName);
    if (editingText || !event.clipboardData) return;
    const items = Array.from(event.clipboardData.items || []).filter(function (item) {
      return item.kind === "file" && /^image\//i.test(item.type);
    });
    let files = items.map(function (item) { return item.getAsFile(); }).filter(Boolean);
    if (!files.length) {
      files = Array.from(event.clipboardData.files || []).filter(function (file) { return /^image\//i.test(file.type); });
    }
    if (!files.length) return;
    event.preventDefault();
    addFiles(files);
  }
  function selectedOrAll() {
    const images = selectedImages();
    return images.length ? images : state.images.slice();
  }
  function setAdjustment(key, value) {
    const numericValue = Math.max(-100, Math.min(100, Math.round((Number(value) || 0) * 10) / 10));
    applyPatchToTargets(function (img) {
      const patch = {};
      patch[key] = numericValue;
      return patch;
    }, false);
    $(key + "Number").value = formatAdjustment(numericValue);
    $(key + "Slider").value = numericValue;
    updatePreview();
  }
  function setDimension(key, value) {
    const dimension = Math.max(1, Math.min(10000, Math.round(Number(value) || 1)));
    if (!currentImage()) return;
    applyPatchToTargets(function (img) {
      const patch = {};
      patch[key] = dimension;
      if (state.locked && $("preserveRatio").checked) {
        const ratio = img.settings.width / img.settings.height;
        if (key === "width") patch.height = Math.max(1, Math.round(dimension / ratio));
        else patch.width = Math.max(1, Math.round(dimension * ratio));
      }
      return patch;
    }, false);
  }
  function resetSettings(scope) {
    const targets = scope === "all" ? state.images : selectedImages();
    if (!targets.length) return;
    captureHistory();
    targets.forEach(function (img) { img.settings = settingDefaults(img.width, img.height); });
    renderAll();
    updateStatus("조정값 초기화됨");
  }
  function applyCurrentToAll() {
    const active = currentImage();
    if (!active || !state.images.length) return;
    captureHistory();
    const source = Object.assign({}, active.settings);
    state.images.forEach(function (img) {
      img.settings = Object.assign({}, img.settings, source);
    });
    renderAll();
    showToast("현재 조정값을 모든 이미지에 적용했어요.");
  }
  function undo() {
    commitHistoryTransaction();
    const current = makeHistorySnapshot();
    const currentKey = historyKey(current);
    let snapshot = null;
    while (state.history.length && !snapshot) {
      const candidate = state.history.pop();
      if (historyKey(candidate) !== currentKey) snapshot = candidate;
    }
    if (!snapshot) { updateHistoryButtons(); return; }
    state.future.push(current);
    restoreSnapshot(snapshot);
  }
  function redo() {
    commitHistoryTransaction();
    const current = makeHistorySnapshot();
    const currentKey = historyKey(current);
    let snapshot = null;
    while (state.future.length && !snapshot) {
      const candidate = state.future.pop();
      if (historyKey(candidate) !== currentKey) snapshot = candidate;
    }
    if (!snapshot) { updateHistoryButtons(); return; }
    state.history.push(current);
    restoreSnapshot(snapshot);
  }
  function restoreSnapshot(snapshot) {
    const currentById = new Map(state.images.map(function (img) { return [img.id, img]; }));
    const targetIds = new Set(snapshot.images.map(function (img) { return img.id; }));
    state.images.forEach(function (img) {
      if (!targetIds.has(img.id) && img.objectUrl) URL.revokeObjectURL(img.objectUrl);
    });
    state.images = snapshot.images.map(function (saved) {
      const copy = cloneHistoryImage(saved);
      const current = currentById.get(saved.id);
      if (current && current.objectUrl) {
        copy.url = current.url;
        copy.objectUrl = current.objectUrl;
        copy.file = current.file || saved.file;
      } else if (saved.file && saved.objectUrl) {
        copy.url = URL.createObjectURL(saved.file);
        copy.objectUrl = copy.url;
      }
      return copy;
    });
    state.objects = snapshot.objects.map(cloneHistoryObject);
    const imageIds = new Set(state.images.map(function (img) { return img.id; }));
    const objectIds = new Set(state.objects.map(function (item) { return item.id; }));
    state.selectedIds = snapshot.selectedIds.filter(function (value) { return imageIds.has(value); });
    state.selectedObjectIds = snapshot.selectedObjectIds.filter(function (value) { return objectIds.has(value); });
    state.activeId = imageIds.has(snapshot.activeId) ? snapshot.activeId : (state.selectedIds[0] || null);
    renderAll();
    updateStatus("변경 사항 업데이트됨");
  }
  function exportSettings() {
    return {
      app: "MI4ME",
      version: "1.0",
      projectName: $("projectName").value.trim() || "MI4ME 프로젝트",
      output: state.output,
      images: state.images.map(function (img) { return { filename: img.name, width: img.width, height: img.height, editingSettings: img.settings }; })
    };
  }
  function saveProjectInfo() {
    const blob = new Blob([JSON.stringify(exportSettings(), null, 2)], { type: "application/json" });
    downloadBlob(blob, "mi4me-project.json");
    updateStatus("프로젝트 정보 저장됨");
    showToast("이미지별 설정을 JSON 파일로 저장했어요.");
  }
  function downloadBlob(blob, filename) {
    const link = document.createElement("a");
    const objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(objectUrl); }, 1500);
  }
  function canvasBlob(record) {
    return new Promise(async function (resolve, reject) {
      try {
        const image = await new Promise(function (res, rej) {
          const probe = new Image();
          probe.onload = function () { res(probe); };
          probe.onerror = function () { rej(new Error(record.name + " 이미지를 열 수 없습니다.")); };
          probe.src = record.url;
        });
        let width = Math.max(1, Math.min(10000, Math.round(record.settings.width || record.width)));
        let height = Math.max(1, Math.min(10000, Math.round(record.settings.height || record.height)));
        if ($("preserveRatio").checked) {
          const ratio = record.width / record.height;
          if (width / height > ratio) width = Math.round(height * ratio);
          else height = Math.round(width / ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width; canvas.height = height;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        context.filter = "brightness(" + (100 + record.settings.brightness * .48) + "%) contrast(" + (100 + record.settings.contrast * .6) + "%) saturate(" + (100 + record.settings.saturation * .65) + "%)";
        context.drawImage(image, 0, 0, width, height);
        context.filter = "none";
        if (record.settings.temperature !== 0) {
          const pixels = context.getImageData(0, 0, width, height);
          const adjustment = record.settings.temperature * 0.5;
          for (let i = 0; i < pixels.data.length; i += 4) {
            pixels.data[i] = Math.max(0, Math.min(255, pixels.data[i] + adjustment));
            pixels.data[i + 2] = Math.max(0, Math.min(255, pixels.data[i + 2] - adjustment));
          }
          context.putImageData(pixels, 0, 0);
        }
        const quality = state.output.quality;
        const type = state.output.format;
        canvas.toBlob(function (blob) {
          if (!blob) return reject(new Error(record.name + " 변환에 실패했어요."));
          resolve(blob);
        }, type, quality);
      } catch (error) { reject(error); }
    });
  }
  const crcTable = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      table[n] = c >>> 0;
    }
    return table;
  })();
  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }
  function safeFilename(name, extension) {
    const base = name.replace(/\.[^.]+$/, "").replace(/[\\/:*?"<>|]/g, "-").trim() || "mi4me-image";
    return base + extension;
  }
  function makeZip(files) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
    const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const enc = new TextEncoder();
    files.forEach(function (file) {
      const nameBytes = enc.encode(file.name);
      const data = file.bytes;
      const crc = crc32(data);
      const local = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true); lv.setUint16(10, dosTime, true); lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true); lv.setUint32(18, data.length, true); lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true); lv.setUint16(28, 0, true); local.set(nameBytes, 30);
      localParts.push(local, data);
      const central = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(central.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true); cv.setUint16(10, 0, true); cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true); cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true); cv.setUint16(28, nameBytes.length, true); cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true); cv.setUint16(34, 0, true); cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true); cv.setUint32(42, offset, true); central.set(nameBytes, 46);
      centralParts.push(central);
      offset += local.length + data.length;
    });
    const centralSize = centralParts.reduce(function (total, part) { return total + part.length; }, 0);
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(4, 0, true); ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true); ev.setUint32(16, offset, true); ev.setUint16(20, 0, true);
    return new Blob(localParts.concat(centralParts, [end]), { type: "application/zip" });
  }
  async function exportImages(all) {
    if (!state.images.length) {
      showToast("먼저 이미지를 가져와 주세요.");
      return;
    }
    const records = all ? state.images.slice() : selectedOrAll();
    if (!records.length) return;
    state.exporting = true;
    document.body.classList.add("is-exporting");
    $("batchStatus").textContent = "이미지 변환 중";
    $("progressLabel").textContent = "0 / " + records.length;
    $("batchProgress").style.width = "0%";
    const ext = state.output.format === "image/png" ? ".png" : (state.output.format === "image/webp" ? ".webp" : ".jpg");
    const files = [];
    const errors = [];
    for (let index = 0; index < records.length; index++) {
      const record = records[index];
      try {
        const blob = await canvasBlob(record);
        files.push({ name: safeFilename(record.name, ext), bytes: new Uint8Array(await blob.arrayBuffer()) });
      } catch (error) {
        errors.push(record.name);
      }
      const progress = Math.round((index + 1) / records.length * 100);
      $("batchProgress").style.width = progress + "%";
      $("progressLabel").textContent = (index + 1) + " / " + records.length;
      await new Promise(function (resolve) { requestAnimationFrame(resolve); });
    }
    if (files.length) {
      const zip = makeZip(files);
      const projectSlug = ($("projectName").value.trim() || "mi4me").replace(/[^a-z0-9가-힣-_]+/gi, "-").replace(/^-+|-+$/g, "").toLowerCase() || "mi4me";
      downloadBlob(zip, projectSlug + "-images.zip");
    }
    state.exporting = false;
    document.body.classList.remove("is-exporting");
    $("batchStatus").textContent = errors.length ? "일부 이미지 건너뜀" : "내보내기 완료";
    updateStatus("로컬 내보내기 완료");
    if (errors.length) showToast(files.length + "개 내보냄 · " + errors.length + "개는 처리하지 못했어요.");
    else showToast(files.length + "개 이미지를 ZIP으로 저장했어요.");
    setTimeout(function () {
      $("batchStatus").textContent = "준비됨";
      $("batchProgress").style.width = "0%";
      $("progressLabel").textContent = "0 / 0";
    }, 4200);
  }
  function updateOutputSettings() {
    state.output.format = $("formatSelect").value;
    state.output.quality = Number($("qualitySlider").value) / 100;
    $("qualityOutput").value = Math.round(state.output.quality * 100) + "%";
    $("qualityControl").style.display = state.output.format === "image/png" ? "none" : "flex";
  }
  function wireEvents() {
    ["importButton","addImageButton","batchImportButton"].forEach(function (idName) { $(idName).addEventListener("click", openFilePicker); });
    $("fileInput").addEventListener("change", function (event) { addFiles(event.target.files); });
    $("exportButton").addEventListener("click", function () { exportImages(true); });
    $("exportSelectedButton").addEventListener("click", function () { exportImages(false); });
    $("saveProject").addEventListener("click", saveProjectInfo);
    $("searchInput").addEventListener("input", function (event) { state.search = event.target.value.trim().toLowerCase(); renderImageList(); });
    $("selectAllButton").addEventListener("click", function () {
      state.selectedIds = state.images.map(function (img) { return img.id; });
      state.selectedObjectIds = [];
      if (!state.activeId && state.images[0]) state.activeId = state.images[0].id;
      renderAll();
    });
    $("clearSelectionButton").addEventListener("click", function () {
      state.selectedObjectIds = [];
      if (state.images.length && currentImage()) state.selectedIds = [currentImage().id];
      renderAll();
    });
    $("fitButton").addEventListener("click", fitCanvasToContent);
    $("zoomIn").addEventListener("click", function () { state.canvasZoom = Math.min(1.2, state.canvasZoom + .1); updateCanvasViewport(); });
    $("zoomOut").addEventListener("click", function () { state.canvasZoom = Math.max(.12, state.canvasZoom - .1); updateCanvasViewport(); });
    document.querySelectorAll(".tool-main[data-tool]").forEach(function (button) {
      button.addEventListener("click", function () { setActiveTool(button.dataset.tool); });
    });
    document.querySelectorAll(".tool-caret[data-menu]").forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.stopPropagation();
        if (!$("toolMenu").hidden && $("toolMenu").dataset.menu === button.dataset.menu) closeToolMenu();
        else { $("toolMenu").dataset.menu = button.dataset.menu; openToolMenu(button.dataset.menu, button); }
      });
    });
    $("toolMenu").addEventListener("click", function (event) {
      const button = event.target.closest("[data-action]");
      if (!button) return;
      const action = button.dataset.action;
      closeToolMenu();
      if (action.indexOf("tool:") === 0) { setActiveTool(action.slice(5)); return; }
      if (action.indexOf("frame:") === 0) {
        const parts = action.split(":");
        const height = Number(parts.pop()), width = Number(parts.pop());
        parts.shift();
        addFrame(width, height, parts.join(":"));
        return;
      }
      if (action === "media") openFilePicker();
    });
    document.addEventListener("click", function (event) {
      if (!event.target.closest(".tool-menu") && !event.target.closest(".tool-caret")) closeToolMenu();
    });
    document.querySelectorAll(".frame-preset").forEach(function (button) {
      button.addEventListener("click", function () { addFrame(Number(button.dataset.width), Number(button.dataset.height), button.dataset.name); });
    });
    $("deleteCanvasObjects").addEventListener("click", deleteSelectedCanvasObjects);
    ["objectWidth","objectHeight"].forEach(function (fieldId) {
      $(fieldId).addEventListener("focus", beginHistoryTransaction);
      $(fieldId).addEventListener("blur", commitHistoryTransaction);
      $(fieldId).addEventListener("change", function () {
        const key = fieldId === "objectWidth" ? "width" : "height";
        const value = Math.max(1, Math.min(10000, Math.round(Number($(fieldId).value) || 1)));
        const targets = selectedCanvasObjects().filter(function (item) { return item.type !== "pen"; });
        if (!targets.some(function (item) { return item[key] !== value; })) { commitHistoryTransaction(); return; }
        captureHistory();
        targets.forEach(function (item) { item[key] = value; });
        renderAll();
      });
    });
    $("aspectLock").addEventListener("click", function () { state.locked = !state.locked; renderProperties(); });
    $("preserveRatio").addEventListener("change", function () { state.locked = $("preserveRatio").checked; renderProperties(); });
    ["widthInput","heightInput"].forEach(function (fieldId) {
      $(fieldId).addEventListener("focus", beginHistoryTransaction);
      $(fieldId).addEventListener("blur", commitHistoryTransaction);
      $(fieldId).addEventListener("change", function (event) {
        beginHistoryTransaction();
        setDimension(fieldId === "widthInput" ? "width" : "height", event.target.value);
        commitHistoryTransaction();
      });
    });
    ["brightness","contrast","saturation","temperature"].forEach(function (key) {
      const slider = $(key + "Slider");
      const number = $(key + "Number");
      slider.addEventListener("focus", beginHistoryTransaction);
      slider.addEventListener("pointerdown", beginHistoryTransaction);
      slider.addEventListener("keydown", beginHistoryTransaction);
      slider.addEventListener("input", function (event) { setAdjustment(key, event.target.value); });
      slider.addEventListener("change", commitHistoryTransaction);
      slider.addEventListener("blur", commitHistoryTransaction);
      number.addEventListener("focus", beginHistoryTransaction);
      number.addEventListener("change", function (event) {
        beginHistoryTransaction();
        setAdjustment(key, event.target.value);
        commitHistoryTransaction();
      });
      number.addEventListener("blur", commitHistoryTransaction);
    });
    $("qualitySlider").addEventListener("input", updateOutputSettings);
    $("formatSelect").addEventListener("change", updateOutputSettings);
    $("resetAdjustmentsButton").addEventListener("click", function () {
      applyPatchToTargets(function () { return { brightness: 0, contrast: 0, saturation: 0, temperature: 0 }; });
      renderProperties(); updatePreview(); updateStatus("보정값 초기화됨");
    });
    $("resetAllButton").addEventListener("click", function () { resetSettings("all"); });
    $("applyAllButton").addEventListener("click", applyCurrentToAll);
    $("undoButton").addEventListener("click", undo);
    $("redoButton").addEventListener("click", redo);
    $("projectName").addEventListener("input", function () { updateStatus("프로젝트 이름 변경 중"); });
    $("projectName").addEventListener("change", function () { updateStatus("브라우저에서 작업 중"); });
    document.querySelectorAll(".ratio-pill").forEach(function (button) {
      button.addEventListener("click", function () {
        const pieces = button.dataset.ratio.split(":").map(Number);
        const ratio = pieces[0] / pieces[1];
        const active = currentImage();
        if (!active) return;
        captureHistory();
        state.locked = true;
        $("preserveRatio").checked = true;
        state.selectedIds.map(function (selectedId) { return state.images.find(function (img) { return img.id === selectedId; }); }).filter(Boolean).forEach(function (img) {
          const width = Math.min(img.settings.width, 2400);
          const height = Math.round(width / ratio);
          img.settings.width = width; img.settings.height = height;
        });
        document.querySelectorAll(".ratio-pill").forEach(function (pill) { pill.classList.toggle("active", pill === button); });
        renderProperties(); updatePreview();
      });
    });
    const canvas = $("canvasArea");
    canvas.addEventListener("pointerdown", function (event) {
      if (event.target.closest(".tool-dock, .tool-menu")) return;
      if (event.button === 0 || event.button === 1) startCanvasGesture(event);
    });
    canvas.addEventListener("pointermove", moveCanvasGesture);
    canvas.addEventListener("pointerup", finishCanvasGesture);
    canvas.addEventListener("pointercancel", finishCanvasGesture);
    ["dragenter","dragover"].forEach(function (type) {
      canvas.addEventListener(type, function (event) {
        event.preventDefault();
        dragCounter++;
        canvas.classList.add("dragging");
      });
    });
    canvas.addEventListener("dragleave", function (event) {
      if (!canvas.contains(event.relatedTarget)) { dragCounter = 0; canvas.classList.remove("dragging"); }
    });
    canvas.addEventListener("drop", function (event) {
      event.preventDefault(); dragCounter = 0; canvas.classList.remove("dragging");
      if (event.dataTransfer.files.length) addFiles(event.dataTransfer.files);
    });
    document.addEventListener("dragover", function (event) { event.preventDefault(); });
    document.addEventListener("drop", function (event) {
      if (event.target.closest("#canvasArea")) return;
      if (event.dataTransfer && event.dataTransfer.files.length) { event.preventDefault(); addFiles(event.dataTransfer.files); }
    });
    document.addEventListener("paste", handleClipboardPaste);
    document.addEventListener("keydown", function (event) {
      const isMac = /Mac/.test(navigator.platform);
      const mod = isMac ? event.metaKey : event.ctrlKey;
      const activeElement = document.activeElement;
      const typing = ["INPUT","TEXTAREA","SELECT"].includes(activeElement.tagName);
      const textEditing = activeElement.isContentEditable || activeElement.tagName === "TEXTAREA" ||
        (activeElement.tagName === "INPUT" && !["number","range"].includes(activeElement.type));
      if (event.code === "Space" && !typing) { event.preventDefault(); state.spaceDown = true; $("canvasArea").classList.add("tool-pan"); }
      if (mod && !textEditing && event.key.toLowerCase() === "z") {
        event.preventDefault();
        commitHistoryTransaction();
        if (event.shiftKey) redo(); else undo();
      }
      if (mod && !textEditing && event.key.toLowerCase() === "y") {
        event.preventDefault();
        commitHistoryTransaction();
        redo();
      }
      if (!mod && !typing && !event.repeat) {
        const keyTools = { v:"select", q:"lasso", f:"frame", r:"rect", l:"line", p:"pen", t:"text" };
        if (keyTools[event.key.toLowerCase()]) setActiveTool(keyTools[event.key.toLowerCase()]);
        if (event.shiftKey && event.key.toLowerCase() === "l") setActiveTool("arrow");
        if (event.key.toLowerCase() === "o") setActiveTool("ellipse");
      }
      if (event.key === "Delete" && !typing) {
        if (state.selectedObjectIds.length) deleteSelectedCanvasObjects();
        else if (state.selectedIds.length) removeImages(state.selectedIds.slice());
      }
    });
    document.addEventListener("keyup", function (event) {
      if (event.code === "Space") { state.spaceDown = false; $("canvasArea").classList.remove("tool-pan"); }
    });
  }

  wireEvents();
  setActiveTool("select");
  renderAll();
  fitCanvasToContent();
  updateOutputSettings();
})();
