/* Зимние и летние сборы (любая точка Земли, отели, бюджет, выбор игроков) + турниры межсезонья с приглашениями */

export interface CampsClientHelpers {
  api: (path: string, body?: any, method?: string) => Promise<any>;
  act: (fn: () => Promise<any>, okMsg?: string) => Promise<any>;
  e: (s: any) => string;
  fmtD: (iso: string) => string;
  teamLogo: (id: string) => string;
  teamName: (id: string) => string;
  toast?: (msg: string, isErr?: boolean) => void;
  getTeams?: () => any[];
}

declare global {
  interface Window {
    __RPL_CAMPS__?: {
      renderClubCampsTab: (
        cb: HTMLElement,
        clubData: any,
        onRefreshClub: () => void,
        helpers: CampsClientHelpers
      ) => Promise<void>;
      renderAdminTournamentsTab: (
        ab: HTMLElement,
        helpers: CampsClientHelpers & { refreshAdmin: () => void }
      ) => Promise<void>;
      renderPublicTournamentsPage: (
        app: HTMLElement,
        preselectId: string | undefined,
        helpers: CampsClientHelpers
      ) => Promise<void>;
    };
  }
}

function esc(s: any): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtEur(n: any): string {
  const num = Math.round(Number(n || 0));
  return num < 0
    ? `-€${Math.abs(num).toLocaleString("ru-RU")}`
    : `€${num.toLocaleString("ru-RU")}`;
}

function fmtDateRu(iso: string): string {
  const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}.${m[2]}.${m[1]}` : String(iso || "");
}

function addDaysIso(iso: string, delta: number): string {
  const ms = Date.parse(`${iso}T00:00:00Z`);
  if (!Number.isFinite(ms)) return iso;
  return new Date(ms + delta * 86400000).toISOString().slice(0, 10);
}

function ensureCampsStyles() {
  if (typeof document === "undefined") return;
  let st = document.getElementById("rpl_camps_styles") as HTMLStyleElement | null;
  if (!st) {
    st = document.createElement("style");
    st.id = "rpl_camps_styles";
    document.head.appendChild(st);
  }
  st.textContent = `
    .cmp-wrap{display:flex;flex-direction:column;gap:16px;font-variant-numeric:tabular-nums}
    .cmp-hero{
      background:linear-gradient(135deg,#0d2f21 0%,#154732 60%,#0f3827 100%);
      color:#fff;
      border-radius:12px;
      padding:20px 22px;
      border:1px solid #1d6442;
      display:flex;
      flex-wrap:wrap;
      align-items:center;
      justify-content:space-between;
      gap:16px;
    }
    .cmp-hero-eyebrow{font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#a7d7b8;margin-bottom:4px}
    .cmp-hero-title{font:700 20px Unbounded,sans-serif;margin:0 0 6px;color:#fff}
    .cmp-hero-sub{font-size:13px;color:#d6e8dc;line-height:1.5;max-width:66ch}
    .cmp-kpis{display:flex;gap:10px;flex-wrap:wrap;align-items:stretch}
    .cmp-kpi{
      background:rgba(255,255,255,0.09);
      border:1px solid rgba(255,255,255,0.18);
      border-radius:10px;
      padding:10px 14px;
      min-width:130px;
    }
    .cmp-kpi-lbl{font-size:11px;color:#bdd8c6;font-weight:500}
    .cmp-kpi-val{font:700 16px Unbounded,sans-serif;color:#f0c419;margin-top:3px}
    .cmp-section{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:18px}
    .cmp-sec-hdr{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}
    .cmp-sec-title{font:700 16px Onest,sans-serif;color:var(--deep);margin:0}
    .cmp-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
    .cmp-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
    @media(max-width:860px){.cmp-grid-2,.cmp-grid-3{grid-template-columns:minmax(0,1fr)}}
    .cmp-invite-card{
      border:1px solid #d97706;
      background:#fffdf5;
      border-radius:10px;
      padding:15px 16px;
      display:flex;
      flex-direction:column;
      gap:10px;
    }
    .cmp-invite-card.accepted{border-color:#86efac;background:#f7fdf9}
    .cmp-invite-card.declined{border-color:var(--line);background:#f8faf9;opacity:.85}
    .cmp-camp-card{
      border:1px solid var(--line);
      background:#fff;
      border-radius:10px;
      padding:14px 16px;
      display:flex;
      flex-direction:column;
      gap:10px;
    }
    .cmp-meta-line{font-size:12.5px;color:var(--muted);display:flex;flex-wrap:wrap;gap:6px;align-items:center}
    .cmp-dest-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:8px;max-height:280px;overflow:auto;padding:2px}
    .cmp-dest-btn{
      text-align:left;
      background:#fff;
      border:1px solid var(--line);
      border-radius:8px;
      padding:10px 11px;
      cursor:pointer;
      transition:border-color .15s,background .15s;
      display:flex;
      flex-direction:column;
      gap:3px;
    }
    .cmp-dest-btn:hover{border-color:var(--green);background:#f7fbf8}
    .cmp-dest-btn.on{border-color:var(--deep);border-width:2px;background:#eef7f1}
    .cmp-opt-list{display:flex;flex-direction:column;gap:7px}
    .cmp-opt-row{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:10px;
      padding:10px 12px;
      border:1px solid var(--line);
      border-radius:8px;
      background:#fff;
      cursor:pointer;
      text-align:left;
      width:100%;
    }
    .cmp-opt-row:hover:not(:disabled){border-color:var(--green);background:#f9fcfa}
    .cmp-opt-row.on{border-color:var(--deep);border-width:2px;background:#eef7f1}
    .cmp-opt-row:disabled{opacity:.5;cursor:not-allowed;background:#f4f5f6}
    .cmp-roster-grid{
      display:grid;
      grid-template-columns:repeat(auto-fill,minmax(220px,1fr));
      gap:6px;
      max-height:300px;
      overflow:auto;
      padding:8px;
      border:1px solid var(--line);
      border-radius:8px;
      background:#f8fbf9;
    }
    .cmp-player-chk{
      display:flex;
      align-items:center;
      gap:8px;
      padding:7px 9px;
      background:#fff;
      border:1px solid var(--line);
      border-radius:7px;
      cursor:pointer;
      font-size:13px;
    }
    .cmp-player-chk.off{opacity:.68;background:#f4f6f5}
    .cmp-player-chk input{width:auto;margin:0;flex-shrink:0}
    .cmp-ledger{
      background:#f4f8f5;
      border:1px solid var(--line);
      border-radius:10px;
      padding:14px 16px;
      display:flex;
      flex-direction:column;
      gap:8px;
    }
    .cmp-ledger-row{display:flex;justify-content:space-between;gap:12px;font-size:13.5px}
    .cmp-ledger-total{display:flex;justify-content:space-between;gap:12px;font:700 17px Unbounded,sans-serif;color:var(--deep);padding-top:8px;border-top:1px solid var(--line)}
    .cmp-seg{display:inline-flex;gap:4px;background:#edf2ee;padding:4px;border-radius:8px;flex-wrap:wrap}
    .cmp-seg button{border:0;background:transparent;padding:6px 12px;border-radius:6px;font-size:13px;font-weight:600;color:var(--muted);cursor:pointer;white-space:nowrap}
    .cmp-seg button.on{background:#fff;color:var(--deep);box-shadow:0 1px 3px rgba(0,0,0,0.08)}
    .cmp-modal-bg{position:fixed;inset:0;background:rgba(13,47,33,0.56);z-index:80;display:flex;align-items:center;justify-content:center;padding:14px}
    .cmp-modal{background:#fff;border-radius:12px;border:1px solid var(--line);max-width:860px;width:100%;max-height:90vh;overflow:auto;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,0.25)}
  `;
}

const FOCUS_LABELS: Record<string, string> = {
  fitness: "Фундамент физики и выносливости",
  tactics: "Тактика, прессинг и игровые связки",
  recovery: "Восстановление и реабилитация",
  acclimatization: "Акклиматизация / среднегорье",
};

const CAMP_STATUS_LABELS: Record<string, { text: string; color: string }> = {
  planned: { text: "Запланирован", color: "#0369a1" },
  active: { text: "Идёт сейчас", color: "#15803d" },
  completed: { text: "Завершён", color: "#475569" },
  cancelled: { text: "Отменён", color: "#b91c1c" },
};

async function renderClubCampsTab(
  cb: HTMLElement,
  clubData: any,
  onRefreshClub: () => void,
  helpers: CampsClientHelpers
) {
  ensureCampsStyles();
  const tid = clubData?.team?.id;
  const withT = (obj: any = {}) => (tid ? { ...obj, teamId: tid } : obj);
  const queryTid = tid ? `?teamId=${encodeURIComponent(tid)}` : "";

  cb.innerHTML = `<div class="panel">Загружаем сборы и приглашения на турниры...</div>`;
  let data: any;
  try {
    data = await helpers.api("/club/camps" + queryTid);
  } catch (err: any) {
    cb.innerHTML = `<div class="panel warn">${esc(err?.message || "Не удалось загрузить сборы")}</div>`;
    return;
  }

  const roster: any[] = data.roster || [];
  const destinations: any[] = data.destinations || [];
  const camps: any[] = data.camps || [];
  const tournaments: any[] = data.tournaments || [];
  const teamInfo = data.team || {};
  const defaultGameDate = String(data.gameDate || "2026-12-15");

  // Default winter dates (mid-Jan) or summer dates (late Jun)
  const defaultWinterStart = defaultGameDate > "2027-01-10" ? defaultGameDate : "2027-01-12";
  const defaultSummerStart = "2027-06-22";

  const state = {
    campType: "winter" as "winter" | "summer",
    placeMode: "preset" as "preset" | "custom",
    presetId: destinations[0]?.id || "tr_belek",
    customCountry: "ОАЭ",
    customCity: "Рас-эль-Хайма",
    customRegion: "Ближний Восток",
    regionFilter: "all",
    startDate: defaultWinterStart,
    endDate: addDaysIso(defaultWinterStart, 12),
    transport: "flight_regular",
    hotelTier: "business_4",
    hotelName: "",
    pitchTier: "pro_complex",
    cateringTier: "sport_buffet",
    medicalTier: "physio_pro",
    focus: "fitness",
    staffCount: Number(data.staffCount || 8),
    title: "",
    note: "",
    playerSearch: "",
    selectedPlayerIds: new Set<string>(
      roster.filter((p) => p.available).map((p) => p.id)
    ),
    quote: null as any,
    quoteError: "",
  };

  if (!state.selectedPlayerIds.size && roster.length) {
    roster.forEach((p) => state.selectedPlayerIds.add(p.id));
  }

  const pendingInvites = tournaments.filter((t) => t.invitation?.status === "pending");
  const activeCampsCount = camps.filter((c) => c.status !== "cancelled").length;

  cb.innerHTML = `
    <div class="cmp-wrap">
      <div class="cmp-hero">
        <div>
          <div class="cmp-hero-eyebrow">Межсезонье · Зимние и летние сборы и турниры</div>
          <h2 class="cmp-hero-title">Сборы в любой точке Земли и турниры пауз</h2>
          <div class="cmp-hero-sub">
            Планируйте один или несколько выездов: выбирайте страну, город, даты, отель, перелёт и точный состав игроков.
            Принимайте или отклоняйте приглашения администрации на зимние и летние турниры.
          </div>
        </div>
        <div class="cmp-kpis">
          <div class="cmp-kpi">
            <div class="cmp-kpi-lbl">Баланс клуба</div>
            <div class="cmp-kpi-val">${esc(teamInfo.formattedBudget || fmtEur(teamInfo.budget))}</div>
          </div>
          <div class="cmp-kpi">
            <div class="cmp-kpi-lbl">Сборов оформлено</div>
            <div class="cmp-kpi-val">${activeCampsCount}</div>
          </div>
          <div class="cmp-kpi">
            <div class="cmp-kpi-lbl">Приглашения</div>
            <div class="cmp-kpi-val">${pendingInvites.length}</div>
          </div>
        </div>
      </div>

      ${tournaments.length ? `
      <div class="cmp-section" id="cmp_tournaments_sec">
        <div class="cmp-sec-hdr">
          <h3 class="cmp-sec-title">Приглашения и участие в зимних / летних турнирах (${tournaments.length})</h3>
          <span class="muted small">Клуб самостоятельно решает участвовать или отказаться · перелёт и проживание оплачиваются отдельно</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${tournaments.map((trn) => {
            const inv = trn.invitation || {};
            const st = inv.status || "pending";
            const stText = st === "accepted" ? "Участие подтверждено" : st === "declined" ? "Вы отказались" : "Ожидает решения клуба";
            const stColor = st === "accepted" ? "#15803d" : st === "declined" ? "#64748b" : "#b45309";
            const cardCls = st === "accepted" ? "accepted" : st === "declined" ? "declined" : "";
            return `
              <div class="cmp-invite-card ${cardCls}">
                <div class="row sp" style="flex-wrap:wrap;gap:10px;align-items:flex-start">
                  <div>
                    <div class="cmp-meta-line" style="margin-bottom:4px">
                      <span>${trn.pauseType === "winter" ? "❄️ Зимний турнир" : "☀️ Летний турнир"}</span>
                      <span aria-hidden="true">·</span>
                      <span>${esc(trn.country)}, г. ${esc(trn.city)}</span>
                      <span aria-hidden="true">·</span>
                      <span>${fmtDateRu(trn.startDate)} — ${fmtDateRu(trn.endDate)}</span>
                      <span aria-hidden="true">·</span>
                      <span style="font-weight:700;color:${stColor}">${stText}</span>
                    </div>
                    <div style="font:700 17px Onest,sans-serif;color:var(--deep)">${esc(trn.name)}</div>
                    <div class="muted small" style="margin-top:3px">
                      Арена: ${esc(trn.stadium)} · Дистанция от базы: ~${Number(trn.previewTravel?.distKm || 0).toLocaleString("ru-RU")} км (${trn.previewTravel?.nights || 3} ноч.)
                      ${trn.prizePool > 0 ? ` · Призовой фонд: <b>${fmtEur(trn.prizePool)}</b>` : ""}
                    </div>
                    ${trn.description ? `<div class="small" style="margin-top:4px;color:var(--ink)">${esc(trn.description)}</div>` : ""}
                    <div class="small muted" style="margin-top:6px">
                      Подтвердили (${trn.confirmedTeams?.length || 0}): ${(trn.confirmedTeams || []).map((tm: any) => esc(tm.name)).join(", ") || "пока нет"}
                      ${trn.pendingTeamsCount ? ` · Ждут ответа: ${trn.pendingTeamsCount}` : ""}
                      ${trn.declinedTeamsCount ? ` · Отказались: ${trn.declinedTeamsCount}` : ""}
                    </div>
                    ${inv.travelPlan ? `
                      <div class="small" style="margin-top:6px;color:#166534;font-weight:600">
                        Выезд оплачен: ${esc(inv.travelPlan.hotelName)} · ${inv.travelPlan.squadPlayerIds?.length || 0} игр. · ${fmtEur(inv.travelPlan.totalCost)}
                        ${inv.travelPlan.linkedCampId ? " (выезд с базы сборов)" : ""}
                      </div>
                    ` : ""}
                    ${st === "declined" && inv.declineReason ? `<div class="small muted" style="margin-top:4px">Причина отказа: ${esc(inv.declineReason)}</div>` : ""}
                  </div>
                  <div class="row" style="gap:8px;flex-wrap:wrap;flex-shrink:0">
                    ${st === "pending" ? `
                      <button type="button" class="btn" data-trn-accept="${esc(trn.id)}">Принять участие и оформить дорогу</button>
                      <button type="button" class="btn alt" data-trn-decline="${esc(trn.id)}">Отказаться</button>
                    ` : st === "accepted" ? `
                      <button type="button" class="btn alt sm" data-trn-accept="${esc(trn.id)}">Изменить логистику / состав</button>
                      ${trn.status === "scheduled" ? `<a href="#/tournaments/${esc(trn.id)}" class="btn sm">Таблица и матчи</a>` : ""}
                    ` : ""}
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>` : ""}

      <div class="cmp-section" id="cmp_booked_sec">
        <div class="cmp-sec-hdr">
          <h3 class="cmp-sec-title">Запланированные и проведённые сборы команды (${camps.length})</h3>
          <span class="muted small">Можно организовать несколько сборов за зиму и лето (включая игроков, которые едут и кто остаётся)</span>
        </div>
        ${camps.length ? `
          <div style="display:flex;flex-direction:column;gap:10px">
            ${camps.map((c) => {
              const stMeta = CAMP_STATUS_LABELS[c.status] || CAMP_STATUS_LABELS.planned;
              const takenNames = (c.playerIds || [])
                .map((pid: string) => roster.find((p) => p.id === pid)?.name)
                .filter(Boolean);
              const leftList = c.excludedPlayers || [];
              return `
                <div class="cmp-camp-card" style="${c.status === "cancelled" ? "opacity:.65" : ""}">
                  <div class="row sp" style="flex-wrap:wrap;gap:10px;align-items:flex-start">
                    <div>
                      <div class="cmp-meta-line" style="margin-bottom:4px">
                        <span>${c.campType === "winter" ? "❄️ Зимние сборы" : "☀️ Летние сборы"}</span>
                        <span aria-hidden="true">·</span>
                        <span>${fmtDateRu(c.startDate)} — ${fmtDateRu(c.endDate)} (${c.nights} ноч.)</span>
                        <span aria-hidden="true">·</span>
                        <span style="font-weight:700;color:${stMeta.color}">${stMeta.text}</span>
                      </div>
                      <div style="font:700 16px Onest,sans-serif;color:var(--deep)">${esc(c.title || `${c.city}, ${c.country}`)}</div>
                      <div class="small muted" style="margin-top:3px">
                        📍 ${esc(c.country)}, г. ${esc(c.city)} (~${Number(c.distKm || 0).toLocaleString("ru-RU")} км от г. ${esc(c.originCity)}) · 🏨 ${esc(c.hotelName)}
                      </div>
                      <div class="small" style="margin-top:4px;color:var(--ink)">
                        Фокус: <b>${esc(FOCUS_LABELS[c.focus] || c.focus)}</b> · Делегация: <b>${c.playerIds?.length || 0}</b> игроков + <b>${c.staffCount}</b> штаб · Стоимость: <b>${fmtEur(c.totalCost)}</b>
                        ${c.refundedAmount ? ` · Возврат: <b style="color:#15803d">+${fmtEur(c.refundedAmount)}</b>` : ""}
                      </div>
                      <div class="small muted" style="margin-top:6px;line-height:1.45">
                        <b>Едут на сбор (${takenNames.length}):</b> ${takenNames.slice(0, 14).map(esc).join(", ")}${takenNames.length > 14 ? ` и ещё ${takenNames.length - 14}` : ""}
                        ${leftList.length ? `<br><b>Не едут / остаются на базе (${leftList.length}):</b> ${leftList.slice(0, 8).map((x: any) => esc(roster.find((p) => p.id === x.id)?.name || x.id)).join(", ")}${leftList.length > 8 ? ` и ещё ${leftList.length - 8}` : ""}` : ""}
                      </div>
                    </div>
                    <div class="row" style="gap:8px;flex-wrap:wrap;flex-shrink:0">
                      ${c.status === "planned" || c.status === "active" ? `<button type="button" class="btn alt sm" data-camp-edit-squad="${esc(c.id)}">Состав на сбор</button>` : ""}
                      ${c.status === "planned" ? `<button type="button" class="btn alt sm" style="color:#b91c1c;border-color:#fca5a5" data-camp-cancel="${esc(c.id)}">Отменить сбор</button>` : ""}
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        ` : `<div class="empty">Пока не оформлено ни одного сбора. Создайте первый зимний или летний сбор ниже.</div>`}
      </div>

      <div class="cmp-section" id="cmp_builder_sec">
        <div class="cmp-sec-hdr">
          <h3 class="cmp-sec-title">Организовать новый сбор (любое место на Земле)</h3>
          <div class="cmp-seg" id="cmp_season_seg">
            <button type="button" data-camp-season="winter" class="on">❄️ Зимние сборы</button>
            <button type="button" data-camp-season="summer">☀️ Летние сборы</button>
          </div>
        </div>

        <div class="cmp-grid-2">
          <div style="display:flex;flex-direction:column;gap:14px">
            <div>
              <div class="row sp" style="margin-bottom:8px;gap:8px;flex-wrap:wrap">
                <b style="font-size:14px">1. Место проведения сборов</b>
                <div class="cmp-seg" id="cmp_place_mode_seg">
                  <button type="button" data-place-mode="preset" class="on">Базы мира (${destinations.length})</button>
                  <button type="button" data-place-mode="custom">Своё место на Земле</button>
                </div>
              </div>

              <div id="cmp_preset_box">
                <div class="row" style="gap:6px;margin-bottom:8px;flex-wrap:wrap">
                  <select id="cmp_region_filter" style="font-size:13px;padding:6px 10px">
                    <option value="all">Все регионы мира</option>
                    <option value="recommended">Рекомендовано для сезона</option>
                    <option value="Турция">Турция и Кипр</option>
                    <option value="Ближний Восток">ОАЭ и Катар</option>
                    <option value="Европа">Европа и Альпы</option>
                    <option value="Россия">Россия и СНГ</option>
                    <option value="Дальние">Япония, США, Бразилия, ЮАР, Австралия</option>
                  </select>
                </div>
                <div class="cmp-dest-grid" id="cmp_dest_grid"></div>
              </div>

              <div id="cmp_custom_box" style="display:none;background:#f8fbf9;border:1px solid var(--line);border-radius:8px;padding:12px">
                <div class="small muted" style="margin-bottom:8px">Укажите абсолютно любую страну и город на планете — перелёт, расстояние и отели рассчитаются автоматически.</div>
                <div class="cmp-grid-2" style="gap:8px">
                  <div>
                    <label class="small muted">Страна</label>
                    <input id="cmp_custom_country" value="${esc(state.customCountry)}" placeholder="Напр. Аргентина, Марокко, Таиланд">
                  </div>
                  <div>
                    <label class="small muted">Город / локация</label>
                    <input id="cmp_custom_city" value="${esc(state.customCity)}" placeholder="Напр. Буэнос-Айрес, Касабланка">
                  </div>
                </div>
                <div style="margin-top:8px">
                  <label class="small muted">Макрорегион (для тарифов и часового пояса)</label>
                  <select id="cmp_custom_region">
                    <option value="Ближний Восток">Ближний Восток</option>
                    <option value="Европа">Европа</option>
                    <option value="Россия и СНГ">Россия и СНГ</option>
                    <option value="Азия">Азия</option>
                    <option value="Северная Америка">Северная Америка</option>
                    <option value="Южная Америка">Южная Америка</option>
                    <option value="Африка">Африка</option>
                    <option value="Океания">Океания</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <b style="font-size:14px;display:block;margin-bottom:8px">2. Даты и программа сбора</b>
              <div class="cmp-grid-2" style="gap:8px">
                <div>
                  <label class="small muted">Дата заезда</label>
                  <input id="cmp_start_date" type="date" value="${esc(state.startDate)}">
                </div>
                <div>
                  <label class="small muted">Дата выезда</label>
                  <input id="cmp_end_date" type="date" value="${esc(state.endDate)}">
                </div>
              </div>
              <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">
                <span class="small muted">Длительность:</span>
                <button type="button" class="btn alt sm" data-dur-days="7">7 ночей</button>
                <button type="button" class="btn alt sm" data-dur-days="10">10 ночей</button>
                <button type="button" class="btn alt sm" data-dur-days="14">14 ночей</button>
                <button type="button" class="btn alt sm" data-dur-days="21">21 ночь</button>
              </div>
              <div class="cmp-grid-2" style="gap:8px;margin-top:8px">
                <div>
                  <label class="small muted">Направленность сборов</label>
                  <select id="cmp_focus">
                    <option value="fitness">Фундамент физики и выносливости</option>
                    <option value="tactics">Тактика, прессинг и связки</option>
                    <option value="recovery">Восстановление и реабилитация</option>
                    <option value="acclimatization">Акклиматизация / среднегорье</option>
                  </select>
                </div>
                <div>
                  <label class="small muted">Название (необязательно)</label>
                  <input id="cmp_title" placeholder="Напр. 1-й зимний сбор в Белеке">
                </div>
              </div>
            </div>

            <div>
              <div class="row sp" style="margin-bottom:8px;gap:8px;flex-wrap:wrap">
                <b style="font-size:14px">3. Игроки на сбор (<span id="cmp_sel_count">${state.selectedPlayerIds.size}</span> / ${roster.length})</b>
                <div class="row" style="gap:4px;flex-wrap:wrap">
                  <button type="button" class="btn alt sm" id="cmp_pick_reg">Заявка</button>
                  <button type="button" class="btn alt sm" id="cmp_pick_avail">Готовые</button>
                  <button type="button" class="btn alt sm" id="cmp_pick_all">Все</button>
                  <button type="button" class="btn alt sm" id="cmp_pick_none">Снять</button>
                </div>
              </div>
              <input id="cmp_player_search" placeholder="Поиск игрока по имени или позиции..." style="margin-bottom:8px">
              <div class="cmp-roster-grid" id="cmp_roster_grid"></div>
              <div class="small muted" style="margin-top:6px">Неотмеченные игроки остаются на домашней базе клуба (и не расходуют бюджет на перелёт, отель и питание).</div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:14px">
            <div>
              <b style="font-size:14px;display:block;margin-bottom:8px">4. Перелёт / дорога до места</b>
              <div class="cmp-opt-list" id="cmp_transport_list"></div>
            </div>

            <div>
              <b style="font-size:14px;display:block;margin-bottom:8px">5. Отель и тренировочная база</b>
              <div class="cmp-opt-list" id="cmp_hotel_list"></div>
              <div style="margin-top:8px">
                <input id="cmp_hotel_name" placeholder="Своё название отеля (необязательно — подставится выбранный выше)">
              </div>
            </div>

            <div class="cmp-grid-3">
              <div>
                <label class="small muted">Поля и манеж</label>
                <select id="cmp_pitch_tier">
                  <option value="standard_pitch">1 натуральное поле</option>
                  <option value="pro_complex" selected>2 поля FIFA + видеозал</option>
                  <option value="elite_center">Гибрид + манеж + бассейн</option>
                </select>
              </div>
              <div>
                <label class="small muted">Питание команды</label>
                <select id="cmp_catering_tier">
                  <option value="sport_buffet">Спортивный стол</option>
                  <option value="club_chef">Шеф-повар + нутрициолог</option>
                </select>
              </div>
              <div>
                <label class="small muted">Медицина / персонал</label>
                <select id="cmp_medical_tier">
                  <option value="standard_med">Базовая аптечка (€3.5k)</option>
                  <option value="physio_pro" selected>Мобильное физио (€12k)</option>
                  <option value="cryo_altitude">Криолаборатория (€26k)</option>
                </select>
              </div>
            </div>

            <div class="row sp" style="gap:10px;align-items:center">
              <label class="small muted" style="white-space:nowrap">Штаб в делегации (чел.):</label>
              <input id="cmp_staff_count" type="number" min="6" max="20" value="${state.staffCount}" style="width:90px">
            </div>

            <div class="cmp-ledger" id="cmp_ledger_box">
              <div class="muted small">Расчёт реальной стоимости сборов...</div>
            </div>

            <button type="button" class="btn" id="cmp_book_btn" style="padding:12px 18px;font-size:15px">
              Оплатить и забронировать сборы
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const destGrid = cb.querySelector("#cmp_dest_grid") as HTMLElement;
  const rosterGrid = cb.querySelector("#cmp_roster_grid") as HTMLElement;
  const transportList = cb.querySelector("#cmp_transport_list") as HTMLElement;
  const hotelList = cb.querySelector("#cmp_hotel_list") as HTMLElement;
  const ledgerBox = cb.querySelector("#cmp_ledger_box") as HTMLElement;
  const bookBtn = cb.querySelector("#cmp_book_btn") as HTMLButtonElement;

  const renderDestinations = () => {
    const rf = (cb.querySelector("#cmp_region_filter") as HTMLSelectElement)?.value || "all";
    const filtered = destinations.filter((d) => {
      if (rf === "all") return true;
      if (rf === "recommended") return (d.recommendedSeasons || []).includes(state.campType);
      if (rf === "Турция") return d.country === "Турция" || d.country === "Кипр";
      if (rf === "Ближний Восток") return d.country === "ОАЭ" || d.country === "Катар";
      if (rf === "Россия") return d.country === "Россия" || d.country === "Армения" || d.country === "Узбекистан";
      if (rf === "Европа") return ["Испания", "Португалия", "Австрия", "Швейцария", "Италия", "Сербия"].includes(d.country);
      if (rf === "Дальние") return ["Япония", "США", "Бразилия", "ЮАР", "Австралия"].includes(d.country);
      return true;
    });
    destGrid.innerHTML = filtered
      .map(
        (d) => `
      <button type="button" class="cmp-dest-btn ${state.presetId === d.id ? "on" : ""}" data-dest-pick="${esc(d.id)}">
        <div style="font-weight:700;font-size:13.5px;color:var(--deep)">${esc(d.city)}, ${esc(d.country)}</div>
        <div class="small muted">${esc(d.region)}</div>
        <div class="small" style="color:#475569;margin-top:2px;line-height:1.3">${esc(d.climateNote)}</div>
      </button>
    `
      )
      .join("");
    destGrid.querySelectorAll<HTMLButtonElement>("[data-dest-pick]").forEach((btn) => {
      btn.onclick = () => {
        state.presetId = btn.dataset.destPick || "";
        renderDestinations();
        refreshQuote();
      };
    });
  };

  const renderRosterPicker = () => {
    const q = state.playerSearch.trim().toLowerCase();
    const list = roster.filter(
      (p) =>
        !q ||
        String(p.name || "").toLowerCase().includes(q) ||
        String(p.pos || "").toLowerCase().includes(q)
    );
    rosterGrid.innerHTML = list
      .map((p) => {
        const checked = state.selectedPlayerIds.has(p.id);
        return `
        <label class="cmp-player-chk ${checked ? "" : "off"}">
          <input type="checkbox" data-pid="${esc(p.id)}" ${checked ? "checked" : ""}>
          <div style="min-width:0;flex:1">
            <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.name)}</div>
            <div class="small muted">${esc(p.pos)}${p.age ? ` · ${p.age} л.` : ""}${!p.available ? ` · ${esc(p.unavailText || "недоступен")}` : ""}</div>
          </div>
        </label>
      `;
      })
      .join("");
    const cntEl = cb.querySelector("#cmp_sel_count");
    if (cntEl) cntEl.textContent = String(state.selectedPlayerIds.size);
    rosterGrid.querySelectorAll<HTMLInputElement>("input[data-pid]").forEach((chk) => {
      chk.onchange = () => {
        const pid = chk.dataset.pid || "";
        if (chk.checked) state.selectedPlayerIds.add(pid);
        else state.selectedPlayerIds.delete(pid);
        const cntEl2 = cb.querySelector("#cmp_sel_count");
        if (cntEl2) cntEl2.textContent = String(state.selectedPlayerIds.size);
        chk.closest(".cmp-player-chk")?.classList.toggle("off", !chk.checked);
        refreshQuote();
      };
    });
  };

  let quoteTimer: any = null;
  const refreshQuote = () => {
    clearTimeout(quoteTimer);
    quoteTimer = setTimeout(async () => {
      try {
        const payload = {
          campType: state.campType,
          presetId: state.placeMode === "preset" ? state.presetId : "",
          country: state.placeMode === "custom" ? state.customCountry : undefined,
          city: state.placeMode === "custom" ? state.customCity : undefined,
          regionHint: state.placeMode === "custom" ? state.customRegion : undefined,
          startDate: state.startDate,
          endDate: state.endDate,
          transport: state.transport,
          hotelTier: state.hotelTier,
          hotelName: state.hotelName,
          pitchTier: state.pitchTier,
          cateringTier: state.cateringTier,
          medicalTier: state.medicalTier,
          focus: state.focus,
          staffCount: state.staffCount,
          playerIds: [...state.selectedPlayerIds],
        };
        const res = await helpers.api("/club/camps/quote", withT(payload));
        state.quote = res.quote;
        state.quoteError = "";
        state.transport = res.quote.transport;
        state.hotelTier = res.quote.hotelTier;
        renderQuotePanels();
      } catch (err: any) {
        state.quoteError = err?.message || "Проверьте параметры сборов";
        renderQuotePanels();
      }
    }, 120);
  };

  const renderQuotePanels = () => {
    const q = state.quote;
    if (state.quoteError) {
      ledgerBox.innerHTML = `<div style="color:#b91c1c;font-weight:600">${esc(state.quoteError)}</div>`;
      bookBtn.disabled = true;
      return;
    }
    if (!q) return;

    transportList.innerHTML = (q.transportOptions || [])
      .map(
        (opt: any) => `
      <button type="button" class="cmp-opt-row ${q.transport === opt.id ? "on" : ""}" data-tr-pick="${esc(opt.id)}" ${opt.available ? "" : "disabled"}>
        <div>
          <div style="font-weight:700;font-size:13.5px;color:var(--ink)">${esc(opt.title)}</div>
          <div class="small muted">${esc(opt.available ? opt.desc : opt.reason || "Недоступно")}</div>
        </div>
        <div style="font-weight:700;color:var(--deep);white-space:nowrap">${fmtEur(opt.totalCost)}</div>
      </button>
    `
      )
      .join("");
    transportList.querySelectorAll<HTMLButtonElement>("[data-tr-pick]").forEach((b) => {
      b.onclick = () => {
        state.transport = b.dataset.trPick || "flight_regular";
        refreshQuote();
      };
    });

    hotelList.innerHTML = (q.hotelOptions || [])
      .map((h: any) => {
        const subTotal = h.perPersonNight * q.nights * q.totalPeople;
        return `
        <button type="button" class="cmp-opt-row ${q.hotelTier === h.id ? "on" : ""}" data-ht-pick="${esc(h.id)}">
          <div>
            <div style="font-weight:700;font-size:13.5px;color:var(--ink)">${esc(h.title)}</div>
            <div class="small" style="color:var(--deep);font-weight:600">${esc(h.hotelName)} · ${fmtEur(h.perPersonNight)}/чел/ночь</div>
            <div class="small muted">${esc(h.desc)}</div>
          </div>
          <div style="font-weight:700;color:var(--deep);white-space:nowrap">${fmtEur(subTotal)}</div>
        </button>
      `;
      })
      .join("");
    hotelList.querySelectorAll<HTMLButtonElement>("[data-ht-pick]").forEach((b) => {
      b.onclick = () => {
        state.hotelTier = b.dataset.htPick || "business_4";
        refreshQuote();
      };
    });

    const curBudget = Number(teamInfo.budget || 0);
    const afterBudget = curBudget - q.totalCost;
    const enough = afterBudget >= 0;
    bookBtn.disabled = !enough;

    ledgerBox.innerHTML = `
      <div style="font-weight:700;font-size:14px;color:var(--deep)">
        Смета: ${esc(q.city)}, ${esc(q.country)} · ${q.nights} ноч. · ${q.playerIds.length} игр. + ${q.staffCount} штаб (${q.totalPeople} чел.)
      </div>
      <div class="small muted">Дистанция от г. ${esc(q.originCity)}: ~${Number(q.distKm).toLocaleString("ru-RU")} км · Разница во времени: ${q.timezoneShiftH} ч</div>
      <div class="cmp-ledger-row"><span>Дорога / перелёт (туда-обратно)</span><b>${fmtEur(q.breakdown.transportCost)}</b></div>
      <div class="cmp-ledger-row"><span>Отель «${esc(q.hotelName)}»</span><b>${fmtEur(q.breakdown.hotelCost)}</b></div>
      <div class="cmp-ledger-row"><span>Аренда полей и инфраструктуры</span><b>${fmtEur(q.breakdown.pitchCost)}</b></div>
      <div class="cmp-ledger-row"><span>Спортивное питание</span><b>${fmtEur(q.breakdown.cateringCost)}</b></div>
      <div class="cmp-ledger-row"><span>Медицина и восстановление</span><b>${fmtEur(q.breakdown.medicalCost)}</b></div>
      <div class="cmp-ledger-row"><span>Автобусы на месте</span><b>${fmtEur(q.breakdown.localTransferCost)}</b></div>
      <div class="cmp-ledger-total"><span>Итого к оплате</span><span>${fmtEur(q.totalCost)}</span></div>
      <div class="small" style="color:${enough ? "#15803d" : "#b91c1c"};font-weight:600">
        ${enough ? `Остаток бюджета после оплаты: ${fmtEur(afterBudget)}` : `Недостаточно средств! Не хватает ${fmtEur(Math.abs(afterBudget))}`}
      </div>
    `;
  };

  // Wire controls
  cb.querySelectorAll<HTMLButtonElement>("[data-camp-season]").forEach((btn) => {
    btn.onclick = () => {
      state.campType = btn.dataset.campSeason === "summer" ? "summer" : "winter";
      cb.querySelectorAll("[data-camp-season]").forEach((x) => x.classList.toggle("on", x === btn));
      const newStart = state.campType === "summer" ? defaultSummerStart : defaultWinterStart;
      state.startDate = newStart;
      state.endDate = addDaysIso(newStart, 12);
      const sd = cb.querySelector("#cmp_start_date") as HTMLInputElement;
      const ed = cb.querySelector("#cmp_end_date") as HTMLInputElement;
      if (sd) sd.value = state.startDate;
      if (ed) ed.value = state.endDate;
      refreshQuote();
    };
  });

  cb.querySelectorAll<HTMLButtonElement>("[data-place-mode]").forEach((btn) => {
    btn.onclick = () => {
      state.placeMode = btn.dataset.placeMode === "custom" ? "custom" : "preset";
      cb.querySelectorAll("[data-place-mode]").forEach((x) => x.classList.toggle("on", x === btn));
      (cb.querySelector("#cmp_preset_box") as HTMLElement).style.display = state.placeMode === "preset" ? "" : "none";
      (cb.querySelector("#cmp_custom_box") as HTMLElement).style.display = state.placeMode === "custom" ? "" : "none";
      refreshQuote();
    };
  });

  (cb.querySelector("#cmp_region_filter") as HTMLSelectElement).onchange = renderDestinations;
  (cb.querySelector("#cmp_custom_country") as HTMLInputElement).oninput = (ev) => {
    state.customCountry = (ev.target as HTMLInputElement).value;
    refreshQuote();
  };
  (cb.querySelector("#cmp_custom_city") as HTMLInputElement).oninput = (ev) => {
    state.customCity = (ev.target as HTMLInputElement).value;
    refreshQuote();
  };
  (cb.querySelector("#cmp_custom_region") as HTMLSelectElement).onchange = (ev) => {
    state.customRegion = (ev.target as HTMLSelectElement).value;
    refreshQuote();
  };

  (cb.querySelector("#cmp_start_date") as HTMLInputElement).onchange = (ev) => {
    state.startDate = (ev.target as HTMLInputElement).value;
    if (state.endDate <= state.startDate) {
      state.endDate = addDaysIso(state.startDate, 10);
      (cb.querySelector("#cmp_end_date") as HTMLInputElement).value = state.endDate;
    }
    refreshQuote();
  };
  (cb.querySelector("#cmp_end_date") as HTMLInputElement).onchange = (ev) => {
    state.endDate = (ev.target as HTMLInputElement).value;
    refreshQuote();
  };
  cb.querySelectorAll<HTMLButtonElement>("[data-dur-days]").forEach((btn) => {
    btn.onclick = () => {
      const days = Number(btn.dataset.durDays || 10);
      state.endDate = addDaysIso(state.startDate, days);
      (cb.querySelector("#cmp_end_date") as HTMLInputElement).value = state.endDate;
      refreshQuote();
    };
  });

  (cb.querySelector("#cmp_focus") as HTMLSelectElement).onchange = (ev) => {
    state.focus = (ev.target as HTMLSelectElement).value;
    refreshQuote();
  };
  (cb.querySelector("#cmp_title") as HTMLInputElement).oninput = (ev) => {
    state.title = (ev.target as HTMLInputElement).value;
  };
  (cb.querySelector("#cmp_hotel_name") as HTMLInputElement).oninput = (ev) => {
    state.hotelName = (ev.target as HTMLInputElement).value;
    refreshQuote();
  };
  (cb.querySelector("#cmp_pitch_tier") as HTMLSelectElement).onchange = (ev) => {
    state.pitchTier = (ev.target as HTMLSelectElement).value;
    refreshQuote();
  };
  (cb.querySelector("#cmp_catering_tier") as HTMLSelectElement).onchange = (ev) => {
    state.cateringTier = (ev.target as HTMLSelectElement).value;
    refreshQuote();
  };
  (cb.querySelector("#cmp_medical_tier") as HTMLSelectElement).onchange = (ev) => {
    state.medicalTier = (ev.target as HTMLSelectElement).value;
    refreshQuote();
  };
  (cb.querySelector("#cmp_staff_count") as HTMLInputElement).onchange = (ev) => {
    state.staffCount = Math.min(20, Math.max(6, Number((ev.target as HTMLInputElement).value || 8)));
    refreshQuote();
  };
  (cb.querySelector("#cmp_player_search") as HTMLInputElement).oninput = (ev) => {
    state.playerSearch = (ev.target as HTMLInputElement).value;
    renderRosterPicker();
  };

  (cb.querySelector("#cmp_pick_reg") as HTMLButtonElement).onclick = () => {
    state.selectedPlayerIds = new Set(roster.filter((p) => p.inRegistration).map((p) => p.id));
    renderRosterPicker();
    refreshQuote();
  };
  (cb.querySelector("#cmp_pick_avail") as HTMLButtonElement).onclick = () => {
    state.selectedPlayerIds = new Set(roster.filter((p) => p.available).map((p) => p.id));
    renderRosterPicker();
    refreshQuote();
  };
  (cb.querySelector("#cmp_pick_all") as HTMLButtonElement).onclick = () => {
    state.selectedPlayerIds = new Set(roster.map((p) => p.id));
    renderRosterPicker();
    refreshQuote();
  };
  (cb.querySelector("#cmp_pick_none") as HTMLButtonElement).onclick = () => {
    state.selectedPlayerIds = new Set();
    renderRosterPicker();
    refreshQuote();
  };

  bookBtn.onclick = async () => {
    const r = await helpers.act(
      () =>
        helpers.api(
          "/club/camps/book",
          withT({
            campType: state.campType,
            presetId: state.placeMode === "preset" ? state.presetId : "",
            country: state.placeMode === "custom" ? state.customCountry : undefined,
            city: state.placeMode === "custom" ? state.customCity : undefined,
            regionHint: state.placeMode === "custom" ? state.customRegion : undefined,
            startDate: state.startDate,
            endDate: state.endDate,
            transport: state.transport,
            hotelTier: state.hotelTier,
            hotelName: state.hotelName,
            pitchTier: state.pitchTier,
            cateringTier: state.cateringTier,
            medicalTier: state.medicalTier,
            focus: state.focus,
            staffCount: state.staffCount,
            title: state.title,
            playerIds: [...state.selectedPlayerIds],
          })
        ),
      "Сборы успешно забронированы!"
    );
    if (r) onRefreshClub();
  };

  // Cancel camp handler
  cb.querySelectorAll<HTMLButtonElement>("[data-camp-cancel]").forEach((btn) => {
    btn.onclick = async () => {
      const cid = btn.dataset.campCancel || "";
      const r = await helpers.act(
        () => helpers.api(`/club/camps/${encodeURIComponent(cid)}/cancel`, withT({})),
        "Сбор отменён, возврат зачислен на баланс клуба"
      );
      if (r) onRefreshClub();
    };
  });

  // Edit camp squad modal
  cb.querySelectorAll<HTMLButtonElement>("[data-camp-edit-squad]").forEach((btn) => {
    btn.onclick = () => {
      const cid = btn.dataset.campEditSquad || "";
      const camp = camps.find((x) => x.id === cid);
      if (!camp) return;
      const selSet = new Set<string>(camp.playerIds || []);
      const bg = document.createElement("div");
      bg.className = "cmp-modal-bg";
      bg.innerHTML = `
        <div class="cmp-modal">
          <div class="row sp" style="margin-bottom:10px">
            <h3 style="margin:0">Состав игроков на сбор: ${esc(camp.city)} (${fmtDateRu(camp.startDate)}–${fmtDateRu(camp.endDate)})</h3>
            <button type="button" class="btn alt sm" id="cmp_m_close">Закрыть</button>
          </div>
          <div class="small muted" style="margin-bottom:10px">Отметьте футболистов, которые летят на сбор. Изменение числа участников пересчитает стоимость перелёта, отеля и питания.</div>
          <div class="cmp-roster-grid" id="cmp_m_roster">
            ${roster.map((p) => `
              <label class="cmp-player-chk ${selSet.has(p.id) ? "" : "off"}">
                <input type="checkbox" data-mpid="${esc(p.id)}" ${selSet.has(p.id) ? "checked" : ""}>
                <div>
                  <div style="font-weight:600">${esc(p.name)}</div>
                  <div class="small muted">${esc(p.pos)}${!p.available ? ` · ${esc(p.unavailText || "травма/дискв.")}` : ""}</div>
                </div>
              </label>
            `).join("")}
          </div>
          <div id="cmp_m_delta" class="small" style="margin:12px 0;font-weight:600">Выбрано: ${selSet.size} игроков</div>
          <div class="row" style="gap:8px;justify-content:flex-end">
            <button type="button" class="btn alt" id="cmp_m_cancel">Отмена</button>
            <button type="button" class="btn" id="cmp_m_save">Сохранить состав на сбор</button>
          </div>
        </div>
      `;
      document.body.appendChild(bg);
      const updateDelta = async () => {
        const dEl = bg.querySelector("#cmp_m_delta") as HTMLElement;
        try {
          const qr = await helpers.api("/club/camps/quote", withT({ ...camp, playerIds: [...selSet] }));
          const diff = qr.quote.totalCost - Number(camp.paidAmount || camp.totalCost || 0);
          dEl.textContent =
            diff > 0
              ? `Выбрано: ${selSet.size} игр. · Доплата за расширение состава: ${fmtEur(diff)}`
              : diff < 0
                ? `Выбрано: ${selSet.size} игр. · Возврат (85%): +${fmtEur(Math.round(Math.abs(diff) * 0.85))}`
                : `Выбрано: ${selSet.size} игр. · Без доплаты`;
        } catch (err: any) {
          dEl.textContent = err?.message || "Ошибка расчёта";
        }
      };
      bg.querySelectorAll<HTMLInputElement>("input[data-mpid]").forEach((chk) => {
        chk.onchange = () => {
          const pid = chk.dataset.mpid || "";
          if (chk.checked) selSet.add(pid);
          else selSet.delete(pid);
          chk.closest(".cmp-player-chk")?.classList.toggle("off", !chk.checked);
          updateDelta();
        };
      });
      bg.querySelector("#cmp_m_close")?.addEventListener("click", () => bg.remove());
      bg.querySelector("#cmp_m_cancel")?.addEventListener("click", () => bg.remove());
      bg.querySelector("#cmp_m_save")?.addEventListener("click", async () => {
        const r = await helpers.act(
          () => helpers.api(`/club/camps/${encodeURIComponent(cid)}/squad`, withT({ playerIds: [...selSet] })),
          "Состав сборов обновлён"
        );
        if (r) {
          bg.remove();
          onRefreshClub();
        }
      });
    };
  });

  // Decline tournament invite
  cb.querySelectorAll<HTMLButtonElement>("[data-trn-decline]").forEach((btn) => {
    btn.onclick = () => {
      const trnId = btn.dataset.trnDecline || "";
      const trn = tournaments.find((x) => x.id === trnId);
      if (!trn) return;
      const bg = document.createElement("div");
      bg.className = "cmp-modal-bg";
      bg.innerHTML = `
        <div class="cmp-modal" style="max-width:480px">
          <h3 style="margin:0 0 8px">Отказаться от турнира «${esc(trn.name)}»?</h3>
          <div class="small muted" style="margin-bottom:10px">${esc(trn.country)}, г. ${esc(trn.city)} · ${fmtDateRu(trn.startDate)} — ${fmtDateRu(trn.endDate)}</div>
          <label class="small muted">Комментарий / причина отказа (необязательно)</label>
          <input id="cmp_dec_reason" placeholder="Например: другой график сборов или экономия бюджета" style="margin-top:4px">
          <div class="row" style="gap:8px;justify-content:flex-end;margin-top:14px">
            <button type="button" class="btn alt" id="cmp_dec_cancel">Назад</button>
            <button type="button" class="btn" style="background:#b91c1c" id="cmp_dec_confirm">Подтвердить отказ</button>
          </div>
        </div>
      `;
      document.body.appendChild(bg);
      bg.querySelector("#cmp_dec_cancel")?.addEventListener("click", () => bg.remove());
      bg.querySelector("#cmp_dec_confirm")?.addEventListener("click", async () => {
        const reason = (bg.querySelector("#cmp_dec_reason") as HTMLInputElement)?.value || "";
        const r = await helpers.act(
          () => helpers.api(`/club/tournaments/${encodeURIComponent(trnId)}/decline`, withT({ reason })),
          "Приглашение отклонено"
        );
        if (r) {
          bg.remove();
          onRefreshClub();
        }
      });
    };
  });

  // Accept tournament invite & pay for travel
  cb.querySelectorAll<HTMLButtonElement>("[data-trn-accept]").forEach((btn) => {
    btn.onclick = async () => {
      const trnId = btn.dataset.trnAccept || "";
      const trn = tournaments.find((x) => x.id === trnId);
      if (!trn) return;

      const prevPlan = trn.invitation?.travelPlan;
      const trState = {
        mode: prevPlan?.mode || (trn.previewTravel?.overlappingCamp ? "from_camp" : "flight_regular"),
        hotelTier: prevPlan?.hotelTier || "business_4",
        hotelName: prevPlan?.hotelName || "",
        squadPlayerIds: new Set<string>(
          prevPlan?.squadPlayerIds?.length
            ? prevPlan.squadPlayerIds
            : roster.filter((p) => p.available).slice(0, 25).map((p) => p.id)
        ),
        quote: null as any,
      };
      if (!trState.squadPlayerIds.size && roster.length) {
        roster.forEach((p) => trState.squadPlayerIds.add(p.id));
      }

      const bg = document.createElement("div");
      bg.className = "cmp-modal-bg";
      bg.innerHTML = `
        <div class="cmp-modal">
          <div class="row sp" style="margin-bottom:8px">
            <div>
              <h3 style="margin:0">Участие и дорога на турнир «${esc(trn.name)}»</h3>
              <div class="small muted">${esc(trn.country)}, г. ${esc(trn.city)} · ${fmtDateRu(trn.startDate)} — ${fmtDateRu(trn.endDate)}</div>
            </div>
            <button type="button" class="btn alt sm" id="cmp_t_close">Закрыть</button>
          </div>
          <div id="cmp_t_camp_note"></div>
          <div class="cmp-grid-2" style="margin-top:12px">
            <div>
              <b style="font-size:13.5px;display:block;margin-bottom:6px">Способ добраться до турнира</b>
              <div class="cmp-opt-list" id="cmp_t_modes"></div>
              <div id="cmp_t_hotel_wrap" style="margin-top:10px">
                <b style="font-size:13.5px;display:block;margin-bottom:6px">Размещение команды</b>
                <div class="cmp-opt-list" id="cmp_t_hotels"></div>
              </div>
            </div>
            <div>
              <b style="font-size:13.5px;display:block;margin-bottom:6px">Заявка игроков на турнир (<span id="cmp_t_cnt">${trState.squadPlayerIds.size}</span>)</b>
              <div class="cmp-roster-grid" id="cmp_t_roster" style="max-height:260px">
                ${roster.map((p) => `
                  <label class="cmp-player-chk ${trState.squadPlayerIds.has(p.id) ? "" : "off"}">
                    <input type="checkbox" data-tpid="${esc(p.id)}" ${trState.squadPlayerIds.has(p.id) ? "checked" : ""}>
                    <div>
                      <div style="font-weight:600">${esc(p.name)}</div>
                      <div class="small muted">${esc(p.pos)}${!p.available ? ` · ${esc(p.unavailText || "недоступен")}` : ""}</div>
                    </div>
                  </label>
                `).join("")}
              </div>
              <div class="cmp-ledger" id="cmp_t_ledger" style="margin-top:10px">Расчёт выезда...</div>
              <button type="button" class="btn" id="cmp_t_confirm" style="width:100%;margin-top:10px;padding:11px">Подтвердить участие и оплатить</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(bg);

      const refreshTrQuote = async () => {
        try {
          const res = await helpers.api(
            `/club/tournaments/${encodeURIComponent(trnId)}/quote-travel`,
            withT({
              mode: trState.mode,
              hotelTier: trState.hotelTier,
              hotelName: trState.hotelName,
              squadPlayerIds: [...trState.squadPlayerIds],
            })
          );
          const q = res.quote;
          trState.quote = q;
          trState.mode = q.mode;
          trState.hotelTier = q.hotelTier;

          const noteEl = bg.querySelector("#cmp_t_camp_note") as HTMLElement;
          noteEl.innerHTML = q.overlappingCamp
            ? `<div class="panel" style="background:#f0fdf4;border-color:#86efac;padding:10px 12px;margin-bottom:0">
                <b>Команда уже на сборах рядом!</b> В эти даты у вас оформлен сбор в г. ${esc(q.overlappingCamp.city)} («${esc(q.overlappingCamp.hotelName)}»). Можно доехать местным трансфером без повторной оплаты перелёта и отеля.
              </div>`
            : "";

          const modesEl = bg.querySelector("#cmp_t_modes") as HTMLElement;
          modesEl.innerHTML = (q.transportOptions || [])
            .map(
              (m: any) => `
            <button type="button" class="cmp-opt-row ${q.mode === m.id ? "on" : ""}" data-tm="${esc(m.id)}" ${m.available ? "" : "disabled"}>
              <div>
                <div style="font-weight:700;font-size:13px">${esc(m.title)}</div>
                <div class="small muted">${esc(m.available ? m.desc : m.reason || "Недоступно")}</div>
              </div>
              <div style="font-weight:700;white-space:nowrap">${fmtEur(m.totalCost)}</div>
            </button>
          `
            )
            .join("");
          modesEl.querySelectorAll<HTMLButtonElement>("[data-tm]").forEach((b) => {
            b.onclick = () => {
              trState.mode = b.dataset.tm || "flight_regular";
              refreshTrQuote();
            };
          });

          const hotelWrap = bg.querySelector("#cmp_t_hotel_wrap") as HTMLElement;
          hotelWrap.style.display = q.mode === "from_camp" ? "none" : "";
          const hotelsEl = bg.querySelector("#cmp_t_hotels") as HTMLElement;
          hotelsEl.innerHTML = (q.hotelOptions || [])
            .map((h: any) => {
              const cost = h.perPersonNight * q.nights * q.totalPeople;
              return `
              <button type="button" class="cmp-opt-row ${q.hotelTier === h.id ? "on" : ""}" data-th="${esc(h.id)}">
                <div>
                  <div style="font-weight:700;font-size:13px">${esc(h.title)}</div>
                  <div class="small muted">${esc(h.hotelName)}</div>
                </div>
                <div style="font-weight:700;white-space:nowrap">${fmtEur(cost)}</div>
              </button>
            `;
            })
            .join("");
          hotelsEl.querySelectorAll<HTMLButtonElement>("[data-th]").forEach((b) => {
            b.onclick = () => {
              trState.hotelTier = b.dataset.th || "business_4";
              refreshTrQuote();
            };
          });

          const prevPaid = Number(prevPlan?.paidAmount || 0);
          const delta = q.totalCost - prevPaid;
          const enough = Number(teamInfo.budget || 0) >= delta;
          const confBtn = bg.querySelector("#cmp_t_confirm") as HTMLButtonElement;
          confBtn.disabled = !enough;
          confBtn.textContent =
            delta > 0
              ? `Подтвердить участие и оплатить ${fmtEur(delta)}`
              : delta < 0
                ? `Сохранить изменения (возврат ${fmtEur(Math.abs(delta))})`
                : "Подтвердить участие";

          (bg.querySelector("#cmp_t_ledger") as HTMLElement).innerHTML = `
            <div class="cmp-ledger-row"><span>Дорога (${esc(q.originCity)} → ${esc(q.destCity)}, ${q.distKm} км)</span><b>${fmtEur(q.breakdown.transportCost)}</b></div>
            <div class="cmp-ledger-row"><span>Отель (${q.nights} ноч. × ${q.totalPeople} чел.)</span><b>${fmtEur(q.breakdown.hotelCost)}</b></div>
            <div class="cmp-ledger-row"><span>Турнирная логистика</span><b>${fmtEur(q.breakdown.localLogisticsCost)}</b></div>
            <div class="cmp-ledger-total"><span>Итого выезд</span><span>${fmtEur(q.totalCost)}</span></div>
            ${!enough ? `<div class="small" style="color:#b91c1c;font-weight:600">Недостаточно средств на балансе клуба (${fmtEur(teamInfo.budget)})</div>` : ""}
          `;
        } catch (err: any) {
          (bg.querySelector("#cmp_t_ledger") as HTMLElement).innerHTML = `<span style="color:#b91c1c">${esc(err?.message || "Ошибка")}</span>`;
        }
      };

      bg.querySelectorAll<HTMLInputElement>("input[data-tpid]").forEach((chk) => {
        chk.onchange = () => {
          const pid = chk.dataset.tpid || "";
          if (chk.checked) trState.squadPlayerIds.add(pid);
          else trState.squadPlayerIds.delete(pid);
          chk.closest(".cmp-player-chk")?.classList.toggle("off", !chk.checked);
          const cnt = bg.querySelector("#cmp_t_cnt");
          if (cnt) cnt.textContent = String(trState.squadPlayerIds.size);
          refreshTrQuote();
        };
      });
      bg.querySelector("#cmp_t_close")?.addEventListener("click", () => bg.remove());
      bg.querySelector("#cmp_t_confirm")?.addEventListener("click", async () => {
        const r = await helpers.act(
          () =>
            helpers.api(
              `/club/tournaments/${encodeURIComponent(trnId)}/accept`,
              withT({
                mode: trState.mode,
                hotelTier: trState.hotelTier,
                hotelName: trState.hotelName,
                squadPlayerIds: [...trState.squadPlayerIds],
              })
            ),
          "Участие в турнире подтверждено, дорога оплачена!"
        );
        if (r) {
          bg.remove();
          onRefreshClub();
        }
      });

      refreshTrQuote();
    };
  });

  renderDestinations();
  renderRosterPicker();
  refreshQuote();
}

async function renderAdminTournamentsTab(
  ab: HTMLElement,
  helpers: CampsClientHelpers & { refreshAdmin: () => void }
) {
  ensureCampsStyles();
  ab.innerHTML = `<div class="panel">Загружаем турниры и сборы команд...</div>`;
  const [tData, campsData] = await Promise.all([
    helpers.api("/tournaments").catch(() => ({ tournaments: [] })),
    helpers.api("/admin/camps").catch(() => ({ camps: [] })),
  ]);
  const trns: any[] = tData.tournaments || [];
  const allCamps: any[] = campsData.camps || [];
  const teams = (helpers.getTeams ? helpers.getTeams() : []) || [];

  const quickPlaces = [
    { label: "Белек, Турция", country: "Турция", city: "Белек", stadium: "Gloria Sports Arena" },
    { label: "Абу-Даби, ОАЭ", country: "ОАЭ", city: "Абу-Даби", stadium: "Al Nahyan Stadium" },
    { label: "Дубай, ОАЭ", country: "ОАЭ", city: "Дубай", stadium: "Nad Al Sheba Complex" },
    { label: "Доха, Катар", country: "Катар", city: "Доха", stadium: "Aspire Zone Stadium" },
    { label: "Марбелья, Испания", country: "Испания", city: "Марбелья", stadium: "Marbella Football Center" },
    { label: "Сочи, Россия", country: "Россия", city: "Сочи", stadium: "Фишт / Сириус" },
    { label: "Зеефельд, Австрия", country: "Австрия", city: "Зеефельд", stadium: "Seefeld Arena" },
  ];

  let compFilter = "all";
  let teamSearch = "";
  const selectedIds = new Set<string>();

  ab.innerHTML = `
    <div class="cmp-wrap">
      <div class="panel">
        <h3>Создать свой клуб (для турниров)</h3>
        <p class="muted small">Вы можете создать собственный клуб (например, зарубежный или медийный), и он сразу появится в списке участников ниже.</p>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <input id="cc_name" placeholder="Название клуба" style="flex:2;min-width:180px">
          <input id="cc_city" placeholder="Город" style="flex:1;min-width:120px">
          <input id="cc_country" placeholder="Страна" style="flex:1;min-width:120px">
          <button class="btn" id="cc_add">Создать клуб</button>
        </div>
      </div>

      <div class="panel">
        <h3 style="margin-bottom:6px">Создать зимний / летний турнир и отправить приглашения</h3>
        <p class="muted small" style="margin-top:0">
          Выбранные клубы получат приглашение с местом и датами проведения: пользователь может как согласиться (оплатив дорогу), так и отказаться.
        </p>

        <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">
          <span class="small muted">Быстрый выбор локации:</span>
          ${quickPlaces.map((qp, idx) => `<button type="button" class="btn alt sm" data-qp="${idx}">${esc(qp.label)}</button>`).join("")}
        </div>

        <div class="row" style="gap:8px;flex-wrap:wrap">
          <input id="tn_name" placeholder="Название турнира (напр. Зимний Кубок РПЛ)" style="flex:2;min-width:220px">
          <select id="tn_pause" style="width:165px">
            <option value="winter">❄️ Зимний турнир</option>
            <option value="summer">☀️ Летний турнир</option>
          </select>
          <input id="tn_country" placeholder="Страна (любая)" value="ОАЭ" style="flex:1;min-width:130px">
          <input id="tn_city" placeholder="Город (любой)" value="Абу-Даби" style="flex:1;min-width:130px">
          <input id="tn_stadium" placeholder="Стадион / комплекс" value="Al Nahyan Stadium" style="flex:1;min-width:150px">
        </div>

        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">
          <div>
            <label class="small muted">Дата начала</label>
            <input id="tn_date" type="date" value="2027-01-22" style="width:155px">
          </div>
          <div>
            <label class="small muted">Дата финала</label>
            <input id="tn_end_date" type="date" value="2027-02-05" style="width:155px">
          </div>
          <div>
            <label class="small muted">Интервал туров (дн.)</label>
            <input id="tn_interval" type="number" min="1" max="7" value="3" style="width:95px">
          </div>
          <div>
            <label class="small muted">Призовой фонд (€)</label>
            <input id="tn_prize" type="number" min="0" step="50000" value="500000" style="width:140px">
          </div>
          <div style="flex:1;min-width:200px">
            <label class="small muted">Описание / регламент</label>
            <input id="tn_desc" placeholder="Например: 1 круг, все матчи в ОАЭ">
          </div>
        </div>

        <div style="margin-top:12px">
          <div class="row sp" style="gap:8px;flex-wrap:wrap;margin-bottom:6px">
            <div class="small muted">Выберите команды для приглашения (<b id="tn_sel_cnt">0</b> выбрано, минимум 2):</div>
            <div class="row" style="gap:6px;flex-wrap:wrap">
              <select id="tn_comp_filter" style="font-size:12.5px;padding:4px 8px">
                <option value="all">Все лиги</option>
                <option value="rpl">РПЛ</option>
                <option value="fnl">Первая лига</option>
                <option value="media">Медиалига</option>
                <option value="other">Остальные</option>
              </select>
              <input id="tn_team_search" placeholder="Поиск команды..." style="font-size:12.5px;padding:4px 8px;width:170px">
            </div>
          </div>
          <div id="tn_team_grid" style="max-height:200px;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:8px;display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:5px"></div>
        </div>

        <div class="row sp" style="margin-top:12px;gap:10px;flex-wrap:wrap">
          <div class="row" style="gap:14px;flex-wrap:wrap">
            <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer">
              <input type="checkbox" id="tn_auto_ai" checked style="width:auto"> Авто-подтверждать ИИ-клубы без владельца
            </label>
            <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer">
              <input type="checkbox" id="tn_gen_now" style="width:auto"> Сразу сформировать расписание (если ≥2 подтверждены)
            </label>
          </div>
          <button class="btn" id="tn_create">Создать турнир и разослать приглашения</button>
        </div>
      </div>

      <div class="panel">
        <h3>Турниры межсезонья (${trns.length})</h3>
        ${trns.length ? trns.map((tr) => {
          const invList: any[] = tr.invitationsList || [];
          const accepted = invList.filter((x) => x.status === "accepted");
          const pending = invList.filter((x) => x.status === "pending");
          const declined = invList.filter((x) => x.status === "declined");
          return `
          <div class="cmp-camp-card" style="margin-bottom:12px">
            <div class="row sp" style="flex-wrap:wrap;gap:10px;align-items:flex-start">
              <div>
                <div class="cmp-meta-line" style="margin-bottom:3px">
                  <span>${tr.pauseType === "winter" ? "❄️ Зимний турнир" : "☀️ Летний турнир"}</span>
                  <span aria-hidden="true">·</span>
                  <span>${esc(tr.country)}, г. ${esc(tr.city)} (${esc(tr.stadium || "")})</span>
                  <span aria-hidden="true">·</span>
                  <span>${fmtDateRu(tr.startDate)} — ${fmtDateRu(tr.endDate || tr.startDate)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${tr.status === "scheduled" ? `Расписание готово (${tr.fixturesCount || 0} матчей)` : "Сбор ответов от клубов"}</span>
                </div>
                <b style="font-size:16px;color:var(--deep)">${esc(tr.name)}</b>
                <div class="small" style="margin-top:6px;line-height:1.5">
                  <span style="color:#15803d;font-weight:700">✅ Приняли (${accepted.length}):</span>
                  ${accepted.map((x) => `${esc(x.teamName)}${x.travelPlan ? ` (выезд ${fmtEur(x.travelPlan.totalCost)})` : x.autoAccepted ? " (ИИ)" : ""}`).join(", ") || "пока нет"}
                  <br>
                  <span style="color:#b45309;font-weight:700">⏳ Ждут ответа (${pending.length}):</span>
                  ${pending.map((x) => esc(x.teamName)).join(", ") || "нет"}
                  ${declined.length ? `<br><span style="color:#b91c1c;font-weight:700">❌ Отказались (${declined.length}):</span> ${declined.map((x) => `${esc(x.teamName)}${x.declineReason ? ` (${esc(x.declineReason)})` : ""}`).join(", ")}` : ""}
                </div>
              </div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                ${accepted.length >= 2 ? `<button type="button" class="btn sm" data-tngen="${esc(tr.id)}">${tr.status === "scheduled" ? "Пересобрать расписание" : "Сформировать расписание"}</button>` : ""}
                ${tr.status === "scheduled" ? `<a href="#/tournaments/${esc(tr.id)}" class="btn alt sm">Открыть турнир</a>` : ""}
                <button type="button" class="btn alt sm" style="color:#b91c1c" data-tndel="${esc(tr.id)}">Удалить</button>
              </div>
            </div>
          </div>`;
        }).join("") : '<div class="empty">Турниров межсезонья пока нет.</div>'}
      </div>

      <div class="panel">
        <h3>Все сборы клубов (${allCamps.length})</h3>
        ${allCamps.length ? `
          <div class="wrap">
            <table>
              <thead>
                <tr>
                  <th>Клуб</th>
                  <th>Сезон</th>
                  <th>Место</th>
                  <th>Даты</th>
                  <th>Отель</th>
                  <th>Состав</th>
                  <th>Бюджет</th>
                  <th>Статус</th>
                </tr>
              </thead>
              <tbody>
                ${allCamps.map((c) => `
                  <tr>
                    <td><b>${esc(c.teamName || c.teamId)}</b></td>
                    <td>${c.campType === "winter" ? "❄️ Зима" : "☀️ Лето"}</td>
                    <td>${esc(c.country)}, ${esc(c.city)}</td>
                    <td>${fmtDateRu(c.startDate)} — ${fmtDateRu(c.endDate)} (${c.nights} н.)</td>
                    <td>${esc(c.hotelName)}</td>
                    <td>${c.playerIds?.length || 0} игр. / не едут: ${c.excludedPlayers?.length || 0}</td>
                    <td><b>${fmtEur(c.totalCost)}</b></td>
                    <td>${esc(CAMP_STATUS_LABELS[c.status]?.text || c.status)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty">Клубы пока не оформляли сборы.</div>`}
      </div>
    </div>
  `;

  const renderTeamGrid = () => {
    const grid = ab.querySelector("#tn_team_grid") as HTMLElement;
    const q = teamSearch.trim().toLowerCase();
    const list = teams.filter((t: any) => {
      if (compFilter === "rpl" && t.comp !== "rpl") return false;
      if (compFilter === "fnl" && t.comp !== "fnl") return false;
      if (compFilter === "media" && !String(t.comp || "").startsWith("media")) return false;
      if (compFilter === "other" && ["rpl", "fnl", "media", "media_div2"].includes(t.comp)) return false;
      if (q && !String(t.name || "").toLowerCase().includes(q)) return false;
      return true;
    });
    grid.innerHTML = list
      .map(
        (t: any) => `
      <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer">
        <input type="checkbox" class="tn_tm" value="${esc(t.id)}" ${selectedIds.has(t.id) ? "checked" : ""} style="width:auto">
        <span>${esc(t.name)}</span>
      </label>
    `
      )
      .join("");
    grid.querySelectorAll<HTMLInputElement>(".tn_tm").forEach((chk) => {
      chk.onchange = () => {
        if (chk.checked) selectedIds.add(chk.value);
        else selectedIds.delete(chk.value);
        const cnt = ab.querySelector("#tn_sel_cnt");
        if (cnt) cnt.textContent = String(selectedIds.size);
      };
    });
  };
  renderTeamGrid();

  ab.querySelectorAll<HTMLButtonElement>("[data-qp]").forEach((btn) => {
    btn.onclick = () => {
      const qp = quickPlaces[Number(btn.dataset.qp)];
      if (!qp) return;
      (ab.querySelector("#tn_country") as HTMLInputElement).value = qp.country;
      (ab.querySelector("#tn_city") as HTMLInputElement).value = qp.city;
      (ab.querySelector("#tn_stadium") as HTMLInputElement).value = qp.stadium;
    };
  });
  (ab.querySelector("#tn_comp_filter") as HTMLSelectElement).onchange = (ev) => {
    compFilter = (ev.target as HTMLSelectElement).value;
    renderTeamGrid();
  };
  (ab.querySelector("#tn_team_search") as HTMLInputElement).oninput = (ev) => {
    teamSearch = (ev.target as HTMLInputElement).value;
    renderTeamGrid();
  };
  (ab.querySelector("#tn_pause") as HTMLSelectElement).onchange = (ev) => {
    const v = (ev.target as HTMLSelectElement).value;
    (ab.querySelector("#tn_date") as HTMLInputElement).value = v === "summer" ? "2027-06-25" : "2027-01-22";
    (ab.querySelector("#tn_end_date") as HTMLInputElement).value = v === "summer" ? "2027-07-08" : "2027-02-05";
  };

  ab.querySelector("#cc_add")?.addEventListener("click", async () => {
    const r = await helpers.act(
      () =>
        helpers.api("/admin/club/custom", {
          name: (ab.querySelector("#cc_name") as HTMLInputElement)?.value || "",
          city: (ab.querySelector("#cc_city") as HTMLInputElement)?.value || "",
          country: (ab.querySelector("#cc_country") as HTMLInputElement)?.value || "",
        }),
      "Клуб создан"
    );
    if (r) helpers.refreshAdmin();
  });

  ab.querySelector("#tn_create")?.addEventListener("click", async () => {
    const r = await helpers.act(
      () =>
        helpers.api("/admin/tournament", {
          name: (ab.querySelector("#tn_name") as HTMLInputElement)?.value || "",
          pauseType: (ab.querySelector("#tn_pause") as HTMLSelectElement)?.value || "winter",
          country: (ab.querySelector("#tn_country") as HTMLInputElement)?.value || "",
          city: (ab.querySelector("#tn_city") as HTMLInputElement)?.value || "",
          stadium: (ab.querySelector("#tn_stadium") as HTMLInputElement)?.value || "",
          startDate: (ab.querySelector("#tn_date") as HTMLInputElement)?.value || "",
          endDate: (ab.querySelector("#tn_end_date") as HTMLInputElement)?.value || "",
          matchIntervalDays: Number((ab.querySelector("#tn_interval") as HTMLInputElement)?.value || 3),
          prizePool: Number((ab.querySelector("#tn_prize") as HTMLInputElement)?.value || 0),
          description: (ab.querySelector("#tn_desc") as HTMLInputElement)?.value || "",
          teamIds: [...selectedIds],
          autoAcceptUnowned: (ab.querySelector("#tn_auto_ai") as HTMLInputElement)?.checked !== false,
          generateNow: !!(ab.querySelector("#tn_gen_now") as HTMLInputElement)?.checked,
        }),
      "Турнир создан и приглашения отправлены"
    );
    if (r) helpers.refreshAdmin();
  });

  ab.querySelectorAll<HTMLButtonElement>("[data-tngen]").forEach((btn) => {
    btn.onclick = async () => {
      const id = btn.dataset.tngen || "";
      const r = await helpers.act(
        () => helpers.api(`/admin/tournament/${encodeURIComponent(id)}/generate`, {}),
        "Расписание турнира сформировано!"
      );
      if (r) helpers.refreshAdmin();
    };
  });

  ab.querySelectorAll<HTMLButtonElement>("[data-tndel]").forEach((btn) => {
    btn.onclick = async () => {
      const id = btn.dataset.tndel || "";
      const r = await helpers.act(
        () => helpers.api(`/admin/tournament/${encodeURIComponent(id)}`, {}, "DELETE"),
        "Турнир удалён"
      );
      if (r) helpers.refreshAdmin();
    };
  });
}

async function renderPublicTournamentsPage(
  app: HTMLElement,
  preselectId: string | undefined,
  helpers: CampsClientHelpers
) {
  ensureCampsStyles();
  app.innerHTML = `<div class="panel">Загружаем зимние и летние турниры...</div>`;
  const data = await helpers.api("/tournaments").catch(() => ({ tournaments: [] }));
  const trns: any[] = data.tournaments || [];
  if (!trns.length) {
    app.innerHTML = `
      <div class="panel">
        <h1 style="margin-top:0">Зимние и летние турниры</h1>
        <div class="empty">Турниры межсезонья пока не назначены администратором.</div>
      </div>
    `;
    return;
  }

  const activeTrn = trns.find((x) => x.id === preselectId) || trns[0];
  const [tb, fxList] = await Promise.all([
    helpers.api(`/table/${encodeURIComponent(activeTrn.compId)}`).catch(() => []),
    helpers.api(`/fixtures?comp=${encodeURIComponent(activeTrn.compId)}&compact=1`).catch(() => []),
  ]);

  const invList: any[] = activeTrn.invitationsList || [];

  app.innerHTML = `
    <div class="cmp-wrap">
      <div class="cmp-hero">
        <div>
          <div class="cmp-hero-eyebrow">${activeTrn.pauseType === "winter" ? "❄️ Зимний турнир межсезонья" : "☀️ Летний турнир межсезонья"}</div>
          <h1 class="cmp-hero-title" style="margin:0 0 6px">${esc(activeTrn.name)}</h1>
          <div class="cmp-hero-sub">
            ${esc(activeTrn.country)}, г. ${esc(activeTrn.city)} · ${esc(activeTrn.stadium || "")} · ${fmtDateRu(activeTrn.startDate)} — ${fmtDateRu(activeTrn.endDate || activeTrn.startDate)}
            ${activeTrn.prizePool > 0 ? ` · Призовой фонд: ${fmtEur(activeTrn.prizePool)}` : ""}
          </div>
        </div>
        <div class="cmp-kpis">
          <div class="cmp-kpi">
            <div class="cmp-kpi-lbl">Участники</div>
            <div class="cmp-kpi-val">${activeTrn.acceptedCount || 0}</div>
          </div>
          <div class="cmp-kpi">
            <div class="cmp-kpi-lbl">Матчи</div>
            <div class="cmp-kpi-val">${(fxList || []).length}</div>
          </div>
        </div>
      </div>

      ${trns.length > 1 ? `
        <div class="tabs">
          ${trns.map((t) => `<a href="#/tournaments/${esc(t.id)}" class="btn alt sm ${t.id === activeTrn.id ? "on" : ""}" style="${t.id === activeTrn.id ? "background:var(--deep);color:#fff" : ""}">${t.pauseType === "winter" ? "❄️" : "☀️"} ${esc(t.name)}</a>`).join("")}
        </div>
      ` : ""}

      <div class="cmp-grid-2">
        <div class="panel">
          <h3 style="margin-top:0">Турнирная таблица</h3>
          ${Array.isArray(tb) && tb.length ? `
            <div class="wrap">
              <table>
                <thead>
                  <tr><th>#</th><th>Команда</th><th>И</th><th>В</th><th>Н</th><th>П</th><th>Мячи</th><th>О</th></tr>
                </thead>
                <tbody>
                  ${tb.map((r: any) => `
                    <tr>
                      <td><b>${r.pos}</b></td>
                      <td>
                        <div class="row" style="gap:6px;align-items:center">
                          ${r.logo ? `<img src="${esc(r.logo)}" alt="" style="width:20px;height:20px;object-fit:contain">` : ""}
                          <a href="#/team/${esc(r.id)}"><b>${esc(r.name)}</b></a>
                        </div>
                      </td>
                      <td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td>
                      <td>${r.gf}:${r.ga}</td>
                      <td><b>${r.pts}</b></td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : `<div class="empty">Участники ещё формируются.</div>`}

          <h4 style="margin:14px 0 8px">Статус приглашений</h4>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${invList.map((x) => `
              <div class="row sp" style="padding:6px 10px;border:1px solid var(--line);border-radius:6px;font-size:13px">
                <div class="row" style="gap:6px;align-items:center">
                  ${x.teamLogo ? `<img src="${esc(x.teamLogo)}" alt="" style="width:18px;height:18px;object-fit:contain">` : ""}
                  <b>${esc(x.teamName)}</b>
                </div>
                <span style="font-weight:600;color:${x.status === "accepted" ? "#15803d" : x.status === "declined" ? "#b91c1c" : "#b45309"}">
                  ${x.status === "accepted" ? "✅ Участвует" : x.status === "declined" ? "❌ Отказался" : "⏳ Приглашён"}
                </span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="panel">
          <h3 style="margin-top:0">Календарь матчей</h3>
          ${Array.isArray(fxList) && fxList.length ? `
            <div style="display:flex;flex-direction:column;gap:8px">
              ${fxList.map((f: any) => `
                <a href="#/match/${esc(f.id)}" style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:8px;background:#fff;color:inherit;text-decoration:none">
                  <div>
                    <div class="small muted">${f.round}-й тур · ${fmtDateRu(f.gameDate || f.date)} ${esc(f.time || "")}</div>
                    <div style="font-weight:700;margin-top:2px">${esc(f.homeName || helpers.teamName(f.home))} — ${esc(f.awayName || helpers.teamName(f.away))}</div>
                  </div>
                  <div style="font:700 15px Unbounded,sans-serif;color:var(--deep);white-space:nowrap">
                    ${f.status === "done" ? `${f.hg}:${f.ag}` : f.status === "live" ? "LIVE" : "—:—"}
                  </div>
                </a>
              `).join("")}
            </div>
          ` : `<div class="empty">Расписание матчей ещё не сформировано администратором.</div>`}
        </div>
      </div>
    </div>
  `;
}

if (typeof window !== "undefined") {
  window.__RPL_CAMPS__ = {
    renderClubCampsTab,
    renderAdminTournamentsTab,
    renderPublicTournamentsPage,
  };
}
