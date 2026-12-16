(() => {
  const scenes = {
    adas: {
      title: "ADAS 接管提示",
      glance: 1.6, load: "中", path: "仪表告警优先 → 中控降级动画 → 语音仅复述不可抢占",
      glanceClass: "ok",
      cards: [
        ["进入", "Hands-off 超时触发接管请求"],
        ["红线", "连续视线离开目标 ≤2.0s（示意）"],
        ["异常", "驾驶员无响应 → 缓刹/风险减缓链路（示意，非实车标定）"],
      ],
      chips: [["good","告警不可被娱乐语音打断"],["good","主路径落在仪表"],["bad","中控大动画需降级"]],
    },
    voice: {
      title: "语音多模态打断",
      glance: 0.8, load: "低-中", path: "聆听灯 → NLU 意图 → 冲突仲裁（驾驶告警 > 导航 > 娱乐）",
      glanceClass: "ok",
      cards: [
        ["进入", "Wake word / 按键唤起"],
        ["红线", "不可抢占紧急告警播报"],
        ["异常", "弱网：本地兜底话术 + 延迟提示"],
      ],
      chips: [["good","优先级仲裁表可测"],["bad","长对话易抬升认知负荷"],["good","可一键静音"]],
    },
    tunnel: {
      title: "夜间隧道降亮",
      glance: 1.1, load: "低", path: "光感/地图隧道段 → 主题亮度曲线 → HUD/仪表同步",
      glanceClass: "ok",
      cards: [
        ["进入", "环境光照阈值或地图隧道"],
        ["红线", "亮度跳变不可眩目"],
        ["异常", "传感器失效 → 保持上一稳定亮度"],
      ],
      chips: [["good","冷白数据仍可读"],["good","告警红保留对比"],["bad","动画过炫会分心"]],
    },
    hvac: {
      title: "盲操空调",
      glance: 2.4, load: "中-高", path: "实体键/方向盘控 → 语音确认 → 中控弱反馈",
      glanceClass: "alert",
      cards: [
        ["进入", "方向盘右侧滚轮/实体键"],
        ["红线", "连续视线离开 >2.0s → 不合格（示意）"],
        ["异常", "误触相邻多媒体键 → 需防呆间距与确认"],
      ],
      chips: [["bad","纯触屏深层菜单超红线"],["good","实体键降低视线离开"],["bad","无语音反馈时确认成本高"]],
    },
  };

  const sceneBtns = document.querySelectorAll("#bench .scene");
  const titleEl = document.querySelector("#bench-title");
  const glanceEl = document.querySelector("#m-glance");
  const loadEl = document.querySelector("#m-load");
  const pathEl = document.querySelector("#m-path");
  const cardsEl = document.querySelector("#bench-cards");
  const chipsEl = document.querySelector("#bench-chips");

  function render(key) {
    const s = scenes[key];
    if (!s) return;
    sceneBtns.forEach(b => b.classList.toggle("active", b.dataset.scene === key));
    titleEl.textContent = s.title;
    glanceEl.textContent = s.glance.toFixed(1) + "s";
    glanceEl.className = "val " + s.glanceClass;
    loadEl.textContent = s.load;
    loadEl.className = "val";
    pathEl.textContent = s.path;
    cardsEl.innerHTML = s.cards.map(([h,p]) => '<div class="card"><h3>'+h+'</h3><p>'+p+'</p></div>').join("");
    chipsEl.innerHTML = s.chips.map(([c,t]) => '<span class="chip '+c+'">'+t+'</span>').join("");
  }
  sceneBtns.forEach(b => b.addEventListener("click", () => render(b.dataset.scene)));
  render("adas");

  const branches = {
    normal: "正常：脱敏帧 → 拆屏 Agent → 人因 Eval → StateGraph → 知识库入库。人工只抽检失败案例与驾驶确认流。",
    timeout: "超时：保留 checkpoint；本地规则引擎先出红线结果；远程模型恢复后只补语义标签；报告标「部分自动」。",
    reject: "退回：人因员一票否决；只重跑被退回段；写入审计（人/红线/版本）；禁止静默覆盖旧条目。",
  };
  const bTabs = document.querySelectorAll("#branches .branch-tabs button");
  const bOut = document.querySelector("#branch-copy");
  bTabs.forEach(btn => btn.addEventListener("click", () => {
    bTabs.forEach(x => x.classList.toggle("active", x === btn));
    bOut.textContent = branches[btn.dataset.branch];
  }));

  // asset fallback
  function applyAssets() {
    if (!window.ASSET_DATA) return;
    document.querySelectorAll("img[data-asset]").forEach(img => {
      const k = img.getAttribute("data-asset");
      if (window.ASSET_DATA[k]) {
        img.onerror = null;
        img.src = window.ASSET_DATA[k];
      }
    });
  }
  document.querySelectorAll("img[data-asset]").forEach(img => {
    img.addEventListener("error", () => {
      const k = img.getAttribute("data-asset");
      if (window.ASSET_DATA && window.ASSET_DATA[k]) img.src = window.ASSET_DATA[k];
    });
  });
  setTimeout(applyAssets, 50);
  setTimeout(applyAssets, 400);
})();
