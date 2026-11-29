import { PRODUCTS } from '../experience.js';
import { readHistory, statusLabel } from '../history.js';
import { label } from '../data.js';
import { runnerCount, solutionRunnable } from '../live/index.js';
import { LIVE_PRODUCTS } from '../live/product-session.js';
import { loadCredentials } from '../settings.js';
import { html, icon, mountPage } from '../ui.js';
import { CATEGORY_BUSINESS, casesFor } from '../positioning.js';

export function experienceChips(reg, sol) {
  const modes = sol.experience?.modes || [];
  const chips = [];
  if (modes.includes('replay')) chips.push({ label: label(reg.labels.modes, 'replay'), cls: 'accent' });
  if (solutionRunnable(reg, sol)) chips.push({ label: '网页真跑', cls: 'cloud' });
  if (modes.includes('local-run')) chips.push({ label: label(reg.labels.modes, 'local-run'), cls: '' });
  return chips;
}

export const categoryIcon = (cat) => icon(['camera','glasses','toy','chip','bot','headphones','mic','watch','arm'][Number(cat.no) - 1] || 'chip');

function card(reg, cat) {
  const projects = casesFor(cat.id);
  return html`<a class="cat-card" href="#/c/${cat.id}">
    <div class="row1">
      <span class="cat-emoji" aria-hidden="true">${categoryIcon(cat)}</span>
      <div class="names"><small>${cat.no} · 商业化方向</small><h3>${cat.name}</h3></div>
      <span class="card-arrow" aria-hidden="true">${icon('arrow')}</span>
    </div>
    <p class="scene">${CATEGORY_BUSINESS[cat.id] || cat.scenes || ''}</p>
    <div class="chips"><span class="chip">${projects.length} 个项目精选</span><span class="chip accent">商业产品 / 开发者项目</span></div>
  </a>`;
}

export function savedStacks(reg) {
  return [...reg.stacks.values()].filter((s) => loadCredentials(s.id));
}

export function modeBanner(reg) {
  const saved = savedStacks(reg);
  const n = runnerCount() + LIVE_PRODUCTS.filter((item) => item.kind !== 'link').length;
  if (saved.length) {
    return html`<div class="mode-banner live">${icon('key')}<div><strong>已填 ${saved.map((s) => s.name).join('、')} 的 Key</strong>
      <p>${n} 个玩法可以在浏览器里直接真跑：请求直发官方接入点，按你的账单计费。也可以进入<a href="#/session">看说体验</a>对着摄像头或屏幕连续对话。<a href="#/me">管理 Key</a></p></div></div>`;
  }
  return html`<div class="mode-banner">${icon('info')}<div><strong>先看免费样本，再决定是否填 Key</strong>
    <p>全部 9 个品类均内置预先保存的免费回放，不调用模型、不产生费用。想用自己的素材真跑或测实时对话，可在「我的」填写百炼 Key（仅保存在本机浏览器）。<a href="#/me">查看设置与离线缓存</a></p></div></div>`;
}

export const dataNote = (reg) => `方案注册表 · demo 标准 v${reg.standard}`;

export function renderHome(view, reg) {
  document.title = '体验中心 · Bringup';
  const saved = savedStacks(reg).length > 0;
  const recent = readHistory().records.slice(0, 3);
  mountPage(view, html`
    <header class="app-top"><span class="eyebrow">BRINGUP · 探索 · 把玩 · 算账</span>
      <a class="chip ${saved ? 'ok' : 'accent'}" href="#/me"><i aria-hidden="true"></i>${saved ? '已填 Key' : '免费样本'}</a></header>
    <section class="intro home-intro">
      <h1>从一次体验开始。</h1>
      <p>一张照片，一段录音。先看免费样本里 AI 能做什么，再换上自己的素材与开发板验证。</p>
    </section>
    <section class="featured-grid" aria-label="精选体验">${Object.entries(PRODUCTS).map(([id,p],i)=>html`<a class="featured-card ${i ? 'recorder' : 'vision'}" href="#/s/${id}/default">
      <div class="feature-heading"><span class="feature-art" aria-hidden="true">${icon(i ? 'mic' : 'glasses')}</span><span><span class="eyebrow">${i ? 'AUDIO → NOTES' : 'IMAGE → ANSWER'}</span><h2>${p.title}</h2></span><span class="card-arrow" aria-hidden="true">${icon('arrow')}</span></div>
      <p>${i ? '录下讨论，生成带原句回溯的要点与待办。' : '拍下眼前，识别、翻译并标出不确定项。'}</p>
      ${i ? html`<div class="feature-preview audio-preview" aria-hidden="true"><div class="audio-sample"><span class="sample-play">${icon('play')}</span><span class="sample-wave">${Array.from({length:28},()=>html`<i></i>`)}</span><span class="sample-time">WAV</span></div><div class="note-sample"><span class="note-label">${icon('file')}会议纪要</span><span class="note-line"></span><span class="note-line short"></span><span class="note-tags"><b>要点</b><b>决定</b><b>待办</b></span></div></div>`
        : html`<div class="feature-preview image-preview" aria-hidden="true"><img src="${new URL('assets/02-ai-glasses.bailian/samples/dish.jpg',reg.root).href}" alt="" width="640" height="480"><span class="image-frame"></span><span class="preview-caption">示例照片<span>看见 · 理解</span></span></div>`}
      <span class="feature-link"><span>开始体验 <span class="feature-free">免费样本</span></span>${icon('arrow')}</span></a>`)}</section>
    ${recent.length ? html`<section class="section"><div class="section-title"><h2>最近体验</h2><a href="#/me">查看历史</a></div><div class="panel">${recent.map(r=>html`<a class="history-preview" href="#/me?history=${encodeURIComponent(r.id)}"><span><strong>${PRODUCTS[r.trace.solution]?.title || r.trace.title}</strong><small>${new Date(r.trace.ran_at).toLocaleString('zh-CN')}</small></span><span class="chip">${statusLabel(r.trace)}</span></a>`)}</div></section>` : ''}
    <section class="workspace-links" aria-label="继续验证">
      <a class="panel" href="#/hardware"><span class="workspace-icon">${icon('chip')}</span><span><strong>把能力做进硬件</strong><p>3 条 ESP32 参考设计与 BOM 预算</p></span>${icon('arrow')}</a>
      <a class="panel" href="#/cost-lab"><span class="workspace-icon">${icon('chart')}</span><span><strong>核对每次调用成本</strong><p>用自有单价与运行记录核对账单</p></span>${icon('arrow')}</a>
      <a class="panel" href="#/lab"><span class="workspace-icon">${icon('code')}</span><span><strong>开发者能力实验室</strong><p>免 Key 演练 CLI、媒体证据与任务编排</p></span>${icon('arrow')}</a>
      <a class="panel" href="#/session"><span class="workspace-icon">${icon('glasses')}</span><span><strong>实时看说会话（BYOK）</strong><p>开摄像头/屏幕连续对话与主动监视</p></span>${icon('arrow')}</a>
    </section>
    <section class="section panel">
      <p class="eyebrow">REALTIME SUITE / 实时多模态硬件模拟</p>
      <h2>一把百炼 Key，试跑四类实时交互终端。</h2>
      <p>支持接通摄像头或共享屏幕连续语音对话（含插话打断、最多两路画面/声音主动监视、到点提醒、中英双语切换与本机多记忆库），同一把 Key 也可直接体验玩具动作、桌宠表情日记与耳机实时同传。</p>
      <div class="btn-row">
        <a class="primary-action" href="#/session">打开实时看说</a>
        <a class="secondary-action" href="#/live/toy">AI 玩具</a>
        <a class="secondary-action" href="#/live/pet">桌面宠物</a>
        <a class="secondary-action" href="#/live/earphone">同传耳机</a>
      </div>
    </section>
    ${modeBanner(reg)}
    <section class="section">
      <div class="section-title"><h2>商业化品类 <small>${reg.categories.length}</small></h2><small>代表项目筛选 · 方案回放 · 成本与合规</small></div>
      <div class="cat-list">${reg.categories.map((c) => card(reg, c))}</div>
    </section>
    <p class="footnote">
      数据：<a href="${reg.repo.url || 'https://github.com/smile-xuc/bringup'}" rel="noopener">smile-xuc/bringup</a> · ${dataNote(reg)}<br>
      免费样本不产生费用；真实调用费用以服务商账单为准 · <a href="../open-source.html">139+ 开源雷达</a>
    </p>`);
}
