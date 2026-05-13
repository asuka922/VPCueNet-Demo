(function () {
  const data = window.DEMO_DATA;
  if (!data || !data.sample) throw new Error("DEMO_DATA.sample is missing.");

  const promptGalleryEl = document.getElementById("prompt-gallery");
  
  const gridEls = {
    cleanCue: document.getElementById("clean-cue-grid"),
    mouth: document.getElementById("stress-mouth-grid"),
    frameDrop: document.getElementById("stress-frame-drop-grid"),
    resolution: document.getElementById("stress-resolution-grid"),
    duration: document.getElementById("stress-duration-grid"),
    noise: document.getElementById("stress-noise-grid"),
    dualWeak: document.getElementById("stress-dual-weak-grid"), // 新增双弱网格
  };

  function createAudio(path, label, showLabel = true) {
    const wrapper = document.createElement("div");
    wrapper.className = "inline-audio";
    if (showLabel) {
      const title = document.createElement("span");
      title.className = "inline-audio-label";
      title.textContent = label;
      wrapper.appendChild(title);
    }
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    const source = document.createElement("source");
    source.src = path;
    source.type = "audio/wav";
    audio.appendChild(source);
    wrapper.appendChild(audio);
    return wrapper;
  }

  function createVideo(path, label, showLabel = true) {
    const wrapper = document.createElement("div");
    wrapper.className = "inline-media";
    if (showLabel) {
      const title = document.createElement("span");
      title.className = "inline-audio-label";
      title.textContent = label;
      wrapper.appendChild(title);
    }
    const video = document.createElement("video");
    video.className = "stress-video";
    video.controls = true;
    video.preload = "metadata";
    video.src = path;
    wrapper.appendChild(video);
    return wrapper;
  }

  function createPromptCard(speaker) {
    const card = document.createElement("article");
    card.className = "prompt-card";
    const header = document.createElement("div");
    header.className = "prompt-card-head";
    header.innerHTML = `
      <div><p class="block-title">${speaker.label}</p><h3>${speaker.title}</h3></div>
      <span class="speaker-chip">${speaker.shortLabel}</span>
    `;
    const media = document.createElement("video");
    media.className = "prompt-video";
    media.controls = true;
    media.preload = "metadata";
    media.src = speaker.videoPath;
    const promptList = document.createElement("div");
    promptList.className = "prompt-list";
    const audioBlock = document.createElement("div");
    audioBlock.className = "prompt-item";
    audioBlock.append(createAudio(speaker.cleanPath, "Clean Target Reference"), createAudio(speaker.prePath, "Pre-enrollment Cue"));
    promptList.append(audioBlock);
    card.append(header, media, promptList);
    return card;
  }

  function renderPromptGallery(sample) {
    promptGalleryEl.innerHTML = "";
    sample.speakers.forEach(speaker => promptGalleryEl.appendChild(createPromptCard(speaker)));

    // 新增：在末尾添加横跨两列的 Mixture 播放器
    const mixtureBlock = document.createElement("div");
    mixtureBlock.style.gridColumn = "1 / -1"; // 跨满所有列
    mixtureBlock.style.padding = "16px 20px";
    mixtureBlock.style.border = "1px solid var(--line)";
    mixtureBlock.style.borderRadius = "16px";
    mixtureBlock.style.backgroundColor = "var(--surface-soft)";
    mixtureBlock.style.display = "flex";
    mixtureBlock.style.alignItems = "center";
    mixtureBlock.style.justifyContent = "space-between";
    mixtureBlock.style.gap = "20px";

    mixtureBlock.innerHTML = `
      <div>
        <h3 style="margin: 0; font-size: 1.1rem;">Input Mixture</h3>
        <p style="margin: 4px 0 0; font-size: 0.9rem; color: var(--muted);">The blended audio of both speakers used for all separation tasks below.</p>
      </div>
    `;
    
    // 获取 Mixture 路径并添加播放器
    const mixAudioWrapper = createAudio(sample.references.mixture.path, "", false);
    mixAudioWrapper.style.width = "100%";
    mixAudioWrapper.style.maxWidth = "500px";
    mixtureBlock.appendChild(mixAudioWrapper);

    promptGalleryEl.appendChild(mixtureBlock);
  }

  function createHeaderCell(label, extraClass = "") {
    const cell = document.createElement("div");
    cell.className = `matrix-header-cell${extraClass ? " " + extraClass : ""}`;
    cell.innerHTML = label; // 允许 HTML 标签换行
    return cell;
  }

  function createAudioCell(path, label, rowTag, showLabel = true, extraClass = "") {
    const cell = document.createElement("div");
    cell.className = `matrix-row matrix-audio-cell${extraClass ? " " + extraClass : ""}`;
    cell.appendChild(createAudio(path, showLabel ? `${rowTag} · ${label}` : label, showLabel));
    return cell;
  }

  // ============== 调整后的 7x5 双弱矩阵渲染器 ==============
  function renderDualWeakMatrix(gridEl, matrixData) {
    if (!gridEl || !matrixData) return;
    gridEl.innerHTML = "";
    
    // 设置 CSS 网格列宽
    gridEl.style.gridTemplateColumns = `minmax(220px, 240px) repeat(${matrixData.preCols.length}, minmax(260px, 1fr))`;

    // ================= 第一步：先渲染全局 CUE-FREE 基线行 (现在它是第一行) =================
    const cueFreeRow = document.createElement("div");
    cueFreeRow.style.gridColumn = "1 / -1"; // 横跨所有列
    cueFreeRow.style.display = "flex";
    cueFreeRow.style.alignItems = "center";
    cueFreeRow.style.padding = "14px 12px";
    cueFreeRow.style.backgroundColor = "#fff9e6"; // 淡淡的黄色强调色
    cueFreeRow.style.borderBottom = "1px solid var(--line)";
    cueFreeRow.style.gap = "24px";
    
    const cueFreeLabel = document.createElement("div");
    cueFreeLabel.style.width = "220px";
    cueFreeLabel.style.textAlign = "center";
    cueFreeLabel.style.flexShrink = "0";
    cueFreeLabel.innerHTML = `<span class="prompt-cell-value" style="color: #b08200;">Cue-Free Baseline<br/><span style="font-size:0.8em; font-weight:normal; color:var(--muted);">(SepFormer, No Cues)</span></span>`;
    
    const cueFreeAudioWrapper = document.createElement("div");
    cueFreeAudioWrapper.style.flexGrow = "1";
    cueFreeAudioWrapper.style.maxWidth = "300px";
    // 从 demo-data.js 中动态读取路径
    const cueFreeAudioPath = matrixData.cueFreePath || "";
    cueFreeAudioWrapper.appendChild(createAudio(cueFreeAudioPath, "", false));
    
    cueFreeRow.appendChild(cueFreeLabel);
    cueFreeRow.appendChild(cueFreeAudioWrapper);
    gridEl.appendChild(cueFreeRow);
    // ==============================================================================

    // ================= 第二步：再渲染表头 (现在它是第二行) =================
    gridEl.appendChild(createHeaderCell("Visual (Row) \\ Pre (Col)", "stress-sticky-firstcol"));
    matrixData.preCols.forEach(col => gridEl.appendChild(createHeaderCell(col.label)));

    // ================= 第三步：渲染 Reference Input 展示行 (现在它是第三行) =================
    const preLabelCell = document.createElement("div");
    preLabelCell.className = "matrix-row stress-pre-label-cell stress-sticky-firstcol";
    preLabelCell.innerHTML = `<span class="prompt-cell-value">Reference Input<br/><span style="font-size:0.8em;color:var(--muted)">Pre-enrollment</span></span>`;
    gridEl.appendChild(preLabelCell);

    matrixData.preCols.forEach(col => {
      gridEl.appendChild(createAudioCell(col.path, "Ref", "Ref", false, "stress-pre-audio-cell"));
    });

    // Row 3-9: 视觉退化行 + 交叉分离结果 (只保留 VPCueNet)
    matrixData.visRows.forEach(row => {
      // 第一列：视觉参考输入
      const videoCell = document.createElement("div");
      videoCell.className = "matrix-row stress-model-cell stress-sticky-firstcol";
      videoCell.style.display = "flex";
      videoCell.style.flexDirection = "column";
      videoCell.style.gap = "10px";
      videoCell.style.padding = "14px";
      videoCell.innerHTML = `<span class="prompt-cell-value">${row.label}</span>`;
      videoCell.appendChild(createVideo(row.path, "", false));
      gridEl.appendChild(videoCell);

      // 第 2-6 列：仅展示 Ours 模型结果
      matrixData.preCols.forEach(col => {
        const cell = document.createElement("div");
        cell.className = "matrix-row matrix-audio-cell stress-sample-cell";
        cell.style.display = "flex";
        cell.style.flexDirection = "column";
        cell.style.alignItems = "center"; // 居中显示，因为只剩一个了
        cell.style.justifyContent = "center";

        // 自动拼装路径
        const oursPath = `${matrixData.basePath}/vpcuenet/${row.id}_${col.id}.wav`;
        cell.appendChild(createAudio(oursPath, "Ours: VPCueNet"));
        gridEl.appendChild(cell);
      });
    });
  }

  // 旧的单线索网格渲染器 (保留)
  function renderStressGrid(gridEl, group) {
    if (!gridEl || !group) return;
    gridEl.innerHTML = "";
    gridEl.style.gridTemplateColumns = `minmax(180px, 220px) repeat(${group.conditions.length}, minmax(210px, 1fr))`;

    if (group.sampleRow && group.sampleRow.items && group.sampleRow.items.length) {
      const preLabelCell = document.createElement("div");
      preLabelCell.className = "matrix-row stress-pre-label-cell stress-sticky-firstcol";
      preLabelCell.innerHTML = `<span class="prompt-cell-value">${group.sampleRow.label}</span>`;
      gridEl.appendChild(preLabelCell);

      group.sampleRow.items.forEach((sample, idx) => {
        const cell = document.createElement("div");
        cell.className = "matrix-row matrix-audio-cell stress-sample-cell";
        if (group.sampleRow.type === "video") cell.appendChild(createVideo(sample.path, group.conditions[idx], false));
        else cell.appendChild(createAudio(sample.path, group.conditions[idx], false));
        gridEl.appendChild(cell);
      });
    } else if (group.prePromptAudios && group.prePromptAudios.length) {
      const preLabelCell = document.createElement("div");
      preLabelCell.className = "matrix-row stress-pre-label-cell stress-sticky-firstcol";
      preLabelCell.innerHTML = `<span class="prompt-cell-value">${group.prePromptLabel || "Stressed Pre"}</span>`;
      gridEl.appendChild(preLabelCell);

      group.prePromptAudios.forEach((path) => {
        gridEl.appendChild(createAudioCell(path, "", "", false, "stress-pre-audio-cell"));
      });
    }

    gridEl.appendChild(createHeaderCell("Model", "stress-sticky-firstcol"));
    group.conditions.forEach(cond => gridEl.appendChild(createHeaderCell(cond)));

    group.rows.forEach(row => {
      const cell = document.createElement("div");
      cell.className = "matrix-row stress-model-cell stress-sticky-firstcol";
      cell.innerHTML = `<span class="prompt-cell-value">${row.label}</span>`;
      gridEl.appendChild(cell);

      row.outputs.forEach((path, idx) => {
        gridEl.appendChild(createAudioCell(path, group.conditions[idx], row.label, false));
      });
    });
  }

  function render() {
    renderPromptGallery(data.sample);
    if (data.sample.cleanCueGroup) renderStressGrid(gridEls.cleanCue, data.sample.cleanCueGroup);

    const stressGroups = data.sample.stressGroups || [];
    stressGroups.forEach(group => {
      if (group.id === "stress-mouth-grid") renderStressGrid(gridEls.mouth, group);
      else if (group.id === "stress-frame-drop-grid") renderStressGrid(gridEls.frameDrop, group);
      else if (group.id === "stress-resolution-grid") renderStressGrid(gridEls.resolution, group);
      else if (group.id === "stress-duration-grid") renderStressGrid(gridEls.duration, group);
      else if (group.id === "stress-noise-grid") renderStressGrid(gridEls.noise, group);
    });

    // 渲染 7x5 双弱矩阵
    if (data.sample.dualWeakMatrix) {
      renderDualWeakMatrix(gridEls.dualWeak, data.sample.dualWeakMatrix);
    }
  }

  render();
})();