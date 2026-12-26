const fs = require('fs'), path = require('path');

const SHOT_MAP = {
  open_course_switcher: ['today', 'onboarding'],
  show_cs_suite: ['papers', 'plan'],
  show_cma_suite: ['papers', 'plan'],
  show_school_hub: ['papers', 'plan'],
  show_bpt_mbbs: ['papers', 'plan'],
  show_engineering_hub: ['papers', 'plan'],
  show_commerce_college: ['papers', 'plan'],
  show_neet_suite: ['pt', 'papers'],
  show_jee_suite: ['pt', 'papers'],
  show_upsc_suite: ['papers', 'plan'],
  show_defense_suite: ['papers', 'plan'],
  demo_stream_switch: ['today', 'onboarding'],
  demo_level_switch: ['onboarding', 'today'],
  toggle_dark_mode: ['today', 'plan'],
  demo_offline_mode: ['today', 'papers'],
  demo_zero_ads: ['today', 'partner'],
  demo_buddy_lock: ['partner', 'today'],
  demo_spaced_revision: ['rep', 'qr'],
  demo_weightage_stars: ['star', 'guide'],
  demo_ai_tutor: ['ai', 'icai'],
  demo_homework_audit: ['hw', 'results'],
  demo_lecture_clipper: ['ai', 'log'],
  demo_partner_leaderboard: ['partner', 'log'],
  demo_pace_calculator: ['calc', 'plan'],
  demo_pricing_cards: ['partner', 'today'],
  demo_attempt_pass: ['plan', 'today'],
  demo_referral_system: ['partner', 'today'],
  demo_special_category: ['today', 'partner'],
  demo_founder_card: ['today', 'onboarding'],
  demo_challenge_dashboard: ['today', 'plan']
};

function safeShot(dir, name) {
  const s = name && fs.existsSync(path.join(dir, 'shots', name + '.png')) ? name : 'today';
  return s;
}

function splitVo(vo, count) {
  const sents = String(vo || '').replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]*/g) || [String(vo || '')];
  const clean = sents.map(x => x.trim()).filter(Boolean);
  if (clean.length <= count) {
    const out = clean.slice();
    while (out.length < count) out.push('');
    return out;
  }
  const out = Array.from({ length: count }, () => []);
  clean.forEach((s, idx) => {
    const bucket = Math.min(count - 1, Math.floor((idx * count) / clean.length));
    out[bucket].push(s);
  });
  return out.map(arr => arr.join(' ').trim());
}

function adaptExtra(dir, e) {
  const pair = SHOT_MAP[e.screen_action] || ['today', 'papers'];
  const s1 = safeShot(dir, pair[0]);
  const s2 = safeShot(dir, pair[1]);
  const parts = splitVo(e.voiceover || e.hook || e.title, 4);
  const tagLine = Array.isArray(e.tags) && e.tags.length
    ? e.tags.map(t => (String(t).startsWith('#') ? t : '#' + t)).join(' ')
    : '';
  let cap = String(e.caption || e.title || '');
  if (tagLine && !/#/.test(cap)) cap += '\n\n' + tagLine;
  return {
    day: Number(e.day),
    title: e.title || ('Studify Day ' + e.day),
    caption: cap,
    cover: e.hook || e.title || ('Day ' + e.day),
    voiceover: e.voiceover || '',
    scenes: [
      { type: 'text', title: e.hook || e.title, sub: '', w: 3, vo: parts[0] },
      { type: 'text', title: e.title, sub: '', w: 3, vo: parts[1] },
      { type: 'shot', shot: s1, title: 'Studify', caption: e.title, w: 5, vo: parts[2] },
      { type: 'shot', shot: s2, title: 'Studify', caption: 'Free • Zero Ads • Built for Indian Exams', w: 5, vo: parts[3] },
      { type: 'cta', title: 'Try Studify Free Today', sub: 'Link in bio · studify.studifyca-official.workers.dev', w: 4, vo: '' }
    ]
  };
}

module.exports = function getVideo(day, dir = __dirname) {
  const d = Number(day);
  const vPath = path.join(dir, 'videos.json');
  if (fs.existsSync(vPath)) {
    const vids = JSON.parse(fs.readFileSync(vPath, 'utf8'));
    const found = vids.find(x => Number(x.day) === d);
    if (found) return found;
  }
  const exPath = path.join(dir, 'reels_31_to_60.json');
  if (fs.existsSync(exPath)) {
    const extra = JSON.parse(fs.readFileSync(exPath, 'utf8'));
    const foundEx = extra.find(x => Number(x.day) === d);
    if (foundEx) return adaptExtra(dir, foundEx);
  }
  return null;
};
