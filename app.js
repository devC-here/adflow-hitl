/* AdFlow HITL — Zero-API-cost client-side Creative Automation Studio */
(function (root) {
  'use strict';

  var STORAGE_KEY = 'adflow_hitl_state_v1';

  var PRESETS = {
    skincare: {
      id: 'skincare',
      label: 'DTC Skincare',
      badge: 'E-Commerce · Meta / TikTok',
      tagline: 'Barrier-repair serum for sensitive, over-exfoliated skin',
      targetCpa: 38,
      brief: {
        product: 'LumiBarrier Ceramide Serum',
        category: 'DTC Skincare',
        audience: 'Adults 24–42 with stinging, flaky, or over-exfoliated skin who are tired of 7-step routines',
        promise: '3:1:1 bio-identical ceramide complex + oat beta-glucan formulated to visibly calm redness and support the moisture barrier in 14 days without fragrance or sting',
        channel: 'TikTok / Reels',
        ctaGoal: 'Shop Starter Kit — 20% Off',
        taboos: 'miracle cure, guaranteed overnight, heals eczema, 100% permanent, FDA-approved cure'
      },
      painPoints: [
        {
          id: 'P-1',
          pain: 'Active acids leave skin burning before big days',
          trigger: 'Morning makeup catches on dry patches',
          severity: 'High',
          quote: '"I tried three trending serums and my cheeks felt raw all week."'
        },
        {
          id: 'P-2',
          pain: 'Decision fatigue from conflicting influencer routines',
          trigger: 'Bathroom shelf full of half-used dropper bottles',
          severity: 'High',
          quote: '"I do not want 7 layers—just one calming step that behaves under SPF."'
        },
        {
          id: 'P-3',
          pain: 'Fragrance and heavy occlusives trigger breakouts',
          trigger: 'Reapplying moisturizer at 3 PM',
          severity: 'Medium',
          quote: '"Everything either stings right away or clogs my chin."'
        }
      ],
      competitors: [
        {
          id: 'C-1',
          name: 'GlassGlow Labs',
          claim: 'Instant glass skin overnight with 20% acid complex',
          gap: 'Leads with irritation risk; counter with calm barrier-first recovery',
          risk: 'High'
        },
        {
          id: 'C-2',
          name: 'VelvetDerm',
          claim: 'Luxury dermatologist-inspired jar for $145',
          gap: 'High price with vague ratios; publish exact 3:1:1 lipid spec',
          risk: 'Low'
        },
        {
          id: 'C-3',
          name: 'DewDrop Daily',
          claim: 'Hyaluronic hydration for every skin type',
          gap: 'Humectant alone evaporates; pair hydration with ceramide seal',
          risk: 'Med'
        }
      ],
      telemetry: { ctr: 2.1, cpa: 41, hold: 34, fatigue: 40 }
    },
    saas: {
      id: 'saas',
      label: 'B2B SaaS',
      badge: 'DevTools · LinkedIn / Meta',
      tagline: 'Automated incident triage & Slack runbooks for lean SRE teams',
      targetCpa: 115,
      brief: {
        product: 'RelayOps Incident Copilot',
        category: 'B2B SaaS / DevOps',
        audience: 'Engineering Managers & SRE Leads at 40–400 person teams buried in noisy PagerDuty alerts',
        promise: 'Correlates deploys, logs, and past postmortems inside Slack within 30 seconds so on-call engineers cut repetitive triage time by up to 48%',
        channel: 'LinkedIn Paid Social',
        ctaGoal: 'Start 14-Day Sandbox Trial',
        taboos: 'zero downtime forever, eliminates all bugs, 100% autonomous prod deploys, guaranteed SLA perfection'
      },
      painPoints: [
        {
          id: 'P-1',
          pain: '3 AM alert storms from duplicate symptoms',
          trigger: 'One bad retry spike fires 47 Slack notifications',
          severity: 'High',
          quote: '"We lose the first 25 minutes of every outage just figuring out which deploy moved."'
        },
        {
          id: 'P-2',
          pain: 'Runbooks rot inside stale wiki folders',
          trigger: 'Junior engineer paged for an unfamiliar service',
          severity: 'High',
          quote: '"Only two senior engineers actually know the recovery steps."'
        },
        {
          id: 'P-3',
          pain: 'Postmortems take half a Friday to write manually',
          trigger: 'VP asks for incident timeline before Monday standup',
          severity: 'Medium',
          quote: '"Copy-pasting Slack threads into docs feels like unpaid detective work."'
        }
      ],
      competitors: [
        {
          id: 'C-1',
          name: 'AlertStack AI',
          claim: 'Autonomous AI fixes production incidents while you sleep',
          gap: 'Teams reject blind auto-remediation; champion human-in-the-loop approvals',
          risk: 'High'
        },
        {
          id: 'C-2',
          name: 'WikiRun Pro',
          claim: 'Centralized runbook repository for enterprises',
          gap: 'Passive docs fail during outages; deliver live context inside Slack',
          risk: 'Low'
        },
        {
          id: 'C-3',
          name: 'MetricPulse',
          claim: '100+ observability dashboards in one pane',
          gap: 'More charts increase MTTR; synthesize a single root-cause hypothesis',
          risk: 'Med'
        }
      ],
      telemetry: { ctr: 1.7, cpa: 128, hold: 31, fatigue: 36 }
    },
    quant: {
      id: 'quant',
      label: 'Quant Trading Tool',
      badge: 'FinTech · YouTube / X',
      tagline: 'Walk-forward regime validation & overfitting guardrails for systematic traders',
      targetCpa: 64,
      brief: {
        product: 'SigmaDesk Backtest Studio',
        category: 'Quant Trading Tool',
        audience: 'Independent systematic traders and small research desks validating futures, FX, or equity alphas',
        promise: 'Built-in walk-forward splits, slippage stress tests, and deflated Sharpe diagnostics help surface fragile strategies before paper or live capital is committed',
        channel: 'YouTube Shorts',
        ctaGoal: 'Run Free Strategy Audit',
        taboos: 'guaranteed profit, risk-free returns, effortless passive income, beat the market every month, never lose'
      },
      painPoints: [
        {
          id: 'P-1',
          pain: 'Curve-fitted backtests collapse on day one of live trading',
          trigger: 'Equity curve looks linear until fees and next-bar fills hit',
          severity: 'High',
          quote: '"Every strategy with Sharpe 3.0 died the moment I added realistic slippage."'
        },
        {
          id: 'P-2',
          pain: 'Hidden lookahead bias in DIY notebooks',
          trigger: 'Resampling indicator windows leaks future closes',
          severity: 'High',
          quote: '"Spent three weekends debugging a join that faked half my returns."'
        },
        {
          id: 'P-3',
          pain: 'No regime breakdown across calm vs. vol-shock windows',
          trigger: 'Single sudden drawdown wipes 4 months of gains',
          severity: 'Medium',
          quote: '"I need to know when a signal breaks, not just its headline average."'
        }
      ],
      competitors: [
        {
          id: 'C-1',
          name: 'AlphaBot Signals',
          claim: 'Guaranteed 18% monthly returns with plug-and-play AI',
          gap: 'Severe regulatory & trust backlash; lead with transparent falsification checks',
          risk: 'High'
        },
        {
          id: 'C-2',
          name: 'ChartScript Cloud',
          claim: 'Fast visual strategy builder with backtest metrics',
          gap: 'Optimizes headline return; add deflated Sharpe & leakage audits',
          risk: 'Med'
        },
        {
          id: 'C-3',
          name: 'DIY Spreadsheet Kits',
          claim: 'Free templates for historical trade tracking',
          gap: 'Brittle at scale with zero slippage modeling or parameter stability maps',
          risk: 'Low'
        }
      ],
      telemetry: { ctr: 2.3, cpa: 58, hold: 37, fatigue: 29 }
    }
  };

  var ANGLE_DEFS = [
    { type: 'Pattern Interrupt', emotion: 'Curiosity + pause', lever: 'Unexpected visual contrast' },
    { type: 'Enemy / Myth-Bust', emotion: 'Skepticism + relief', lever: 'Debunk category cliche' },
    { type: 'Proof First', emotion: 'Trust + clarity', lever: 'Show concrete mechanism early' },
    { type: 'Pain Agitation', emotion: 'Recognition', lever: 'Mirror exact trigger moment' },
    { type: 'Cost of Inaction', emotion: 'Pragmatic urgency', lever: 'Quantify wasted cycles' },
    { type: 'Founder POV', emotion: 'Credibility', lever: 'Behind-the-build rationale' }
  ];

  var RISKY_RULES = [
    { pattern: /\bguaranteed?\b/gi, severity: 'BLOCKER', reason: 'Absolute outcome guarantee triggers ad-network rejection and legal risk.', soften: 'designed to support' },
    { pattern: /\b100%\s*(effective|safe|autonomous|permanent|free of risk)?\b/gi, severity: 'BLOCKER', reason: 'Unqualified 100% claim cannot be substantiated across cohorts.', soften: 'consistently tested' },
    { pattern: /\brisk[-\s]?free\b/gi, severity: 'BLOCKER', reason: 'Financial and performance ads prohibit "risk-free" wording.', soften: 'lower-friction' },
    { pattern: /\b(miracle|magic|secret hack)\b/gi, severity: 'BLOCKER', reason: 'Sensationalized claim lowers trust and violates platform policy.', soften: 'practical' },
    { pattern: /\bcures?\b/gi, severity: 'BLOCKER', reason: 'Medical cure claim requires regulatory approval.', soften: 'helps calm' },
    { pattern: /\bheals?\b/gi, severity: 'WARN', reason: 'Implies therapeutic outcome; prefer cosmetic or functional phrasing.', soften: 'supports' },
    { pattern: /\bovernight\b/gi, severity: 'WARN', reason: 'Timeframe exaggeration draws skepticism and policy flags.', soften: 'over 14 days of consistent use' },
    { pattern: /\beffortless(ly)?\b/gi, severity: 'WARN', reason: 'Overpromises zero effort; explain workflow reduction instead.', soften: 'streamlined' },
    { pattern: /\bpassive income\b/gi, severity: 'BLOCKER', reason: 'High-risk financial promise flagged across Meta/YouTube/X.', soften: 'systematic research workflow' },
    { pattern: /\bnever lose(s)?\b/gi, severity: 'BLOCKER', reason: 'Eliminates loss disclaimer requirements.', soften: 'stress-test downside scenarios' },
    { pattern: /\bact now or\b/gi, severity: 'WARN', reason: 'Aggressive coercive urgency risks brand fatigue.', soften: 'when you are ready to test,' },
    { pattern: /\bdoctors hate\b/gi, severity: 'BLOCKER', reason: 'Classic clickbait phrase blacklisted by paid social reviewers.', soften: 'specialists often overlook' },
    { pattern: /\beliminates all\b/gi, severity: 'BLOCKER', reason: 'Absolute elimination claim overreaches real-world performance.', soften: 'reduces repetitive' },
    { pattern: /\bbeat the market\b/gi, severity: 'BLOCKER', reason: 'Implies forward return guarantee in trading creatives.', soften: 'evaluate strategy robustness' }
  ];

  var STRICT_EXTRA_RULES = [
    { pattern: /\binstant(ly)?\b/gi, severity: 'WARN', reason: 'Strict legal mode flags unqualified speed claims ("instant").', soften: 'rapidly' },
    { pattern: /\bbest\b/gi, severity: 'WARN', reason: 'Strict legal mode requires substantiation for comparative superlatives.', soften: 'purpose-built' },
    { pattern: /\balways\b/gi, severity: 'WARN', reason: 'Strict legal mode softens universal adverbs.', soften: 'typically' },
    { pattern: /\bproven\b/gi, severity: 'WARN', reason: 'Strict legal mode asks for study citation alongside "proven".', soften: 'benchmarked' }
  ];

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function hashString(str) {
    var h = 2166136261;
    var s = String(str || '');
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function truncate(str, n) {
    var s = String(str || '').trim();
    if (s.length <= n) return s;
    return s.slice(0, Math.max(0, n - 1)).trim() + '…';
  }

  function parseTaboos(tabooStr) {
    return String(tabooStr || '')
      .split(',')
      .map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length >= 2; });
  }

  function scanCompliance(text, tabooStr, strictness) {
    var src = String(text || '');
    var findings = [];
    var seen = {};
    var level = Number(strictness == null ? 65 : strictness);

    function addFinding(phrase, severity, reason, soften, source) {
      var key = phrase.toLowerCase() + '|' + source;
      if (seen[key]) return;
      seen[key] = true;
      findings.push({ phrase: phrase, severity: severity, reason: reason, soften: soften || 'review claim', source: source });
    }

    RISKY_RULES.forEach(function (rule) {
      rule.pattern.lastIndex = 0;
      var m;
      while ((m = rule.pattern.exec(src)) !== null) {
        addFinding(m[0], rule.severity, rule.reason, rule.soften, 'policy');
      }
    });

    if (level >= 60) {
      STRICT_EXTRA_RULES.forEach(function (rule) {
        rule.pattern.lastIndex = 0;
        var m;
        while ((m = rule.pattern.exec(src)) !== null) {
          addFinding(m[0], level >= 85 ? 'BLOCKER' : rule.severity, rule.reason, rule.soften, 'strictness');
        }
      });
    }

    parseTaboos(tabooStr).forEach(function (phrase) {
      var idx = src.toLowerCase().indexOf(phrase.toLowerCase());
      if (idx !== -1) {
        addFinding(src.slice(idx, idx + phrase.length), 'BLOCKER', 'Matches Stage 1 brand taboo guardrail.', 'remove or reframe claim', 'taboo');
      }
    });

    var blockers = findings.filter(function (f) { return f.severity === 'BLOCKER'; }).length;
    var warns = findings.length - blockers;
    var score = Math.max(0, 100 - blockers * 28 - warns * 9);
    return { findings: findings, blockers: blockers, warns: warns, score: score };
  }

  function softenClaims(text, tabooStr, strictness) {
    var out = String(text || '');
    var level = Number(strictness == null ? 65 : strictness);
    var changed = 0;

    RISKY_RULES.forEach(function (rule) {
      rule.pattern.lastIndex = 0;
      out = out.replace(rule.pattern, function () {
        changed += 1;
        return rule.soften;
      });
    });

    if (level >= 60) {
      STRICT_EXTRA_RULES.forEach(function (rule) {
        rule.pattern.lastIndex = 0;
        out = out.replace(rule.pattern, function () {
          changed += 1;
          return rule.soften;
        });
      });
    }

    parseTaboos(tabooStr).forEach(function (phrase) {
      var escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      var rx = new RegExp(escaped, 'gi');
      out = out.replace(rx, function () {
        changed += 1;
        return '[qualified claim]';
      });
    });

    return { text: out, changed: changed };
  }

  function scoreHook(hook, state) {
    var text = String(hook.text || '').trim();
    var brief = state.brief || {};
    var score = 58;
    var len = text.length;
    if (len >= 42 && len <= 125) score += 12;
    else if (len >= 28 && len <= 165) score += 6;
    else score -= 6;

    if (/\d/.test(text)) score += 7;
    if (/\?|—|:/.test(text)) score += 5;

    var pains = state.painPoints || [];
    var lower = text.toLowerCase();
    var painHit = pains.some(function (p) {
      var words = String(p.pain || '').toLowerCase().split(/\W+/).filter(function (w) { return w.length >= 5; });
      return words.some(function (w) { return lower.indexOf(w) !== -1; });
    });
    if (painHit) score += 6;

    var firstBrandWord = String(brief.product || '').split(/\s+/)[0].toLowerCase();
    if (firstBrandWord && firstBrandWord.length >= 3 && lower.indexOf(firstBrandWord) !== -1) score += 3;

    if (hook.origin === 'custom') score += 4;
    if (hook.origin === 'mutated') score += 6;
    if (hook.angle === 'Pattern Interrupt' || hook.angle === 'Proof First') score += 2;

    var comp = scanCompliance(text, brief.taboos, (state.sliders && state.sliders.compliance) || 65);
    score -= comp.blockers * 18 + comp.warns * 5;

    return Math.max(22, Math.min(98, Math.round(score)));
  }

  function possessive(name) {
    var s = String(name || 'competitors').trim();
    return /s$/i.test(s) ? s + "'" : s + "'s";
  }

  function extractBriefKeywords(state) {
    var pains = (state.painPoints || []).slice().sort(function (a, b) {
      var r = { High: 3, Medium: 2, Low: 1 };
      return (r[b.severity] || 0) - (r[a.severity] || 0);
    });
    var topPain = pains[0] || { pain: 'wasted effort and unclear results', trigger: 'mid-week crunch' };
    var altPain = pains[1] || topPain;
    var comps = (state.competitors || []).slice().sort(function (a, b) {
      var r = { High: 3, Med: 2, Low: 1 };
      return (r[b.risk] || 0) - (r[a.risk] || 0);
    });
    var topComp = comps[0] || { name: 'legacy tools', claim: 'big promises with no proof', gap: 'clearer verification' };
    var product = (state.brief.product || 'This product').trim();
    var firstWord = product.split(/\s+/)[0];
    var shortName = firstWord.length >= 6 ? firstWord : product.split(/\s+/).slice(0, 2).join(' ');
    var audience = (state.brief.audience || 'busy buyers').split(/[,;]/)[0].trim();
    var promise = truncate(state.brief.promise || 'a sharper, measurable workflow', 92);
    return {
      product: product,
      shortName: shortName,
      audience: truncate(audience, 48),
      promise: promise,
      topPain: truncate(topPain.pain, 68),
      topTrigger: truncate(topPain.trigger || 'the moment things break', 56),
      altPain: truncate(altPain.pain, 64),
      compName: topComp.name || 'competitors',
      compClaim: truncate(topComp.claim, 58),
      compGap: truncate(topComp.gap, 68),
      channel: state.brief.channel || 'TikTok / Reels',
      ctaGoal: state.brief.ctaGoal || 'Learn More'
    };
  }

  function generateHooksFromBrief(state, seed) {
    var k = extractBriefKeywords(state);
    var rng = mulberry32(hashString(k.product + '|' + k.topPain + '|' + k.compName + '|' + seed));
    var templates = {
      'Pattern Interrupt': [
        'Stop scrolling if "' + k.topTrigger.toLowerCase() + '" keeps happening — ' + k.shortName + ' flips the order.',
        'We threw out the usual ' + k.channel.split('/')[0].trim() + ' pitch and tested 1 change for ' + k.topPain.toLowerCase() + '.',
        '3 seconds to check if ' + possessive(k.compName) + ' "' + truncate(k.compClaim, 34) + '" is quietly costing you results.'
      ],
      'Enemy / Myth-Bust': [
        'Why "' + truncate(k.compClaim, 38) + '" backfires — and what ' + k.shortName + ' uses instead.',
        'Unpopular take: ' + k.compName + ' is optimizing the wrong metric. Focus on ' + k.topPain.toLowerCase() + '.',
        'Most advice for ' + k.topPain.toLowerCase() + ' adds friction. Here is the simpler mechanism.'
      ],
      'Proof First': [
        'Before we talk features: here is how ' + k.shortName + ' tackles ' + k.topPain.toLowerCase() + ' step by step.',
        'Side-by-side in 14 seconds: old workaround vs. ' + k.shortName + ' during ' + k.topTrigger.toLowerCase() + '.',
        'Look at the mechanism first — ' + truncate(k.promise, 62) + '.'
      ],
      'Pain Agitation': [
        'If "' + truncate(k.topPain, 48) + '" sounds like your Tuesday, read this before buying another fix.',
        'That exact moment — ' + k.topTrigger.toLowerCase() + ' — is where ' + k.shortName + ' earns its spot.',
        'Tired of patching "' + truncate(k.altPain, 46) + '"? Here is the root lever to fix first.'
      ],
      'Cost of Inaction': [
        'Every week you ignore "' + truncate(k.topPain, 44) + '", the cleanup bill compounds.',
        'Compare 15 minutes testing ' + k.shortName + ' vs. another month repeating ' + k.topTrigger.toLowerCase() + '.',
        'The hidden tax behind ' + k.compName + ': ' + truncate(k.compGap, 54) + '.'
      ],
      'Founder POV': [
        'We built ' + k.shortName + ' after getting burned by "' + truncate(k.compClaim, 36) + '" ourselves.',
        'Why we deliberately left out hype and focused ' + k.shortName + ' on ' + truncate(k.compGap, 52) + '.',
        'Honest 30-second note from building for ' + k.audience.toLowerCase() + ': start with clarity.'
      ]
    };

    var hooks = ANGLE_DEFS.map(function (def, idx) {
      var list = templates[def.type];
      var pickIdx = Math.floor(rng() * list.length);
      var h = {
        id: 'H-' + String(idx + 1).padStart(2, '0'),
        angle: def.type,
        emotion: def.emotion,
        lever: def.lever,
        text: list[pickIdx],
        thesis: 'Targets "' + truncate(k.topPain, 52) + '" via ' + def.lever.toLowerCase() + ' on ' + k.channel + '.',
        status: idx < 2 ? 'approved' : 'pending',
        origin: 'generated',
        cycle: state.cycle || 1,
        parentId: null,
        score: 0
      };
      h.score = scoreHook(h, state);
      return h;
    });

    return hooks;
  }

  function buildVoiceProfile(sliders) {
    var voice = Number(sliders.voice == null ? 52 : sliders.voice);
    var urgency = Number(sliders.urgency == null ? 48 : sliders.urgency);
    var compliance = Number(sliders.compliance == null ? 65 : sliders.compliance);

    var toneLabel = voice < 34 ? 'Clinical / Analytical' : (voice > 68 ? 'Punchy / Conversational' : 'Balanced Modern');
    var urgencyLabel = urgency < 34 ? 'Soft Educational' : (urgency > 68 ? 'High-Urgency Direct' : 'Confident Direct');
    var compLabel = compliance < 35 ? 'Aggressive Growth' : (compliance > 70 ? 'Strict Legal' : 'Platform-Safe');

    var introTag = voice < 34
      ? 'Evidence-led breakdown:'
      : (voice > 68 ? 'Real talk —' : 'Quick breakdown:');
    var openerTrim = urgency > 70
      ? 'Test this on your next cycle while the intro slot is open.'
      : (urgency < 34 ? 'Bookmark this framework and try it when you are ready.' : 'Put it head-to-head against your current control.');
    var runtimeSec = voice > 70 ? 28 : (voice < 34 ? 42 : 35);
    var claimMode = compliance > 70
      ? 'Qualify every outcome with timeframe & study/test context; avoid superlatives.'
      : (compliance < 35 ? 'Lead with bolder contrast (still check red flags below).' : 'Use measured, verifiable framing with clear disclaimers.');

    return {
      voice: voice,
      urgency: urgency,
      compliance: compliance,
      toneLabel: toneLabel,
      urgencyLabel: urgencyLabel,
      compLabel: compLabel,
      introTag: introTag,
      openerTrim: openerTrim,
      runtimeSec: runtimeSec,
      claimMode: claimMode
    };
  }

  function generateCreativeContent(state, tab, focalHook) {
    var k = extractBriefKeywords(state);
    var p = buildVoiceProfile(state.sliders);
    var hookText = focalHook ? focalHook.text : ('How ' + k.shortName + ' fixes ' + k.topPain.toLowerCase());
    var ctaLine = p.urgency > 70
      ? (k.ctaGoal + ' — limited launch cohort.')
      : (p.urgency < 34 ? (k.ctaGoal + ' — inspect the details at your own pace.') : k.ctaGoal + '.');

    var bridge = p.voice < 34
      ? ('Mechanism note: ' + k.promise + '. Compared with ' + k.compName + ', the key differentiator is ' + k.compGap.toLowerCase() + '.')
      : (p.voice > 68
        ? ('Here is the actual switch: ' + k.promise + '. No bloated routine — just fixing ' + k.compGap.toLowerCase() + '.')
        : ('What changes with ' + k.shortName + ': ' + k.promise + '. Built specifically to close ' + k.compGap.toLowerCase() + '.'));

    var proofLine = p.compliance > 70
      ? 'Results vary by baseline; share real cohort logs, clear timeframes, and explicit constraints.'
      : 'Pair with a live before/after screen capture, timestamp, or side-by-side comparison card.';

    if (tab === 'ugc') {
      var beats = [
        { time: '0–3s', stage: 'Hook', vo: hookText, visual: 'Tight selfie framing, movement on frame 1, bold caption bar.' },
        { time: '3–11s', stage: 'Mirror', vo: p.introTag + ' If "' + k.topPain.toLowerCase() + '" hits during ' + k.topTrigger.toLowerCase() + ', you already know the friction.', visual: 'Quick B-roll reenacting the exact trigger moment.' },
        { time: '11–24s', stage: 'Mechanism', vo: bridge, visual: 'Over-the-shoulder demo or ingredient/UI walkthrough with pointer callout.' },
        { time: '24–' + (p.runtimeSec - 5) + 's', stage: 'Proof', vo: proofLine, visual: 'Split-screen comparison card: old way vs ' + k.shortName + '.' },
        { time: (p.runtimeSec - 5) + '–' + p.runtimeSec + 's', stage: 'CTA', vo: ctaLine + ' ' + p.openerTrim, visual: 'Clean end card with product badge + CTA button cue.' }
      ];
      var text = [
        'FORMAT: UGC Video Script (' + p.runtimeSec + 's) | Channel: ' + k.channel,
        'TONE: ' + p.toneLabel + ' | URGENCY: ' + p.urgencyLabel + ' | COMPLIANCE: ' + p.compLabel,
        'GUARDRAIL: ' + p.claimMode,
        ''
      ].concat(beats.map(function (b) {
        return '[' + b.time + ' · ' + b.stage.toUpperCase() + ']\nVO: ' + b.vo + '\nVISUAL: ' + b.visual + '\n';
      })).join('\n');
      return { text: text, beats: beats };
    }

    if (tab === 'static') {
      var headline = p.urgency > 70
        ? (k.shortName + ': Fix "' + truncate(k.topPain, 38) + '" Now')
        : (p.voice < 34 ? ('A Clearer Fix for ' + truncate(k.topPain, 42)) : ('Done With ' + truncate(k.topPain, 40) + '?'));
      var primary = [
        hookText,
        '',
        bridge,
        '',
        proofLine,
        '',
        ctaLine + ' ' + p.openerTrim
      ].join('\n');
      var desc = k.audience + ' · ' + p.compLabel;
      var textStatic = [
        'FORMAT: Static Ad Copy & Layout Blueprint | Channel: ' + k.channel,
        'TONE: ' + p.toneLabel + ' | URGENCY: ' + p.urgencyLabel + ' | COMPLIANCE: ' + p.compLabel,
        '',
        'HEADLINE: ' + headline,
        'DESCRIPTION: ' + desc,
        'CTA BUTTON: ' + k.ctaGoal,
        '',
        'PRIMARY COPY:',
        primary,
        '',
        'LAYOUT ZONES (1:1 / 4:5 Feed Card):',
        '- Top Strip: Angle badge ("' + (focalHook ? focalHook.angle : 'Core Angle') + '") + high-contrast hook.',
        '- Center Visual: Side-by-side "Before (' + k.compName + ' gap)" vs "' + k.shortName + ' mechanism".',
        '- Bottom Rail: Trust micro-note (' + (p.compliance > 70 ? 'qualified disclaimer' : 'compact proof metric') + ') + CTA pill.'
      ].join('\n');
      return {
        text: textStatic,
        mockup: { headline: headline, primary: hookText + ' ' + bridge, desc: desc, cta: k.ctaGoal, compName: k.compName, shortName: k.shortName, angle: focalHook ? focalHook.angle : 'Core Angle', proofNote: p.compliance > 70 ? 'Qualified disclaimer' : 'Proof callout' }
      };
    }

    var frames = [
      { idx: 1, time: '0–2s', shot: 'Macro Hook Shot', action: 'Interrupt scroll with bold contrast prop', overlay: truncate(hookText, 46), sfx: 'Subtle crisp pop' },
      { idx: 2, time: '2–7s', shot: 'Trigger Close-Up', action: 'Show "' + truncate(k.topTrigger, 32) + '" frustration', overlay: 'Sound familiar?', sfx: 'Ambient tension' },
      { idx: 3, time: '7–14s', shot: 'Mechanism Reveal', action: 'Introduce ' + k.shortName + ' in one clean motion', overlay: truncate(k.promise, 42), sfx: 'Clean whoosh' },
      { idx: 4, time: '14–22s', shot: 'Split Proof Frame', action: 'Compare ' + k.compName + ' gap vs new workflow', overlay: truncate(k.compGap, 40), sfx: 'UI click cue' },
      { idx: 5, time: '22–' + (p.runtimeSec - 5) + 's', shot: 'Qualifier Card', action: 'Display grounded proof / disclaimer line', overlay: p.compliance > 70 ? 'Individual results vary' : 'Tested on real workflow', sfx: 'Soft beat lift' },
      { idx: 6, time: (p.runtimeSec - 5) + '–' + p.runtimeSec + 's', shot: 'End Card + CTA', action: 'Product lockup with single directional arrow', overlay: truncate(ctaLine, 42), sfx: 'Resolve chime' }
    ];
    var textSb = [
      'FORMAT: Short-Form 6-Frame Storyboard (' + p.runtimeSec + 's) | Channel: ' + k.channel,
      'TONE: ' + p.toneLabel + ' | URGENCY: ' + p.urgencyLabel + ' | COMPLIANCE: ' + p.compLabel,
      ''
    ].concat(frames.map(function (f) {
      return 'FRAME ' + f.idx + ' (' + f.time + ') — ' + f.shot + '\n  Action: ' + f.action + '\n  Text Overlay: "' + f.overlay + '"\n  Audio/SFX: ' + f.sfx;
    })).join('\n\n');
    return { text: textSb, frames: frames };
  }

  function diagnoseTelemetry(telemetry, targetCpa) {
    var ctr = Number(telemetry.ctr);
    var cpa = Number(telemetry.cpa);
    var hold = Number(telemetry.hold);
    var fatigue = Number(telemetry.fatigue);
    var target = Number(targetCpa || 40);

    var issues = [];
    if (hold < 30) issues.push({ key: 'hold', severity: 'CRITICAL', title: 'Hook Drop-Off', msg: '3s Hold (' + hold + '%) is under 30%. Mutate opening 0–3s pattern interrupts.' });
    if (fatigue >= 65) issues.push({ key: 'fatigue', severity: 'CRITICAL', title: 'Creative Fatigue', msg: 'Fatigue (' + fatigue + '/100) indicates audience saturation. Fork winning angle into fresh visual framing.' });
    if (cpa > target * 1.15) issues.push({ key: 'cpa', severity: 'CRITICAL', title: 'High-CPA Leak', msg: 'CPA ($' + cpa + ') is above target ($' + target + '). Tighten proof specificity and lower CTA friction.' });
    if (ctr < 1.5) issues.push({ key: 'ctr', severity: 'WATCH', title: 'Soft CTR', msg: 'CTR (' + ctr.toFixed(1) + '%) lags 1.8% benchmark. Sharpen curiosity gap and competitor contrast.' });

    if (issues.length === 0) {
      if (ctr >= 2.2 && hold >= 36 && cpa <= target && fatigue < 50) {
        return {
          code: 'SCALE_WINNER',
          label: 'Scale Winner',
          pillClass: 'tag-ok',
          primaryFix: 'scale',
          summary: 'All telemetry beats target benchmarks. Preserve the winning hook and branch 2 adjacent variations to defend against future fatigue.',
          issues: []
        };
      }
      return {
        code: 'OPTIMIZE',
        label: 'Iterative Lift',
        pillClass: 'tag-angle',
        primaryFix: 'lift',
        summary: 'Metrics sit near target. Run a disciplined mutation cycle testing 1 sharper hook angle and 1 proof-forward variant.',
        issues: []
      };
    }

    var primary = issues[0];
    return {
      code: primary.key.toUpperCase(),
      label: primary.title,
      pillClass: primary.severity === 'CRITICAL' ? 'tag-bad' : 'tag-warn',
      primaryFix: primary.key,
      summary: primary.msg,
      issues: issues
    };
  }

  function computeVariantLeaderboard(state) {
    var active = state.hooks.filter(function (h) { return h.status !== 'rejected'; });
    var pool = active.length ? active : state.hooks.slice();
    var t = state.telemetry;
    var scored = pool.slice().sort(function (a, b) { return b.score - a.score; });

    return scored.map(function (h, idx) {
      var spread = idx === 0 ? 1.18 : (idx === scored.length - 1 ? 0.78 : Math.max(0.84, 1.08 - idx * 0.08));
      var ctr = Math.max(0.2, Number((t.ctr * spread).toFixed(2)));
      var hold = Math.max(8, Math.min(88, Math.round(t.hold * (0.9 + (spread - 0.78) * 0.65))));
      var cpa = Math.max(5, Math.round(t.cpa / Math.max(0.68, spread * 0.96)));
      return {
        id: h.id,
        angle: h.angle,
        text: h.text,
        score: h.score,
        ctr: ctr,
        hold: hold,
        cpa: cpa,
        role: idx === 0 ? 'WINNER' : (idx === scored.length - 1 && scored.length > 1 ? 'LOSER' : 'CONTROL')
      };
    });
  }

  function createSnapshotPayload(state) {
    return deepClone({
      activeStage: state.activeStage,
      presetId: state.presetId,
      pipelineState: state.pipelineState,
      cycle: state.cycle,
      seed: state.seed,
      brief: state.brief,
      painPoints: state.painPoints,
      competitors: state.competitors,
      hooks: state.hooks,
      focalHookId: state.focalHookId,
      creativeTab: state.creativeTab,
      sliders: state.sliders,
      manualCreative: state.manualCreative,
      telemetry: state.telemetry,
      cycleHistory: state.cycleHistory,
      hookFilter: state.hookFilter
    });
  }

  function computeDiffSummary(prev, next) {
    if (!prev) return 'Initial studio baseline seeded';
    var diffs = [];
    if (prev.presetId !== next.presetId) diffs.push('preset: ' + prev.presetId + '→' + next.presetId);
    if (prev.cycle !== next.cycle) diffs.push('cycle: v' + prev.cycle + '→v' + next.cycle);
    if (prev.pipelineState !== next.pipelineState) diffs.push('state: ' + prev.pipelineState + '→' + next.pipelineState);
    if (prev.brief.product !== next.brief.product) diffs.push('product edited');
    if (prev.hooks.length !== next.hooks.length) diffs.push('hooks: ' + prev.hooks.length + '→' + next.hooks.length);
    var pApp = prev.hooks.filter(function (h) { return h.status === 'approved'; }).length;
    var nApp = next.hooks.filter(function (h) { return h.status === 'approved'; }).length;
    if (pApp !== nApp) diffs.push('approved: ' + pApp + '→' + nApp);
    if (prev.sliders.voice !== next.sliders.voice) diffs.push('voice: ' + prev.sliders.voice + '→' + next.sliders.voice);
    if (prev.sliders.urgency !== next.sliders.urgency) diffs.push('urgency: ' + prev.sliders.urgency + '→' + next.sliders.urgency);
    if (prev.sliders.compliance !== next.sliders.compliance) diffs.push('compliance: ' + prev.sliders.compliance + '→' + next.sliders.compliance);
    if (prev.focalHookId !== next.focalHookId) diffs.push('focal: ' + (prev.focalHookId || 'none') + '→' + (next.focalHookId || 'none'));
    var manDiff = ['ugc', 'static', 'storyboard'].filter(function (tab) {
      return (prev.manualCreative[tab] || '') !== (next.manualCreative[tab] || '');
    });
    if (manDiff.length) diffs.push('manual edit: ' + manDiff.join('/'));
    if (prev.telemetry.ctr !== next.telemetry.ctr || prev.telemetry.cpa !== next.telemetry.cpa) {
      diffs.push('telemetry updated');
    }
    return diffs.length ? diffs.join(' · ') : 'No structural delta (manual checkpoint)';
  }

  function formatTimestamp(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    return d.toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
  }

  function buildInitialState(presetId) {
    var p = PRESETS[presetId] || PRESETS.skincare;
    var state = {
      activeStage: 1,
      presetId: p.id,
      pipelineState: 'DRAFT',
      cycle: 1,
      seed: 1,
      brief: deepClone(p.brief),
      painPoints: deepClone(p.painPoints),
      competitors: deepClone(p.competitors),
      hooks: [],
      focalHookId: null,
      creativeTab: 'ugc',
      sliders: { voice: 52, urgency: 48, compliance: 65 },
      manualCreative: { ugc: null, static: null, storyboard: null },
      telemetry: deepClone(p.telemetry),
      cycleHistory: [],
      hookFilter: 'all',
      auditLog: [],
      lastSavedAt: new Date().toISOString(),
      nextCheckpointSeq: 1
    };
    state.hooks = generateHooksFromBrief(state, state.seed);
    state.focalHookId = state.hooks[0] ? state.hooks[0].id : null;
    pushAudit(state, 'INIT', 'Seeded "' + p.label + '" preset with ' + state.hooks.length + ' hooks.');
    return state;
  }

  function pushAudit(state, action, note) {
    var snap = createSnapshotPayload(state);
    var prev = state.auditLog.length ? state.auditLog[0].snapshot : null;
    var id = 'CKP-' + String(state.nextCheckpointSeq).padStart(3, '0');
    state.nextCheckpointSeq += 1;
    var entry = {
      id: id,
      timestamp: new Date().toISOString(),
      action: action,
      pipelineState: state.pipelineState,
      cycle: state.cycle,
      diffSummary: computeDiffSummary(prev, snap),
      note: note || '',
      snapshot: snap
    };
    if (typeof Object.freeze === 'function') Object.freeze(entry);
    state.auditLog.unshift(entry);
    if (state.auditLog.length > 60) state.auditLog = state.auditLog.slice(0, 60);
    return entry;
  }

  function mutateHooksForCycle(state) {
    var preset = PRESETS[state.presetId] || PRESETS.skincare;
    var diag = diagnoseTelemetry(state.telemetry, preset.targetCpa);
    var board = computeVariantLeaderboard(state);
    var winner = board[0] || null;
    var loser = board.length > 1 ? board[board.length - 1] : null;
    var nextCycle = state.cycle + 1;
    var k = extractBriefKeywords(state);

    if (loser) {
      state.hooks.forEach(function (h) {
        if (h.id === loser.id) {
          h.status = 'rejected';
          h.retiredCycle = state.cycle;
        }
      });
    }

    var baseIdNum = state.hooks.reduce(function (mx, h) {
      var m = /(\d+)/.exec(h.id);
      return Math.max(mx, m ? parseInt(m[1], 10) : 0);
    }, 0);

    var parentId = winner ? winner.id : (state.hooks[0] ? state.hooks[0].id : 'H-01');
    var parentText = winner ? winner.text : k.topPain;
    var mutTemplates = [];

    if (diag.primaryFix === 'hold') {
      mutTemplates = [
        { angle: 'Pattern Interrupt', text: '[WAIT] ' + truncate(parentText, 56) + ' — watch the 3s side-by-side first.', thesis: 'v' + nextCycle + ' mutation for low 3s Hold (' + state.telemetry.hold + '%): stronger frame-1 interrupt.' },
        { angle: 'Proof First', text: '3-second proof check for ' + k.shortName + ': see "' + truncate(k.topPain, 38) + '" addressed on screen.', thesis: 'v' + nextCycle + ' mutation: front-load visual proof before context.' }
      ];
    } else if (diag.primaryFix === 'fatigue') {
      mutTemplates = [
        { angle: 'Founder POV', text: 'Fresh angle for v' + nextCycle + ': the real trade-off behind ' + k.shortName + ' vs. ' + k.compName + '.', thesis: 'v' + nextCycle + ' mutation for Fatigue (' + state.telemetry.fatigue + '): switch visual format to founder direct-to-cam.' },
        { angle: 'Enemy / Myth-Bust', text: 'Skip the tired ad template — here is why "' + truncate(k.compClaim, 38) + '" keeps wearing thin.', thesis: 'v' + nextCycle + ' mutation: refresh creative hook framing against category cliche.' }
      ];
    } else if (diag.primaryFix === 'cpa') {
      mutTemplates = [
        { angle: 'Cost of Inaction', text: 'Before spending another week on ' + k.compName + ', audit "' + truncate(k.topPain, 42) + '" in 2 minutes.', thesis: 'v' + nextCycle + ' mutation for High CPA ($' + state.telemetry.cpa + '): sharpen qualification & lower friction.' },
        { angle: 'Proof First', text: 'Exact spec, zero fluff: how ' + k.shortName + ' handles ' + k.topTrigger.toLowerCase() + ' — ' + k.ctaGoal + '.', thesis: 'v' + nextCycle + ' mutation: tighter bottom-funnel offer clarity.' }
      ];
    } else if (diag.primaryFix === 'ctr') {
      mutTemplates = [
        { angle: 'Pattern Interrupt', text: 'Why are teams ditching "' + truncate(k.compClaim, 34) + '" for ' + k.shortName + '? Look at frame 2.', thesis: 'v' + nextCycle + ' mutation for soft CTR (' + state.telemetry.ctr.toFixed(1) + '%): stronger curiosity gap.' },
        { angle: 'Pain Agitation', text: 'That 1 recurring snag — ' + k.topTrigger.toLowerCase() + ' — just got a cleaner fix.', thesis: 'v' + nextCycle + ' mutation: higher specificity trigger line.' }
      ];
    } else {
      mutTemplates = [
        { angle: 'Proof First', text: 'Scaling v' + state.cycle + ' winner (' + parentId + '): 14-day field breakdown on ' + k.shortName + '.', thesis: 'v' + nextCycle + ' winner branch from ' + parentId + ' to expand spend without fatigue.' },
        { angle: 'Founder POV', text: 'What surprised us most about ' + k.shortName + ' when fixing "' + truncate(k.topPain, 40) + '".', thesis: 'v' + nextCycle + ' adjacent angle exploring winner thesis.' }
      ];
    }

    var added = mutTemplates.map(function (tpl, i) {
      var h = {
        id: 'H-' + String(baseIdNum + i + 1).padStart(2, '0'),
        angle: tpl.angle,
        emotion: 'Cycle v' + nextCycle + ' lift',
        lever: diag.label,
        text: tpl.text,
        thesis: tpl.thesis,
        status: 'approved',
        origin: 'mutated',
        cycle: nextCycle,
        parentId: parentId,
        score: 0
      };
      h.score = scoreHook(h, state);
      return h;
    });

    state.cycleHistory.unshift({
      cycle: state.cycle,
      nextCycle: nextCycle,
      ctr: state.telemetry.ctr,
      cpa: state.telemetry.cpa,
      hold: state.telemetry.hold,
      fatigue: state.telemetry.fatigue,
      diagnosis: diag.label,
      winnerId: winner ? winner.id : '—',
      retiredId: loser ? loser.id : '—',
      mutationsAdded: added.map(function (a) { return a.id; }).join(', '),
      timestamp: new Date().toISOString()
    });

    state.cycle = nextCycle;
    state.hooks = added.concat(state.hooks);
    state.focalHookId = added[0].id;
    state.pipelineState = 'ITERATED';
    state.manualCreative = { ugc: null, static: null, storyboard: null };

    // Lightly project slightly healthier starting sliders after iteration so user sees movement
    state.telemetry = {
      ctr: Number(Math.min(5.5, state.telemetry.ctr + (diag.primaryFix === 'ctr' || diag.primaryFix === 'hold' ? 0.3 : 0.1)).toFixed(1)),
      cpa: Math.max(10, Math.round(state.telemetry.cpa * (diag.primaryFix === 'cpa' ? 0.89 : 0.96))),
      hold: Math.min(76, state.telemetry.hold + (diag.primaryFix === 'hold' ? 6 : 2)),
      fatigue: Math.max(12, state.telemetry.fatigue - (diag.primaryFix === 'fatigue' ? 24 : 8))
    };

    pushAudit(state, 'ITERATED', 'Cycle v' + (nextCycle - 1) + ' → v' + nextCycle + ' (' + diag.label + '). Preserved ' + parentId + ', added ' + added.length + ' mutated hooks.');
    return { diag: diag, winner: winner, loser: loser, added: added };
  }

  function buildSpecMarkdown(state) {
    var focal = state.hooks.find(function (h) { return h.id === state.focalHookId; }) || state.hooks[0];
    var approvedCount = state.hooks.filter(function (h) { return h.status === 'approved'; }).length;
    var creativeText = state.manualCreative[state.creativeTab] != null
      ? state.manualCreative[state.creativeTab]
      : generateCreativeContent(state, state.creativeTab, focal).text;
    var comp = scanCompliance(creativeText, state.brief.taboos, state.sliders.compliance);
    var preset = PRESETS[state.presetId] || PRESETS.skincare;
    var diag = diagnoseTelemetry(state.telemetry, preset.targetCpa);

    return [
      '# AdFlow HITL — Creative Runbook Summary',
      '- **Product:** ' + state.brief.product + ' (' + state.brief.category + ')',
      '- **Channel:** ' + state.brief.channel + ' | **CTA Goal:** ' + state.brief.ctaGoal,
      '- **Cycle:** v' + state.cycle + ' | **Pipeline State:** `' + state.pipelineState + '`',
      '- **Hooks:** ' + approvedCount + '/' + state.hooks.length + ' approved | **Focal Hook:** ' + (focal ? focal.id + ' — "' + focal.text + '"' : 'None'),
      '- **Sliders:** Voice ' + state.sliders.voice + '/100 · Urgency ' + state.sliders.urgency + '/100 · Compliance ' + state.sliders.compliance + '/100',
      '- **Compliance Score:** ' + comp.score + '/100 (' + comp.blockers + ' blockers, ' + comp.warns + ' warnings)',
      '- **Telemetry:** CTR ' + state.telemetry.ctr.toFixed(1) + '% · CPA $' + state.telemetry.cpa + ' · Hold ' + state.telemetry.hold + '% · Fatigue ' + state.telemetry.fatigue + '/100 (' + diag.label + ')',
      '- **Checkpoints Logged:** ' + state.auditLog.length,
      '',
      '## Active Creative (' + state.creativeTab.toUpperCase() + ')',
      '```',
      creativeText,
      '```'
    ].join('\n');
  }

  var Engine = {
    PRESETS: PRESETS,
    deepClone: deepClone,
    escapeHtml: escapeHtml,
    scanCompliance: scanCompliance,
    softenClaims: softenClaims,
    scoreHook: scoreHook,
    generateHooksFromBrief: generateHooksFromBrief,
    buildVoiceProfile: buildVoiceProfile,
    generateCreativeContent: generateCreativeContent,
    diagnoseTelemetry: diagnoseTelemetry,
    computeVariantLeaderboard: computeVariantLeaderboard,
    computeDiffSummary: computeDiffSummary,
    buildInitialState: buildInitialState,
    pushAudit: pushAudit,
    mutateHooksForCycle: mutateHooksForCycle,
    buildSpecMarkdown: buildSpecMarkdown,
    parseTaboos: parseTaboos
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Engine;
  }
  if (root) {
    root.AdFlowEngine = Engine;
  }

  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }

  /* ---------------- Browser Controller ---------------- */
  var state = loadState();
  var editingHookId = null;
  var expandedAuditIds = {};
  var confirmCallback = null;

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.brief && Array.isArray(parsed.hooks) && Array.isArray(parsed.auditLog)) {
          return parsed;
        }
      }
    } catch (e) {
      // Ignore storage access errors in restricted contexts
    }
    return buildInitialState('skincare');
  }

  function saveState() {
    state.lastSavedAt = new Date().toISOString();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota/privacy mode errors
    }
    var footerEl = document.getElementById('footerSavedAt');
    if (footerEl) {
      footerEl.textContent = 'Saved locally · ' + formatTimestamp(state.lastSavedAt);
    }
  }

  function showToast(msg, kind) {
    var stack = document.getElementById('toastStack');
    if (!stack) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (kind || 'info');
    el.textContent = msg;
    stack.appendChild(el);
    window.setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'opacity 0.2s, transform 0.2s';
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 220);
    }, 3200);
  }

  function openConfirm(title, body, okLabel, onOk) {
    document.getElementById('confirmModalTitle').textContent = title;
    document.getElementById('confirmModalBody').textContent = body;
    document.getElementById('confirmModalOk').textContent = okLabel || 'Confirm';
    confirmCallback = onOk;
    document.getElementById('confirmModal').classList.remove('hidden');
  }

  function closeConfirm() {
    confirmCallback = null;
    document.getElementById('confirmModal').classList.add('hidden');
  }

  function getFocalHook() {
    var found = state.hooks.find(function (h) { return h.id === state.focalHookId; });
    if (found) return found;
    var approved = state.hooks.find(function (h) { return h.status === 'approved'; });
    if (approved) {
      state.focalHookId = approved.id;
      return approved;
    }
    state.focalHookId = state.hooks[0] ? state.hooks[0].id : null;
    return state.hooks[0] || null;
  }

  function getActiveCreativeText() {
    var tab = state.creativeTab;
    if (state.manualCreative[tab] != null) return state.manualCreative[tab];
    return generateCreativeContent(state, tab, getFocalHook()).text;
  }

  function goToStage(num) {
    var target = Math.max(1, Math.min(5, Number(num) || 1));
    state.activeStage = target;
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setPipelineBadge(el, textEl, status) {
    if (!el || !textEl) return;
    el.className = 'state-badge state-' + String(status || 'DRAFT').toLowerCase();
    textEl.textContent = status;
  }

  function renderHeaderAndDag() {
    document.getElementById('cycleBadge').textContent = 'v' + state.cycle;
    setPipelineBadge(document.getElementById('pipelineStateBadge'), document.getElementById('pipelineStateText'), state.pipelineState);

    var approvedCount = state.hooks.filter(function (h) { return h.status === 'approved'; }).length;
    var focal = getFocalHook();
    var comp = scanCompliance(getActiveCreativeText(), state.brief.taboos, state.sliders.compliance);

    var nodes = [
      { num: 1, title: 'Research', sub: state.painPoints.length + ' pains · ' + state.competitors.length + ' rivals', done: state.brief.product.trim().length > 0 },
      { num: 2, title: 'Angles & Hooks', sub: approvedCount + '/' + state.hooks.length + ' approved', done: approvedCount > 0 },
      { num: 3, title: 'Creative Pack', sub: state.creativeTab.toUpperCase() + ' · ' + comp.score + '/100', done: comp.blockers === 0 },
      { num: 4, title: 'HITL Gate', sub: state.auditLog.length + ' snapshots', done: state.pipelineState === 'APPROVED' || state.pipelineState === 'OVERRIDDEN', paused: state.pipelineState === 'PAUSED_HITL' },
      { num: 5, title: 'Feedback Loop', sub: 'v' + state.cycle + ' · CTR ' + state.telemetry.ctr.toFixed(1) + '%', done: state.cycleHistory.length > 0 }
    ];

    var dag = document.getElementById('dagNav');
    var html = '';
    nodes.forEach(function (n, idx) {
      var cls = 'dag-node';
      if (state.activeStage === n.num) cls += ' active';
      else if (n.paused) cls += ' paused';
      else if (n.done) cls += ' done';
      html += '<button type="button" class="' + cls + '" data-dag-stage="' + n.num + '" aria-current="' + (state.activeStage === n.num ? 'step' : 'false') + '">' +
        '<span class="dag-index">' + String(n.num).padStart(2, '0') + '</span>' +
        '<span class="dag-meta"><span class="dag-label">' + escapeHtml(n.title) + '</span>' +
        '<span class="dag-sub">' + escapeHtml(n.sub) + '</span></span>' +
        '</button>';
      if (idx < nodes.length - 1) {
        html += '<span class="dag-edge' + (state.activeStage > n.num ? ' lit' : '') + '" aria-hidden="true"></span>';
      }
    });
    dag.innerHTML = html;

    // Show/hide stage panels
    for (var s = 1; s <= 5; s++) {
      var panel = document.getElementById('stage-' + s);
      if (panel) panel.classList.toggle('hidden', state.activeStage !== s);
    }

    // Update focal pill subtly when used
    void focal;
  }

  function renderStage1() {
    var presetWrap = document.getElementById('presetSwitcher');
    presetWrap.innerHTML = Object.keys(PRESETS).map(function (id) {
      var p = PRESETS[id];
      return '<button type="button" class="preset-card' + (state.presetId === id ? ' active' : '') + '" data-preset-id="' + escapeHtml(id) + '">' +
        '<span class="preset-tag">' + escapeHtml(p.badge) + '</span>' +
        '<span class="preset-name">' + escapeHtml(p.label) + '</span>' +
        '<span class="preset-desc">' + escapeHtml(p.tagline) + '</span>' +
        '</button>';
    }).join('');

    var fieldMap = {
      briefProduct: state.brief.product,
      briefCategory: state.brief.category,
      briefAudience: state.brief.audience,
      briefPromise: state.brief.promise,
      briefChannel: state.brief.channel,
      briefCtaGoal: state.brief.ctaGoal,
      briefTaboos: state.brief.taboos
    };
    Object.keys(fieldMap).forEach(function (id) {
      var el = document.getElementById(id);
      if (el && document.activeElement !== el) {
        el.value = fieldMap[id] || '';
      }
    });

    var filled = ['product', 'category', 'audience', 'promise', 'channel', 'ctaGoal'].filter(function (k) {
      return String(state.brief[k] || '').trim().length > 2;
    }).length;
    document.getElementById('briefScorePill').textContent = 'Completeness: ' + Math.round((filled / 6) * 100) + '%';
    document.getElementById('researchSeedPill').textContent = 'Seed #' + state.seed;

    var highPains = state.painPoints.filter(function (p) { return p.severity === 'High'; }).length;
    var riskyComps = state.competitors.filter(function (c) { return c.risk === 'High'; }).length;
    var taboos = parseTaboos(state.brief.taboos);

    document.getElementById('researchStats').innerHTML =
      '<div class="stat-tile"><div class="stat-val">' + highPains + '</div><div class="stat-lbl">High-severity pains</div></div>' +
      '<div class="stat-tile"><div class="stat-val">' + riskyComps + '</div><div class="stat-lbl">Risky rival claims</div></div>' +
      '<div class="stat-tile"><div class="stat-val">' + taboos.length + '</div><div class="stat-lbl">Active taboo phrases</div></div>';

    var k = extractBriefKeywords(state);
    document.getElementById('researchInsightBox').innerHTML =
      '<div class="insight-item"><strong>Top Angle Seed:</strong> Lead with <em>' + escapeHtml(k.topPain) + '</em> during <em>' + escapeHtml(k.topTrigger) + '</em>.</div>' +
      '<div class="insight-item warn"><strong>Counter-Positioning vs. ' + escapeHtml(k.compName) + ':</strong> Avoid echoing "' + escapeHtml(truncate(k.compClaim, 46)) + '" — emphasize <em>' + escapeHtml(k.compGap) + '</em>.</div>' +
      '<div class="insight-item ok"><strong>Channel Fit:</strong> Drafting for <strong>' + escapeHtml(k.channel) + '</strong> with primary CTA <strong>' + escapeHtml(k.ctaGoal) + '</strong>.</div>';

    // Pain points table
    document.getElementById('painPointsBody').innerHTML = state.painPoints.map(function (p, i) {
      return '<tr>' +
        '<td><input type="text" class="cell-input" data-pain-idx="' + i + '" data-pain-field="pain" value="' + escapeHtml(p.pain) + '" aria-label="Pain point ' + (i + 1) + '" /></td>' +
        '<td><input type="text" class="cell-input" data-pain-idx="' + i + '" data-pain-field="trigger" value="' + escapeHtml(p.trigger) + '" aria-label="Trigger ' + (i + 1) + '" /></td>' +
        '<td><select class="cell-input" data-pain-idx="' + i + '" data-pain-field="severity" aria-label="Severity ' + (i + 1) + '">' +
          '<option value="High"' + (p.severity === 'High' ? ' selected' : '') + '>High</option>' +
          '<option value="Medium"' + (p.severity === 'Medium' ? ' selected' : '') + '>Medium</option>' +
          '<option value="Low"' + (p.severity === 'Low' ? ' selected' : '') + '>Low</option>' +
        '</select></td>' +
        '<td><input type="text" class="cell-input" data-pain-idx="' + i + '" data-pain-field="quote" value="' + escapeHtml(p.quote) + '" aria-label="Quote ' + (i + 1) + '" /></td>' +
        '<td class="text-right"><button type="button" class="icon-btn" data-del-pain="' + i + '" title="Remove pain point" aria-label="Remove pain point ' + (i + 1) + '">&times;</button></td>' +
      '</tr>';
    }).join('');

    // Competitor claims table
    document.getElementById('competitorsBody').innerHTML = state.competitors.map(function (c, i) {
      return '<tr>' +
        '<td><input type="text" class="cell-input" data-comp-idx="' + i + '" data-comp-field="name" value="' + escapeHtml(c.name) + '" aria-label="Competitor ' + (i + 1) + '" /></td>' +
        '<td><input type="text" class="cell-input" data-comp-idx="' + i + '" data-comp-field="claim" value="' + escapeHtml(c.claim) + '" aria-label="Claim ' + (i + 1) + '" /></td>' +
        '<td><input type="text" class="cell-input" data-comp-idx="' + i + '" data-comp-field="gap" value="' + escapeHtml(c.gap) + '" aria-label="Gap ' + (i + 1) + '" /></td>' +
        '<td><select class="cell-input" data-comp-idx="' + i + '" data-comp-field="risk" aria-label="Risk ' + (i + 1) + '">' +
          '<option value="Low"' + (c.risk === 'Low' ? ' selected' : '') + '>Low</option>' +
          '<option value="Med"' + (c.risk === 'Med' ? ' selected' : '') + '>Med</option>' +
          '<option value="High"' + (c.risk === 'High' ? ' selected' : '') + '>High</option>' +
        '</select></td>' +
        '<td class="text-right"><button type="button" class="icon-btn" data-del-comp="' + i + '" title="Remove competitor" aria-label="Remove competitor ' + (i + 1) + '">&times;</button></td>' +
      '</tr>';
    }).join('');
  }

  function renderStage2() {
    var total = state.hooks.length;
    var approved = state.hooks.filter(function (h) { return h.status === 'approved'; }).length;
    var pending = state.hooks.filter(function (h) { return h.status === 'pending'; }).length;
    var rejected = state.hooks.filter(function (h) { return h.status === 'rejected'; }).length;
    var mutated = state.hooks.filter(function (h) { return h.origin === 'mutated'; }).length;
    var avgScore = total ? Math.round(state.hooks.reduce(function (s, h) { return s + h.score; }, 0) / total) : 0;

    document.getElementById('hookStatsStrip').innerHTML =
      '<div class="kpi-card"><span class="kpi-label">Total Hooks</span><span class="kpi-value">' + total + '</span><span class="kpi-sub">Cycle v' + state.cycle + '</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Approved</span><span class="kpi-value kpi-ok">' + approved + '</span><span class="kpi-sub">Queued for Stage 3</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Pending</span><span class="kpi-value kpi-warn">' + pending + '</span><span class="kpi-sub">Awaiting human review</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Rejected</span><span class="kpi-value kpi-bad">' + rejected + '</span><span class="kpi-sub">Retired / muted</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Avg Score</span><span class="kpi-value kpi-sky">' + avgScore + '</span><span class="kpi-sub">' + mutated + ' mutated (v2+)</span></div>';

    var filters = [
      { key: 'all', label: 'All (' + total + ')' },
      { key: 'approved', label: 'Approved (' + approved + ')' },
      { key: 'pending', label: 'Pending (' + pending + ')' },
      { key: 'rejected', label: 'Rejected (' + rejected + ')' },
      { key: 'custom', label: 'Custom' },
      { key: 'mutated', label: 'Mutated v2+' }
    ];
    document.getElementById('hookFilterPills').innerHTML = filters.map(function (f) {
      return '<button type="button" class="filter-pill' + (state.hookFilter === f.key ? ' active' : '') + '" data-hook-filter="' + f.key + '">' + escapeHtml(f.label) + '</button>';
    }).join('');

    var shown = state.hooks.filter(function (h) {
      if (state.hookFilter === 'all') return true;
      if (state.hookFilter === 'custom') return h.origin === 'custom';
      if (state.hookFilter === 'mutated') return h.origin === 'mutated';
      return h.status === state.hookFilter;
    });

    document.getElementById('hookFilterMeta').textContent = 'Showing ' + shown.length + ' of ' + total + ' hooks';

    var grid = document.getElementById('hooksGrid');
    if (!shown.length) {
      grid.innerHTML = '<div class="empty-state">No hooks match this filter yet. Switch filter, shuffle angles, or add a custom hook override.</div>';
      return;
    }

    var focal = getFocalHook();
    grid.innerHTML = shown.map(function (h) {
      var scoreCls = h.score >= 80 ? 'score-high' : (h.score >= 65 ? 'score-mid' : 'score-low');
      var statusCls = h.status === 'approved' ? 'tag-ok' : (h.status === 'rejected' ? 'tag-bad' : 'tag-warn');
      var isFocal = focal && focal.id === h.id;
      var comp = scanCompliance(h.text, state.brief.taboos, state.sliders.compliance);

      var originTag = h.origin === 'custom'
        ? '<span class="tag tag-custom">CUSTOM</span>'
        : (h.origin === 'mutated' ? '<span class="tag tag-mutated">v' + h.cycle + ' MUTATED' + (h.parentId ? ' · ' + escapeHtml(h.parentId) : '') + '</span>' : '');

      var bodyHtml;
      if (editingHookId === h.id) {
        bodyHtml = '<textarea rows="3" id="editHookText-' + escapeHtml(h.id) + '">' + escapeHtml(h.text) + '</textarea>' +
          '<input type="text" id="editHookThesis-' + escapeHtml(h.id) + '" value="' + escapeHtml(h.thesis) + '" placeholder="Angle thesis" />' +
          '<div class="hook-actions">' +
          '<button type="button" class="btn btn-primary btn-xs" data-save-hook="' + escapeHtml(h.id) + '">Save Edit</button>' +
          '<button type="button" class="btn btn-ghost btn-xs" data-cancel-edit="1">Cancel</button>' +
          '</div>';
      } else {
        bodyHtml = '<p class="hook-text">' + escapeHtml(h.text) + '</p>' +
          '<p class="hook-thesis">' + escapeHtml(h.thesis) + '</p>' +
          '<div class="hook-meta-line"><span>' + escapeHtml(h.emotion || 'Core lever') + '</span>' +
          (comp.blockers > 0 ? '<span style="color:#fda4af">' + comp.blockers + ' compliance flag' + (comp.blockers > 1 ? 's' : '') + '</span>' : '<span>Policy clean</span>') +
          '</div>' +
          '<div class="hook-actions">' +
          '<button type="button" class="btn btn-emerald btn-xs" data-hook-status="approved" data-hook-id="' + escapeHtml(h.id) + '">Approve</button>' +
          '<button type="button" class="btn btn-rose btn-xs" data-hook-status="rejected" data-hook-id="' + escapeHtml(h.id) + '">Reject</button>' +
          '<button type="button" class="btn btn-secondary btn-xs" data-edit-hook="' + escapeHtml(h.id) + '">Edit</button>' +
          '<button type="button" class="btn btn-ghost btn-xs" data-use-hook="' + escapeHtml(h.id) + '">Use in Stage 3</button>' +
          (h.origin === 'custom' ? '<button type="button" class="btn btn-danger-ghost btn-xs" data-delete-hook="' + escapeHtml(h.id) + '">Delete</button>' : '') +
          '</div>';
      }

      return '<article class="hook-card status-' + escapeHtml(h.status) + (isFocal ? ' is-focal' : '') + '">' +
        '<div class="hook-top">' +
          '<div class="hook-badges">' +
            '<span class="tag tag-id">' + escapeHtml(h.id) + '</span>' +
            '<span class="tag tag-angle">' + escapeHtml(h.angle) + '</span>' +
            originTag +
            '<span class="tag ' + statusCls + '">' + escapeHtml(h.status) + '</span>' +
            (isFocal ? '<span class="tag tag-focal">FOCAL</span>' : '') +
          '</div>' +
          '<span class="score-badge ' + scoreCls + '" title="Deterministic hook score (0-100)">' + h.score + '</span>' +
        '</div>' +
        bodyHtml +
        '</article>';
    }).join('');
  }

  function renderStage3() {
    var focal = getFocalHook();
    var select = document.getElementById('activeHookSelect');
    var approved = state.hooks.filter(function (h) { return h.status === 'approved'; });
    select.innerHTML = state.hooks.map(function (h) {
      var mark = h.status === 'approved' ? '✓ ' : (h.status === 'rejected' ? '✕ ' : '• ');
      return '<option value="' + escapeHtml(h.id) + '"' + (focal && focal.id === h.id ? ' selected' : '') + '>' +
        mark + escapeHtml(h.id) + ' [' + escapeHtml(h.angle) + '] ' + escapeHtml(truncate(h.text, 64)) +
        '</option>';
    }).join('');

    document.getElementById('activeHookMeta').innerHTML = focal
      ? ('<span class="tag tag-angle">' + escapeHtml(focal.angle) + '</span>' +
         '<span class="score-badge ' + (focal.score >= 80 ? 'score-high' : (focal.score >= 65 ? 'score-mid' : 'score-low')) + '">Score ' + focal.score + '</span>' +
         (approved.length === 0 ? '<span class="tag tag-warn">No hooks approved yet</span>' : ''))
      : '';

    // Tabs
    var tabBtns = document.querySelectorAll('[data-creative-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      var active = tabBtns[i].getAttribute('data-creative-tab') === state.creativeTab;
      tabBtns[i].classList.toggle('active', active);
      tabBtns[i].setAttribute('aria-selected', active ? 'true' : 'false');
    }

    // Sliders
    document.getElementById('sliderVoice').value = state.sliders.voice;
    document.getElementById('sliderUrgency').value = state.sliders.urgency;
    document.getElementById('sliderCompliance').value = state.sliders.compliance;
    document.getElementById('valVoice').textContent = state.sliders.voice;
    document.getElementById('valUrgency').textContent = state.sliders.urgency;
    document.getElementById('valCompliance').textContent = state.sliders.compliance;

    var profile = buildVoiceProfile(state.sliders);
    document.getElementById('sliderSummaryBox').innerHTML =
      '<div class="summary-kv"><span>Tone</span><strong>' + escapeHtml(profile.toneLabel) + '</strong></div>' +
      '<div class="summary-kv"><span>Urgency</span><strong>' + escapeHtml(profile.urgencyLabel) + '</strong></div>' +
      '<div class="summary-kv"><span>Compliance</span><strong>' + escapeHtml(profile.compLabel) + '</strong></div>' +
      '<div class="summary-kv"><span>Est. Runtime</span><strong>~' + profile.runtimeSec + 's</strong></div>';

    var gen = generateCreativeContent(state, state.creativeTab, focal);
    var previewEl = document.getElementById('creativeVisualPreview');
    if (state.creativeTab === 'ugc') {
      previewEl.innerHTML = '<div class="beat-list">' + gen.beats.map(function (b) {
        return '<div class="beat-row">' +
          '<div class="beat-time"><span>' + escapeHtml(b.time) + '</span><span class="beat-stage">' + escapeHtml(b.stage) + '</span></div>' +
          '<div><div class="beat-content">' + escapeHtml(b.vo) + '</div><div class="beat-visual">Visual: ' + escapeHtml(b.visual) + '</div></div>' +
        '</div>';
      }).join('') + '</div>';
    } else if (state.creativeTab === 'static') {
      var m = gen.mockup;
      previewEl.innerHTML = '<div class="ad-mockup">' +
        '<div class="ad-mockup-bar"><span>' + escapeHtml(state.brief.product) + ' · Sponsored</span><span class="tag tag-angle">' + escapeHtml(m.angle) + '</span></div>' +
        '<div class="ad-mockup-headline">' + escapeHtml(m.headline) + '</div>' +
        '<p class="ad-mockup-copy">' + escapeHtml(m.primary) + '</p>' +
        '<div class="ad-mockup-grid">' +
          '<div class="ad-zone"><strong>Top Zone</strong>Hook contrast strip</div>' +
          '<div class="ad-zone"><strong>Center Frame</strong>' + escapeHtml(m.compName) + ' gap vs. ' + escapeHtml(m.shortName) + '</div>' +
          '<div class="ad-zone"><strong>Trust Rail</strong>' + escapeHtml(m.proofNote) + '</div>' +
        '</div>' +
        '<div class="ad-mockup-foot"><span style="font-size:11.5px;color:#9aa6be">' + escapeHtml(m.desc) + '</span><span class="ad-cta-pill">' + escapeHtml(m.cta) + '</span></div>' +
      '</div>';
    } else {
      previewEl.innerHTML = '<div class="storyboard-grid">' + gen.frames.map(function (f) {
        return '<div class="sb-card">' +
          '<div class="sb-head"><span>F' + f.idx + '</span><span>' + escapeHtml(f.time) + '</span></div>' +
          '<div class="sb-shot">' + escapeHtml(f.shot) + '</div>' +
          '<div class="sb-detail">' + escapeHtml(f.action) + '</div>' +
          '<div class="sb-detail" style="color:#66738c">SFX: ' + escapeHtml(f.sfx) + '</div>' +
          '<div class="sb-overlay">"' + escapeHtml(f.overlay) + '"</div>' +
        '</div>';
      }).join('') + '</div>';
    }

    var isManual = state.manualCreative[state.creativeTab] != null;
    document.getElementById('manualEditBadge').classList.toggle('hidden', !isManual);
    var activeText = isManual ? state.manualCreative[state.creativeTab] : gen.text;
    var editor = document.getElementById('creativeEditor');
    if (document.activeElement !== editor) {
      editor.value = activeText;
    }

    var labels = { ugc: 'UGC Video Script Editor', static: 'Static Ad Copy & Layout Editor', storyboard: 'Short-Form Storyboard Editor' };
    document.getElementById('creativeEditorLabel').textContent = labels[state.creativeTab] + (isManual ? ' (locked manual edits)' : ' (live slider-synced)');

    var words = activeText.trim() ? activeText.trim().split(/\s+/).length : 0;
    var readSec = Math.max(5, Math.round((words / 150) * 60));
    document.getElementById('creativeMetricsPill').textContent = words + ' words · ~' + readSec + 's read';
    document.getElementById('creativeEditorFoot').innerHTML =
      '<span>Chars: ' + activeText.length + ' · Words: ' + words + '</span>' +
      '<span>' + (isManual ? 'Sliders paused for this tab until you click Regenerate from Sliders.' : 'Editing directly preserves your copy automatically.') + '</span>';

    renderCompliancePanel(activeText);
  }

  function renderCompliancePanel(activeText) {
    var focal = getFocalHook();
    var combined = (focal ? focal.text + '\n' : '') + activeText;
    var report = scanCompliance(combined, state.brief.taboos, state.sliders.compliance);
    var scorePill = document.getElementById('complianceScorePill');
    scorePill.textContent = 'Score ' + report.score + '/100';
    scorePill.className = 'pill pill-mono ' + (report.blockers > 0 ? 'tag-bad' : (report.warns > 0 ? 'tag-warn' : 'tag-ok'));

    var wrap = document.getElementById('complianceFindings');
    if (!report.findings.length) {
      wrap.innerHTML = '<div class="compliance-clean">Zero risky claims or brand taboos detected at strictness ' + state.sliders.compliance + '/100.</div>';
      return;
    }
    wrap.innerHTML = '<div class="compliance-list">' + report.findings.map(function (f) {
      return '<div class="compliance-item ' + (f.severity === 'BLOCKER' ? 'blocker' : '') + '">' +
        '<div class="compliance-item-top">' +
          '<span class="compliance-phrase">"' + escapeHtml(f.phrase) + '"</span>' +
          '<span class="tag ' + (f.severity === 'BLOCKER' ? 'tag-bad' : 'tag-warn') + '">' + escapeHtml(f.severity) + '</span>' +
        '</div>' +
        '<div class="compliance-reason">' + escapeHtml(f.reason) + ' Suggested: <em>' + escapeHtml(f.soften) + '</em></div>' +
      '</div>';
    }).join('') + '</div>';
  }

  function renderStage4() {
    setPipelineBadge(document.getElementById('gateStateBadge'), document.getElementById('gateStateText'), state.pipelineState);
    document.getElementById('packetCyclePill').textContent = 'v' + state.cycle;

    var focal = getFocalHook();
    var approvedHooks = state.hooks.filter(function (h) { return h.status === 'approved'; }).length;
    var activeText = getActiveCreativeText();
    var comp = scanCompliance((focal ? focal.text + '\n' : '') + activeText, state.brief.taboos, state.sliders.compliance);
    var briefOk = String(state.brief.product || '').trim().length > 0 && String(state.brief.promise || '').trim().length > 0;
    var editedOrReviewed = state.manualCreative.ugc != null || state.manualCreative.static != null || state.manualCreative.storyboard != null || state.auditLog.length > 1;

    var checks = [
      { ok: briefOk, warn: false, label: briefOk ? 'Brief & promise populated' : 'Brief incomplete' },
      { ok: approvedHooks > 0, warn: false, label: approvedHooks + ' approved hook(s) ready' },
      { ok: comp.blockers === 0 && comp.warns === 0, warn: comp.blockers === 0 && comp.warns > 0, label: comp.blockers > 0 ? comp.blockers + ' compliance blocker(s)' : (comp.warns > 0 ? comp.warns + ' soft warning(s)' : 'Compliance clean (0 flags)') },
      { ok: editedOrReviewed, warn: !editedOrReviewed, label: editedOrReviewed ? 'Human touch / review logged' : 'Unreviewed generated draft' }
    ];

    document.getElementById('gateChecklist').innerHTML = checks.map(function (c) {
      var cls = c.ok ? 'check-pass' : (c.warn ? 'check-warn' : 'check-fail');
      var sym = c.ok ? '✓' : (c.warn ? '!' : '✕');
      return '<div class="check-item ' + cls + '"><span class="check-dot" aria-hidden="true">' + sym + '</span><span>' + escapeHtml(c.label) + '</span></div>';
    }).join('');

    var profile = buildVoiceProfile(state.sliders);
    document.getElementById('gatePacketSummary').innerHTML =
      '<div class="packet-kv">' +
        '<div class="packet-row"><span>Product</span><strong>' + escapeHtml(state.brief.product) + '</strong></div>' +
        '<div class="packet-row"><span>Channel</span><strong>' + escapeHtml(state.brief.channel) + '</strong></div>' +
        '<div class="packet-row"><span>Focal Hook</span><strong>' + (focal ? escapeHtml(focal.id + ' · ' + truncate(focal.text, 56)) : 'None') + '</strong></div>' +
        '<div class="packet-row"><span>Active Tab</span><strong>' + escapeHtml(state.creativeTab.toUpperCase()) + (state.manualCreative[state.creativeTab] != null ? ' (Manual)' : ' (Synced)') + '</strong></div>' +
        '<div class="packet-row"><span>Slider Profile</span><strong>' + escapeHtml(profile.voice + 'V / ' + profile.urgency + 'U / ' + profile.compliance + 'C') + '</strong></div>' +
        '<div class="packet-row"><span>Compliance Score</span><strong>' + comp.score + '/100</strong></div>' +
        '<div class="packet-row"><span>CTA Goal</span><strong>' + escapeHtml(state.brief.ctaGoal) + '</strong></div>' +
      '</div>';

    // Audit timeline
    document.getElementById('auditCountPill').textContent = state.auditLog.length + ' checkpoint' + (state.auditLog.length === 1 ? '' : 's');
    var actionColors = {
      INIT: 'tag-id',
      PRESET: 'tag-angle',
      PAUSED: 'tag-warn',
      OVERRIDDEN: 'tag-custom',
      APPROVED: 'tag-ok',
      REJECTED: 'tag-bad',
      ITERATED: 'tag-mutated',
      ROLLBACK: 'tag-focal',
      SNAPSHOT: 'tag-id'
    };

    document.getElementById('auditTimeline').innerHTML = state.auditLog.map(function (entry, idx) {
      var expanded = !!expandedAuditIds[entry.id];
      var actionCls = actionColors[entry.action] || 'tag-id';
      var detailJson = expanded ? JSON.stringify({
        id: entry.id,
        cycle: 'v' + entry.snapshot.cycle,
        pipelineState: entry.snapshot.pipelineState,
        product: entry.snapshot.brief.product,
        hooksCount: entry.snapshot.hooks.length,
        approvedHooks: entry.snapshot.hooks.filter(function (h) { return h.status === 'approved'; }).map(function (h) { return h.id; }),
        focalHookId: entry.snapshot.focalHookId,
        sliders: entry.snapshot.sliders,
        telemetry: entry.snapshot.telemetry
      }, null, 2) : '';

      return '<div class="audit-entry">' +
        '<div class="audit-entry-top">' +
          '<div class="audit-left">' +
            '<span class="audit-id">' + escapeHtml(entry.id) + '</span>' +
            '<span class="tag ' + actionCls + '">' + escapeHtml(entry.action) + '</span>' +
            '<span class="state-badge state-' + escapeHtml(String(entry.pipelineState).toLowerCase()) + '" style="padding:2px 8px;font-size:10px">' + escapeHtml(entry.pipelineState) + '</span>' +
            '<span class="audit-ts">' + escapeHtml(formatTimestamp(entry.timestamp)) + '</span>' +
          '</div>' +
          '<div class="audit-left">' +
            '<button type="button" class="btn btn-ghost btn-xs" data-toggle-audit="' + escapeHtml(entry.id) + '">' + (expanded ? 'Hide Snapshot' : 'Inspect Diff') + '</button>' +
            '<button type="button" class="btn btn-secondary btn-xs" data-rollback-id="' + escapeHtml(entry.id) + '"' + (idx === 0 ? ' title="Restore this latest recorded snapshot"' : '') + '>Rollback</button>' +
          '</div>' +
        '</div>' +
        '<div class="audit-diff">Δ ' + escapeHtml(entry.diffSummary) + '</div>' +
        (entry.note ? '<div class="audit-note">' + escapeHtml(entry.note) + '</div>' : '') +
        (expanded ? '<pre class="audit-detail-panel">' + escapeHtml(detailJson) + '</pre>' : '') +
      '</div>';
    }).join('');
  }

  function renderTrendSvg(preset) {
    var points = state.cycleHistory.slice().reverse().map(function (c) {
      return { label: 'v' + c.cycle, ctr: c.ctr, hold: c.hold, fatigue: c.fatigue, live: false };
    });
    points.push({ label: 'v' + state.cycle + '*', ctr: state.telemetry.ctr, hold: state.telemetry.hold, fatigue: state.telemetry.fatigue, live: true });

    var W = 480;
    var H = 164;
    var padL = 34;
    var padR = 20;
    var padT = 16;
    var padB = 26;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    function xAt(i) {
      if (points.length === 1) return padL + plotW / 2;
      return padL + (i / (points.length - 1)) * plotW;
    }
    function yAtPct(val) {
      return padT + plotH - (Math.max(0, Math.min(100, val)) / 100) * plotH;
    }

    var grid = [0, 25, 50, 75, 100].map(function (g) {
      var y = yAtPct(g);
      return '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="#222a3a" stroke-dasharray="3,3" />' +
        '<text x="' + (padL - 6) + '" y="' + (y + 3) + '" fill="#66738c" font-size="9.5" text-anchor="end" font-family="ui-monospace, monospace">' + g + '</text>';
    }).join('');

    function polyline(accessor, color) {
      var coords = points.map(function (pt, i) { return xAt(i).toFixed(1) + ',' + yAtPct(accessor(pt)).toFixed(1); }).join(' ');
      var line = points.length > 1 ? '<polyline fill="none" stroke="' + color + '" stroke-width="2.2" points="' + coords + '" />' : '';
      var dots = points.map(function (pt, i) {
        return '<circle cx="' + xAt(i).toFixed(1) + '" cy="' + yAtPct(accessor(pt)).toFixed(1) + '" r="' + (pt.live ? '4.5' : '3.5') + '" fill="' + color + '" stroke="#0a0d14" stroke-width="1.5" />';
      }).join('');
      return line + dots;
    }

    var labels = points.map(function (pt, i) {
      return '<text x="' + xAt(i).toFixed(1) + '" y="' + (H - 8) + '" fill="#9aa6be" font-size="10" text-anchor="middle" font-family="ui-monospace, monospace">' + escapeHtml(pt.label) + '</text>';
    }).join('');

    void preset;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cycle trend comparing Hook Hold, Fatigue, and scaled CTR">' +
      grid +
      polyline(function (p) { return p.hold; }, '#22d3ee') +
      polyline(function (p) { return p.fatigue; }, '#f59e0b') +
      polyline(function (p) { return p.ctr * 15; }, '#10b981') +
      labels +
      '</svg>' +
      '<div class="chart-legend">' +
        '<span><i class="legend-dot" style="background:#22d3ee"></i>Hold Rate (%)</span>' +
        '<span><i class="legend-dot" style="background:#f59e0b"></i>Fatigue (0–100)</span>' +
        '<span><i class="legend-dot" style="background:#10b981"></i>CTR (×15 scale)</span>' +
        '<span>* live simulated cycle</span>' +
      '</div>';
  }

  function renderStage5() {
    var preset = PRESETS[state.presetId] || PRESETS.skincare;
    var t = state.telemetry;
    var diag = diagnoseTelemetry(t, preset.targetCpa);

    document.getElementById('telemetryCyclePill').textContent = 'Cycle v' + state.cycle;
    document.getElementById('runIterBtnLabel').textContent = 'Run Iteration Cycle (v' + state.cycle + ' → v' + (state.cycle + 1) + ')';
    document.getElementById('btnRunIterationFoot').textContent = 'Run Cycle v' + state.cycle + ' → v' + (state.cycle + 1);
    document.getElementById('cpaTargetLabel').textContent = 'Target $' + preset.targetCpa;

    document.getElementById('simCtr').value = t.ctr;
    document.getElementById('simCpa').value = t.cpa;
    document.getElementById('simHold').value = t.hold;
    document.getElementById('simFatigue').value = t.fatigue;
    document.getElementById('valCtr').textContent = Number(t.ctr).toFixed(1) + '%';
    document.getElementById('valCpa').textContent = '$' + t.cpa;
    document.getElementById('valHold').textContent = t.hold + '%';
    document.getElementById('valFatigue').textContent = t.fatigue;

    document.getElementById('telemetryKpiStrip').innerHTML =
      '<div class="kpi-card"><span class="kpi-label">CTR</span><span class="kpi-value ' + (t.ctr >= 1.8 ? 'kpi-ok' : (t.ctr >= 1.4 ? 'kpi-warn' : 'kpi-bad')) + '">' + Number(t.ctr).toFixed(1) + '%</span><span class="kpi-sub">Benchmark ≥ 1.8%</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">CPA</span><span class="kpi-value ' + (t.cpa <= preset.targetCpa ? 'kpi-ok' : (t.cpa <= preset.targetCpa * 1.15 ? 'kpi-warn' : 'kpi-bad')) + '">$' + t.cpa + '</span><span class="kpi-sub">Target ≤ $' + preset.targetCpa + '</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">3s Hook Hold</span><span class="kpi-value ' + (t.hold >= 32 ? 'kpi-ok' : (t.hold >= 28 ? 'kpi-warn' : 'kpi-bad')) + '">' + t.hold + '%</span><span class="kpi-sub">Benchmark ≥ 32%</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Fatigue</span><span class="kpi-value ' + (t.fatigue < 50 ? 'kpi-ok' : (t.fatigue < 65 ? 'kpi-warn' : 'kpi-bad')) + '">' + t.fatigue + '</span><span class="kpi-sub">Alert ≥ 65</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Cycle</span><span class="kpi-value kpi-sky">v' + state.cycle + '</span><span class="kpi-sub">' + state.cycleHistory.length + ' loops completed</span></div>';

    var diagBadge = document.getElementById('diagBadge');
    diagBadge.textContent = diag.label;
    diagBadge.className = 'pill tag ' + diag.pillClass;

    var extraIssues = diag.issues.slice(1).map(function (it) {
      return '<div style="margin-top:6px;font-size:12px">• <strong>' + escapeHtml(it.title) + ':</strong> ' + escapeHtml(it.msg) + '</div>';
    }).join('');
    document.getElementById('diagBox').innerHTML =
      '<strong>Primary Diagnosis — ' + escapeHtml(diag.label) + ':</strong> ' + escapeHtml(diag.summary) + extraIssues;

    document.getElementById('trendChartWrap').innerHTML = renderTrendSvg(preset);

    var board = computeVariantLeaderboard(state);
    document.getElementById('leaderboardBody').innerHTML = board.map(function (row) {
      var roleCls = row.role === 'WINNER' ? 'tag-ok' : (row.role === 'LOSER' ? 'tag-bad' : 'tag-id');
      return '<tr>' +
        '<td><span class="tag ' + roleCls + '">' + row.role + '</span></td>' +
        '<td style="font-family:var(--font-mono)">' + escapeHtml(row.id) + '</td>' +
        '<td><span class="tag tag-angle">' + escapeHtml(row.angle) + '</span></td>' +
        '<td>' + escapeHtml(truncate(row.text, 78)) + '</td>' +
        '<td style="font-family:var(--font-mono)">' + row.ctr.toFixed(2) + '%</td>' +
        '<td style="font-family:var(--font-mono)">' + row.hold + '%</td>' +
        '<td style="font-family:var(--font-mono)">$' + row.cpa + '</td>' +
      '</tr>';
    }).join('');

    document.getElementById('cycleHistoryCount').textContent = state.cycleHistory.length + ' cycle' + (state.cycleHistory.length === 1 ? '' : 's') + ' completed';
    var histBody = document.getElementById('cycleHistoryBody');
    if (!state.cycleHistory.length) {
      histBody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#66738c;padding:18px">No closed-loop iterations yet. Tune telemetry sliders above and click <strong>Run Iteration Cycle</strong>.</td></tr>';
    } else {
      histBody.innerHTML = state.cycleHistory.map(function (c) {
        return '<tr>' +
          '<td style="font-family:var(--font-mono)">v' + c.cycle + ' → v' + c.nextCycle + '</td>' +
          '<td style="font-family:var(--font-mono)">' + Number(c.ctr).toFixed(1) + '%</td>' +
          '<td style="font-family:var(--font-mono)">$' + c.cpa + '</td>' +
          '<td style="font-family:var(--font-mono)">' + c.hold + '%</td>' +
          '<td style="font-family:var(--font-mono)">' + c.fatigue + '</td>' +
          '<td>' + escapeHtml(c.diagnosis) + '</td>' +
          '<td style="font-family:var(--font-mono)">' + escapeHtml(c.winnerId) + '</td>' +
          '<td style="font-family:var(--font-mono)">' + escapeHtml(c.mutationsAdded) + '</td>' +
        '</tr>';
      }).join('');
    }
  }

  function renderAll() {
    renderHeaderAndDag();
    renderStage1();
    renderStage2();
    renderStage3();
    renderStage4();
    renderStage5();
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg, 'ok');
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg, 'ok');
    } catch (e) {
      showToast('Clipboard blocked by browser — please copy manually.', 'warn');
    }
    document.body.removeChild(ta);
  }

  function exportJsonRunbook() {
    var focal = getFocalHook();
    var payload = {
      app: 'AdFlow HITL',
      schemaVersion: '1.0',
      exportedAt: new Date().toISOString(),
      cycle: state.cycle,
      pipelineState: state.pipelineState,
      presetId: state.presetId,
      brief: state.brief,
      painPoints: state.painPoints,
      competitors: state.competitors,
      hooks: state.hooks,
      focalHookId: focal ? focal.id : null,
      sliders: state.sliders,
      creativePack: {
        ugc: state.manualCreative.ugc != null ? state.manualCreative.ugc : generateCreativeContent(state, 'ugc', focal).text,
        static: state.manualCreative.static != null ? state.manualCreative.static : generateCreativeContent(state, 'static', focal).text,
        storyboard: state.manualCreative.storyboard != null ? state.manualCreative.storyboard : generateCreativeContent(state, 'storyboard', focal).text
      },
      compliance: {
        ugc: scanCompliance(state.manualCreative.ugc != null ? state.manualCreative.ugc : generateCreativeContent(state, 'ugc', focal).text, state.brief.taboos, state.sliders.compliance),
        static: scanCompliance(state.manualCreative.static != null ? state.manualCreative.static : generateCreativeContent(state, 'static', focal).text, state.brief.taboos, state.sliders.compliance),
        storyboard: scanCompliance(state.manualCreative.storyboard != null ? state.manualCreative.storyboard : generateCreativeContent(state, 'storyboard', focal).text, state.brief.taboos, state.sliders.compliance)
      },
      telemetry: state.telemetry,
      cycleHistory: state.cycleHistory,
      auditLog: state.auditLog
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'adflow-hitl-runbook-v' + state.cycle + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast('Exported adflow-hitl-runbook-v' + state.cycle + '.json', 'ok');
  }

  function applyPreset(presetId, clearHistory) {
    var prevLog = clearHistory ? [] : (state.auditLog || []).slice();
    var prevSeq = clearHistory ? 1 : (state.nextCheckpointSeq || 1);
    state = buildInitialState(presetId);
    state.auditLog = prevLog;
    state.nextCheckpointSeq = prevSeq;
    pushAudit(state, 'PRESET', (clearHistory ? 'Reset studio to preset "' : 'Switched preset to "') + PRESETS[presetId].label + '".');
    editingHookId = null;
    expandedAuditIds = {};
    saveState();
    renderAll();
    showToast((clearHistory ? 'Reset studio to ' : 'Switched preset to ') + PRESETS[presetId].label, 'info');
  }

  function reScoreAllHooks() {
    state.hooks.forEach(function (h) { h.score = scoreHook(h, state); });
  }

  function runIterationAction() {
    var res = mutateHooksForCycle(state);
    saveState();
    renderAll();
    showToast('Cycle v' + (state.cycle - 1) + ' → v' + state.cycle + ' complete (' + res.diag.label + '). Added ' + res.added.length + ' mutated hooks in Stage 2!', 'ok');
  }

  function bindEvents() {
    // Modal buttons
    document.getElementById('confirmModalCancel').addEventListener('click', closeConfirm);
    document.getElementById('confirmModalOk').addEventListener('click', function () {
      var cb = confirmCallback;
      closeConfirm();
      if (cb) cb();
    });
    document.getElementById('confirmModal').addEventListener('click', function (e) {
      if (e.target.id === 'confirmModal') closeConfirm();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeConfirm();
    });

    // Global delegated clicks
    document.addEventListener('click', function (e) {
      var dagBtn = e.target.closest('[data-dag-stage]');
      if (dagBtn) return goToStage(dagBtn.getAttribute('data-dag-stage'));

      var goBtn = e.target.closest('[data-go-stage]');
      if (goBtn) return goToStage(goBtn.getAttribute('data-go-stage'));

      var presetBtn = e.target.closest('[data-preset-id]');
      if (presetBtn) return applyPreset(presetBtn.getAttribute('data-preset-id'));

      var delPain = e.target.closest('[data-del-pain]');
      if (delPain) {
        var pi = Number(delPain.getAttribute('data-del-pain'));
        state.painPoints.splice(pi, 1);
        reScoreAllHooks();
        saveState();
        renderAll();
        return showToast('Removed pain point.', 'info');
      }

      var delComp = e.target.closest('[data-del-comp]');
      if (delComp) {
        var ci = Number(delComp.getAttribute('data-del-comp'));
        state.competitors.splice(ci, 1);
        saveState();
        renderAll();
        return showToast('Removed competitor claim.', 'info');
      }

      var filterBtn = e.target.closest('[data-hook-filter]');
      if (filterBtn) {
        state.hookFilter = filterBtn.getAttribute('data-hook-filter');
        saveState();
        return renderStage2();
      }

      var statusBtn = e.target.closest('[data-hook-status]');
      if (statusBtn) {
        var hid = statusBtn.getAttribute('data-hook-id');
        var nextSt = statusBtn.getAttribute('data-hook-status');
        var hk = state.hooks.find(function (x) { return x.id === hid; });
        if (hk) {
          hk.status = nextSt;
          if (nextSt === 'approved') state.focalHookId = hk.id;
          saveState();
          renderAll();
          showToast(hid + ' marked ' + nextSt + '.', nextSt === 'approved' ? 'ok' : 'warn');
        }
        return;
      }

      var editBtn = e.target.closest('[data-edit-hook]');
      if (editBtn) {
        editingHookId = editBtn.getAttribute('data-edit-hook');
        return renderStage2();
      }

      if (e.target.closest('[data-cancel-edit]')) {
        editingHookId = null;
        return renderStage2();
      }

      var saveHookBtn = e.target.closest('[data-save-hook]');
      if (saveHookBtn) {
        var sid = saveHookBtn.getAttribute('data-save-hook');
        var targetHook = state.hooks.find(function (x) { return x.id === sid; });
        if (targetHook) {
          var newText = document.getElementById('editHookText-' + sid).value.trim();
          var newThesis = document.getElementById('editHookThesis-' + sid).value.trim();
          if (newText.length < 6) return showToast('Hook text is too short.', 'warn');
          targetHook.text = newText;
          targetHook.thesis = newThesis || targetHook.thesis;
          targetHook.score = scoreHook(targetHook, state);
          if (targetHook.origin === 'generated') targetHook.origin = 'custom';
          editingHookId = null;
          state.pipelineState = 'OVERRIDDEN';
          pushAudit(state, 'OVERRIDDEN', 'Edited hook ' + sid + ' inline.');
          saveState();
          renderAll();
          showToast('Saved inline edit for ' + sid + ' (score ' + targetHook.score + ').', 'ok');
        }
        return;
      }

      var useHookBtn = e.target.closest('[data-use-hook]');
      if (useHookBtn) {
        state.focalHookId = useHookBtn.getAttribute('data-use-hook');
        saveState();
        goToStage(3);
        return showToast('Loaded ' + state.focalHookId + ' into Stage 3 Creative Pack.', 'info');
      }

      var delHookBtn = e.target.closest('[data-delete-hook]');
      if (delHookBtn) {
        var did = delHookBtn.getAttribute('data-delete-hook');
        state.hooks = state.hooks.filter(function (x) { return x.id !== did; });
        if (state.focalHookId === did) state.focalHookId = state.hooks[0] ? state.hooks[0].id : null;
        saveState();
        renderAll();
        return showToast('Deleted custom hook ' + did + '.', 'info');
      }

      var tabBtn = e.target.closest('[data-creative-tab]');
      if (tabBtn) {
        state.creativeTab = tabBtn.getAttribute('data-creative-tab');
        saveState();
        renderHeaderAndDag();
        return renderStage3();
      }

      var toggleAudit = e.target.closest('[data-toggle-audit]');
      if (toggleAudit) {
        var aid = toggleAudit.getAttribute('data-toggle-audit');
        expandedAuditIds[aid] = !expandedAuditIds[aid];
        return renderStage4();
      }

      var rollbackBtn = e.target.closest('[data-rollback-id]');
      if (rollbackBtn) {
        var rid = rollbackBtn.getAttribute('data-rollback-id');
        var entry = state.auditLog.find(function (x) { return x.id === rid; });
        if (!entry) return;
        var snap = deepClone(entry.snapshot);
        state.presetId = snap.presetId;
        state.pipelineState = snap.pipelineState;
        state.cycle = snap.cycle;
        state.seed = snap.seed;
        state.brief = snap.brief;
        state.painPoints = snap.painPoints;
        state.competitors = snap.competitors;
        state.hooks = snap.hooks;
        state.focalHookId = snap.focalHookId;
        state.creativeTab = snap.creativeTab;
        state.sliders = snap.sliders;
        state.manualCreative = snap.manualCreative;
        state.telemetry = snap.telemetry;
        state.cycleHistory = snap.cycleHistory;
        state.hookFilter = snap.hookFilter || 'all';
        pushAudit(state, 'ROLLBACK', 'Rolled back state to immutable snapshot ' + rid + '.');
        saveState();
        renderAll();
        return showToast('Rolled back to ' + rid + ' (new immutable ROLLBACK entry recorded).', 'ok');
      }

      var simBtn = e.target.closest('[data-sim-scenario]');
      if (simBtn) {
        var sc = simBtn.getAttribute('data-sim-scenario');
        var preset = PRESETS[state.presetId] || PRESETS.skincare;
        if (sc === 'winner') state.telemetry = { ctr: 3.1, cpa: Math.max(10, Math.round(preset.targetCpa * 0.78)), hold: 46, fatigue: 24 };
        if (sc === 'hook-drop') state.telemetry = { ctr: 1.3, cpa: Math.round(preset.targetCpa * 1.18), hold: 21, fatigue: 38 };
        if (sc === 'fatigue') state.telemetry = { ctr: 1.5, cpa: Math.round(preset.targetCpa * 1.12), hold: 33, fatigue: 78 };
        if (sc === 'cpa-leak') state.telemetry = { ctr: 2.0, cpa: Math.round(preset.targetCpa * 1.48), hold: 35, fatigue: 44 };
        saveState();
        renderStage5();
        renderHeaderAndDag();
        return showToast('Applied telemetry scenario: ' + simBtn.textContent, 'info');
      }
    });

    // Top bar actions
    document.getElementById('btnTopSnapshot').addEventListener('click', function () {
      pushAudit(state, 'SNAPSHOT', 'Manual studio checkpoint captured.');
      saveState();
      renderAll();
      showToast('Captured immutable checkpoint ' + state.auditLog[0].id + '.', 'ok');
    });
    document.getElementById('btnTopExport').addEventListener('click', exportJsonRunbook);
    document.getElementById('btnTopReset').addEventListener('click', function () {
      openConfirm('Reset entire studio?', 'This resets your local draft, hooks, sliders, and audit log back to the default DTC Skincare preset.', 'Reset Studio', function () {
        applyPreset('skincare', true);
      });
    });

    // Stage 1 brief bindings
    var briefIds = {
      briefProduct: 'product',
      briefCategory: 'category',
      briefAudience: 'audience',
      briefPromise: 'promise',
      briefChannel: 'channel',
      briefCtaGoal: 'ctaGoal',
      briefTaboos: 'taboos'
    };
    Object.keys(briefIds).forEach(function (domId) {
      var el = document.getElementById(domId);
      el.addEventListener('input', function () {
        state.brief[briefIds[domId]] = el.value;
        reScoreAllHooks();
        saveState();
        renderHeaderAndDag();
        renderStage1();
      });
      el.addEventListener('change', function () {
        state.brief[briefIds[domId]] = el.value;
        reScoreAllHooks();
        saveState();
        renderAll();
      });
    });

    document.getElementById('painPointsBody').addEventListener('input', function (e) {
      var idx = e.target.getAttribute('data-pain-idx');
      var fld = e.target.getAttribute('data-pain-field');
      if (idx == null || !fld) return;
      state.painPoints[Number(idx)][fld] = e.target.value;
      reScoreAllHooks();
      saveState();
    });
    document.getElementById('painPointsBody').addEventListener('change', function (e) {
      var idx = e.target.getAttribute('data-pain-idx');
      var fld = e.target.getAttribute('data-pain-field');
      if (idx == null || !fld) return;
      state.painPoints[Number(idx)][fld] = e.target.value;
      reScoreAllHooks();
      saveState();
      renderStage1();
      renderHeaderAndDag();
    });

    document.getElementById('competitorsBody').addEventListener('input', function (e) {
      var idx = e.target.getAttribute('data-comp-idx');
      var fld = e.target.getAttribute('data-comp-field');
      if (idx == null || !fld) return;
      state.competitors[Number(idx)][fld] = e.target.value;
      saveState();
    });
    document.getElementById('competitorsBody').addEventListener('change', function (e) {
      var idx = e.target.getAttribute('data-comp-idx');
      var fld = e.target.getAttribute('data-comp-field');
      if (idx == null || !fld) return;
      state.competitors[Number(idx)][fld] = e.target.value;
      saveState();
      renderStage1();
      renderHeaderAndDag();
    });

    document.getElementById('btnAddPain').addEventListener('click', function () {
      state.painPoints.push({
        id: 'P-' + (state.painPoints.length + 1),
        pain: 'New friction point — click to edit',
        trigger: 'Key decision moment',
        severity: 'Medium',
        quote: '"Replace with customer language"'
      });
      saveState();
      renderAll();
      showToast('Added editable pain-point row.', 'info');
    });

    document.getElementById('btnAddCompetitor').addEventListener('click', function () {
      state.competitors.push({
        id: 'C-' + (state.competitors.length + 1),
        name: 'New Rival',
        claim: 'Common category promise',
        gap: 'Specific counter-angle',
        risk: 'Med'
      });
      saveState();
      renderAll();
      showToast('Added editable competitor row.', 'info');
    });

    document.getElementById('btnResetPreset').addEventListener('click', function () {
      applyPreset(state.presetId);
    });

    document.getElementById('btnSynthesize').addEventListener('click', function () {
      state.seed += 1;
      var preserved = state.hooks.filter(function (h) { return h.origin === 'custom'; });
      var generated = generateHooksFromBrief(state, state.seed);
      state.hooks = preserved.concat(generated);
      state.focalHookId = state.hooks[0] ? state.hooks[0].id : null;
      state.pipelineState = 'DRAFT';
      pushAudit(state, 'SNAPSHOT', 'Synthesized fresh Stage 2 hooks (seed #' + state.seed + ') from updated brief.');
      saveState();
      goToStage(2);
      showToast('Synthesized ' + generated.length + ' hooks from your brief (custom hooks preserved).', 'ok');
    });

    // Stage 2 actions
    document.getElementById('btnShuffleHooks').addEventListener('click', function () {
      state.seed += 1;
      var kept = state.hooks.filter(function (h) { return h.origin === 'custom' || h.origin === 'mutated'; });
      var fresh = generateHooksFromBrief(state, state.seed);
      state.hooks = kept.concat(fresh);
      if (!state.focalHookId && state.hooks[0]) state.focalHookId = state.hooks[0].id;
      saveState();
      renderAll();
      showToast('Shuffled deterministic angle bank (seed #' + state.seed + ').', 'info');
    });

    document.getElementById('btnApproveTop3').addEventListener('click', function () {
      var sorted = state.hooks.slice().sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
      sorted.forEach(function (h) { h.status = 'approved'; });
      if (sorted[0]) state.focalHookId = sorted[0].id;
      saveState();
      renderAll();
      showToast('Approved top ' + sorted.length + ' hooks by score.', 'ok');
    });

    document.getElementById('btnToggleCustomHook').addEventListener('click', function () {
      document.getElementById('customHookDrawer').classList.toggle('hidden');
      document.getElementById('customHookText').focus();
    });
    document.getElementById('btnCloseCustomHook').addEventListener('click', function () {
      document.getElementById('customHookDrawer').classList.add('hidden');
    });
    document.getElementById('btnSaveCustomHook').addEventListener('click', function () {
      var text = document.getElementById('customHookText').value.trim();
      var thesis = document.getElementById('customHookThesis').value.trim();
      var angle = document.getElementById('customHookAngle').value;
      var emotion = document.getElementById('customHookEmotion').value.trim() || 'Human override';
      if (text.length < 8) return showToast('Enter at least 8 characters for the custom hook.', 'warn');
      var maxNum = state.hooks.reduce(function (mx, h) {
        var m = /(\d+)/.exec(h.id);
        return Math.max(mx, m ? parseInt(m[1], 10) : 0);
      }, 0);
      var newHook = {
        id: 'H-' + String(maxNum + 1).padStart(2, '0'),
        angle: angle,
        emotion: emotion,
        lever: 'Human custom override',
        text: text,
        thesis: thesis || 'Manually injected hook override.',
        status: 'approved',
        origin: 'custom',
        cycle: state.cycle,
        parentId: null,
        score: 0
      };
      newHook.score = scoreHook(newHook, state);
      state.hooks.unshift(newHook);
      state.focalHookId = newHook.id;
      state.pipelineState = 'OVERRIDDEN';
      pushAudit(state, 'OVERRIDDEN', 'Added custom hook override ' + newHook.id + ' (' + angle + ').');
      document.getElementById('customHookText').value = '';
      document.getElementById('customHookThesis').value = '';
      document.getElementById('customHookDrawer').classList.add('hidden');
      saveState();
      renderAll();
      showToast('Added & approved custom hook ' + newHook.id + '!', 'ok');
    });

    // Stage 3 actions
    document.getElementById('activeHookSelect').addEventListener('change', function (e) {
      state.focalHookId = e.target.value;
      saveState();
      renderAll();
    });

    ['Voice', 'Urgency', 'Compliance'].forEach(function (name) {
      var key = name.toLowerCase();
      document.getElementById('slider' + name).addEventListener('input', function (e) {
        state.sliders[key] = Number(e.target.value);
        if (key === 'compliance') reScoreAllHooks();
        saveState();
        renderHeaderAndDag();
        renderStage3();
      });
    });

    document.getElementById('creativeEditor').addEventListener('input', function (e) {
      state.manualCreative[state.creativeTab] = e.target.value;
      saveState();
      document.getElementById('manualEditBadge').classList.remove('hidden');
      var words = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0;
      document.getElementById('creativeMetricsPill').textContent = words + ' words · ~' + Math.max(5, Math.round((words / 150) * 60)) + 's read';
      renderCompliancePanel(e.target.value);
      renderHeaderAndDag();
    });

    document.getElementById('btnRegeneratePack').addEventListener('click', function () {
      state.manualCreative[state.creativeTab] = null;
      saveState();
      renderStage3();
      renderHeaderAndDag();
      showToast('Regenerated ' + state.creativeTab.toUpperCase() + ' directly from sliders.', 'info');
    });

    document.getElementById('btnSoftenEditor').addEventListener('click', function () {
      var current = getActiveCreativeText();
      var res = softenClaims(current, state.brief.taboos, state.sliders.compliance);
      if (res.changed === 0) return showToast('No risky phrases needed softening.', 'ok');
      state.manualCreative[state.creativeTab] = res.text;
      saveState();
      renderStage3();
      renderHeaderAndDag();
      showToast('Auto-softened ' + res.changed + ' risky phrase' + (res.changed === 1 ? '' : 's') + '.', 'ok');
    });

    document.getElementById('btnCopyActiveTab').addEventListener('click', function () {
      copyToClipboard(getActiveCreativeText(), 'Copied ' + state.creativeTab.toUpperCase() + ' creative to clipboard.');
    });

    // Stage 4 actions
    document.getElementById('btnGateSnapshot').addEventListener('click', function () {
      var note = document.getElementById('gateNote').value.trim() || 'Manual gate checkpoint captured.';
      pushAudit(state, 'SNAPSHOT', note);
      saveState();
      renderAll();
      showToast('Saved immutable checkpoint ' + state.auditLog[0].id + '.', 'ok');
    });

    document.getElementById('btnGatePause').addEventListener('click', function () {
      var note = document.getElementById('gateNote').value.trim() || 'Paused for human review before launch release.';
      state.pipelineState = 'PAUSED_HITL';
      pushAudit(state, 'PAUSED', note);
      saveState();
      renderAll();
      showToast('Pipeline paused at HITL Gate (' + state.auditLog[0].id + ').', 'warn');
    });

    document.getElementById('btnGateOverride').addEventListener('click', function () {
      var drawer = document.getElementById('overrideDrawer');
      var focal = getFocalHook();
      document.getElementById('overrideHook').value = focal ? focal.text : '';
      document.getElementById('overrideCta').value = state.brief.ctaGoal || '';
      document.getElementById('overrideBody').value = getActiveCreativeText();
      drawer.classList.remove('hidden');
      document.getElementById('overrideHook').focus();
    });

    document.getElementById('btnCancelOverride').addEventListener('click', function () {
      document.getElementById('overrideDrawer').classList.add('hidden');
    });

    document.getElementById('btnCommitOverride').addEventListener('click', function () {
      var focal = getFocalHook();
      var newHookText = document.getElementById('overrideHook').value.trim();
      var newCta = document.getElementById('overrideCta').value.trim();
      var ack = document.getElementById('overrideComplianceAck').value;
      var newBody = document.getElementById('overrideBody').value;
      var note = document.getElementById('gateNote').value.trim();
      if (focal && newHookText) {
        focal.text = newHookText;
        focal.origin = 'custom';
        focal.score = scoreHook(focal, state);
      }
      if (newCta) state.brief.ctaGoal = newCta;
      state.manualCreative[state.creativeTab] = newBody;
      state.pipelineState = 'OVERRIDDEN';
      pushAudit(state, 'OVERRIDDEN', (note ? note + ' | ' : '') + 'Human override committed (' + ack + ').');
      document.getElementById('overrideDrawer').classList.add('hidden');
      saveState();
      renderAll();
      showToast('Human override committed & logged as ' + state.auditLog[0].id + '.', 'ok');
    });

    document.getElementById('btnGateApprove').addEventListener('click', function () {
      var focal = getFocalHook();
      var comp = scanCompliance((focal ? focal.text + '\n' : '') + getActiveCreativeText(), state.brief.taboos, state.sliders.compliance);
      var note = document.getElementById('gateNote').value.trim() || 'Approved for launch release.';
      function commitApprove() {
        state.pipelineState = 'APPROVED';
        pushAudit(state, 'APPROVED', note + (comp.blockers > 0 ? ' [Approved with ' + comp.blockers + ' flagged blocker(s) acknowledged]' : ''));
        saveState();
        renderAll();
        showToast('Creative pack APPROVED to launch (' + state.auditLog[0].id + ').', 'ok');
      }
      if (comp.blockers > 0) {
        openConfirm(
          'Approve with ' + comp.blockers + ' compliance blocker(s)?',
          'Stage 3 flagged risky claim phrase(s). Approving will permanently log your human override acknowledgment in the immutable audit log.',
          'Acknowledge & Approve',
          commitApprove
        );
      } else {
        commitApprove();
      }
    });

    document.getElementById('btnGateReject').addEventListener('click', function () {
      var focal = getFocalHook();
      var note = document.getElementById('gateNote').value.trim() || 'Rejected at HITL Gate — returning to Stage 2 for hook revision.';
      if (focal) focal.status = 'rejected';
      state.pipelineState = 'PAUSED_HITL';
      pushAudit(state, 'REJECTED', note);
      saveState();
      goToStage(2);
      showToast('Rejected & returned to Stage 2 (' + (focal ? focal.id + ' marked rejected' : 'audit logged') + ').', 'bad');
    });

    // Stage 5 actions
    var simMap = {
      simCtr: 'ctr',
      simCpa: 'cpa',
      simHold: 'hold',
      simFatigue: 'fatigue'
    };
    Object.keys(simMap).forEach(function (domId) {
      document.getElementById(domId).addEventListener('input', function (e) {
        state.telemetry[simMap[domId]] = Number(e.target.value);
        saveState();
        renderStage5();
        renderHeaderAndDag();
      });
    });

    document.getElementById('btnRunIteration').addEventListener('click', runIterationAction);
    document.getElementById('btnRunIterationFoot').addEventListener('click', runIterationAction);
    document.getElementById('btnExportJson').addEventListener('click', exportJsonRunbook);
    document.getElementById('btnCopySpec').addEventListener('click', function () {
      copyToClipboard(buildSpecMarkdown(state), 'Copied Markdown spec summary to clipboard.');
    });
  }

  bindEvents();
  renderAll();
  var footerEl = document.getElementById('footerSavedAt');
  if (footerEl) {
    footerEl.textContent = 'Ready · ' + formatTimestamp(state.lastSavedAt);
  }
})(typeof window !== 'undefined' ? window : globalThis);
