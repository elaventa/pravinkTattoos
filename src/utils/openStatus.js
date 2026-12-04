// Works out whether a studio is open right now, in Goa time (IST),
// whatever time zone the visitor is in.
const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

const fmt = (h) => {
    const hour = Math.floor(h);
    const min = Math.round((h - hour) * 60);
    const ampm = hour >= 12 && hour < 24 ? "pm" : "am";
    const h12 = hour % 12 === 0 ? 12 : hour % 12;
    return min ? `${h12}:${String(min).padStart(2, "0")} ${ampm}` : `${h12} ${ampm}`;
};

export const nowInGoa = (date = new Date()) => {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).formatToParts(date);
    const get = (t) => parts.find((p) => p.type === t)?.value;
    return {
        day: get("weekday").toLowerCase().slice(0, 3),
        hour: Number(get("hour")) % 24 + Number(get("minute")) / 60,
    };
};

/** -> { open: bool, label: "Open now · closes 11 pm" } or null if hours unknown */
export const getOpenStatus = (hours, date = new Date()) => {
    if (!hours) return null;
    if (hours.closed) return { open: false, label: hours.closed };
    if (hours === "24/7") return { open: true, label: "Open 24 hours" };
    const { day, hour } = nowInGoa(date);
    const today = hours[day];
    if (today && hour >= today[0] && hour < today[1]) {
        return { open: true, label: `Open now · closes ${fmt(today[1])}` };
    }
    // find the next opening time
    const start = DAYS.indexOf(day);
    for (let i = 0; i < 8; i++) {
        const d = DAYS[(start + i) % 7];
        const h = hours[d];
        if (!h) continue;
        if (i === 0 && hour < h[0]) return { open: false, label: `Closed · opens ${fmt(h[0])}` };
        if (i === 1) return { open: false, label: `Closed · opens ${fmt(h[0])} tomorrow` };
        if (i > 1) return { open: false, label: `Closed · opens ${d[0].toUpperCase() + d.slice(1)} ${fmt(h[0])}` };
    }
    return { open: false, label: "Closed" };
};

/** Weekly hours as display rows, e.g. [["Mon – Sat", "10 am – 11 pm"], ["Sun", "10 am – 9 pm"]] */
export const hoursRows = (hours) => {
    if (!hours) return [];
    if (hours.closed) return [["Every day", "Temporarily closed"]];
    if (hours === "24/7") return [["Every day", "Open 24 hours"]];
    const order = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
    const rows = [];
    order.forEach((d) => {
        const h = hours[d];
        const text = h ? `${fmt(h[0])} – ${fmt(h[1])}` : "Closed";
        const last = rows[rows.length - 1];
        const label = d[0].toUpperCase() + d.slice(1);
        if (last && last.text === text) last.to = label;
        else rows.push({ from: label, to: null, text });
    });
    if (rows.length === 1 && rows[0].from === "Mon" && rows[0].to === "Sun") {
        return [["Every day", rows[0].text]];
    }
    return rows.map((r) => [r.to ? `${r.from} – ${r.to}` : r.from, r.text]);
};
