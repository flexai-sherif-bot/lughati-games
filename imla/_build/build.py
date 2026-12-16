#!/usr/bin/env python3
"""يبني words.js و om-map.js من words_src.json + يزيل رسومات OpenMoji اللازمة.
التشغيل: python3 _build/build.py  (من مجلد imla)"""
import json, os, re, sys, urllib.request

BASE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(BASE)
SRC = os.path.join(BASE, 'words_src.json')
OM_JSON = os.path.join(BASE, 'openmoji.json')
OM_DIR = os.path.join(ROOT, 'om')
CDN = 'https://raw.githubusercontent.com/hfg-gmuend/openmoji/master/color/svg/%s.svg'

def fetch(url, path):
    if os.path.exists(path) and os.path.getsize(path) > 200:
        return True
    req = urllib.request.Request(url, headers={'User-Agent': 'lughati-build'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            data = r.read()
        with open(path, 'wb') as f:
            f.write(data)
        return True
    except Exception as e:
        print('  !!', url, e)
        return False

DR_DIR = os.path.join(ROOT, 'dr')
SVG_WRAP = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72">'
            '<g stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" '
            'stroke-miterlimit="10">%s</g></svg>\n')


def main():
    sys.path.insert(0, BASE)
    try:
        from draw_src import ART
    except Exception:
        ART = {}
    if not os.path.exists(OM_JSON):
        fetch('https://raw.githubusercontent.com/hfg-gmuend/openmoji/master/data/openmoji.json', OM_JSON)
    data = json.load(open(OM_JSON, encoding='utf-8'))
    by_name, by_tag = {}, {}
    for e in data:
        if e.get('skintone'):
            continue
        ann = (e.get('annotation') or '').lower().strip()
        hx = e.get('hexcode')
        if ann and ann not in by_name:
            by_name[ann] = hx
        for t in (e.get('tags') or '').split(','):
            t = t.strip().lower()
            if t and t not in by_tag:
                by_tag[t] = hx
        for t in (e.get('openmoji_tags') or '').split(','):
            t = t.strip().lower()
            if t and t not in by_tag:
                by_tag[t] = hx

    def resolve(kw):
        k = kw.lower().strip()
        if k in by_name:
            return by_name[k], 'name'
        cands = [a for a in by_name if k in a]
        if cands:
            cands.sort(key=lambda a: (len(a), a))
            return by_name[cands[0]], 'sub:' + cands[0]
        if k in by_tag:
            return by_tag[k], 'tag'
        return None, 'MISS'

    words = json.load(open(SRC, encoding='utf-8'))
    os.makedirs(OM_DIR, exist_ok=True)
    out = {'g3': [], 'g4': []}
    omap = {}
    missing, used = [], {}
    for i, (ar, kw, cat, lvl, rule) in enumerate(words):
        if kw.lower().startswith('dr:'):
            name = kw[3:].strip()
            body = ART.get(name)
            if not body:
                print('  !! رسمة يدوية ناقصة:', name, '|', ar)
                missing.append((ar, kw))
                continue
            os.makedirs(DR_DIR, exist_ok=True)
            open(os.path.join(DR_DIR, name + '.svg'), 'w', encoding='utf-8').write(SVG_WRAP % body)
            key = 'dr:' + name
            if key in used and used[key] != ar:
                print('  ~~ نفس الرسمة لكلمتين:', used[key], '|', ar, '=', kw)
            used[key] = ar
            omap[ar] = 'dr/%s.svg' % name
            grade = 'g3' if i % 2 == 0 else 'g4'
            out[grade].append({'w': ar, 'cat': cat, 'lvl': lvl, 'rule': rule})
            continue
        hx, how = resolve(kw)
        if not hx:
            missing.append((ar, kw))
            continue
        if hx in used and used[hx] != ar:
            print('  ~~ نفس الرسمة لكلمتين:', used[hx], '|', ar, '=', kw)
        used[hx] = ar
        path = os.path.join(OM_DIR, hx + '.svg')
        if not fetch(CDN % hx, path):
            missing.append((ar, kw))
            continue
        omap[ar] = 'om/%s.svg' % hx
        grade = 'g3' if i % 2 == 0 else 'g4'
        out[grade].append({'w': ar, 'cat': cat, 'lvl': lvl, 'rule': rule})
    # كتابة words.js
    lines = ["/* ===== كلمات ركن الإملاء =====\n"
             "   w: الكلمة بالتشكيل الكامل | cat: التصنيف اللي يظهر تحت الصورة\n"
             "   lvl: المستوى (داخلي فقط — لا يظهر للطالب) | rule: القاعدة الإملائية بعد النجاح\n"
             "   الرسومات من OpenMoji (CC BY-SA 4.0) — انظر om-map.js */\n"
             "window.IMLA_WORDS = {"]
    for g in ('g3', 'g4'):
        lines.append('  %s: [' % g)
        for w in out[g]:
            lines.append("    { w: %s, cat: %s, lvl: '%s', rule: %s }," % (
                json.dumps(w['w'], ensure_ascii=False),
                json.dumps(w['cat'], ensure_ascii=False),
                w['lvl'],
                json.dumps(w['rule'], ensure_ascii=False)))
        lines.append('  ],')
    lines.append('};')
    open(os.path.join(ROOT, 'words.js'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    open(os.path.join(ROOT, 'om-map.js'), 'w', encoding='utf-8').write(
        '/* خريطة الكلمة → رسمة OpenMoji (CC BY-SA 4.0 — openmoji.org) */\nwindow.IMLA_OM = ' +
        json.dumps(omap, ensure_ascii=False, indent=0).replace('\n', '') + ';\n')
    print('g3:', len(out['g3']), 'g4:', len(out['g4']), 'إجمالي:', len(omap))
    # فحص التكرار
    allw = [x['w'] for g in ('g3', 'g4') for x in out[g]]
    dupw = {x for x in allw if allw.count(x) > 1}
    if dupw:
        print('!! كلمات مكررة:', dupw)
    # فحص التكرار بعد تجريد التشكيل والهمزات (حَقيبة/حَقِيبة = تكرار)
    import re as _re
    def _norm(t):
        t = _re.sub(r'[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]', '', t)
        for a, b in (('أ','ا'),('إ','ا'),('آ','ا'),('ى','ي'),('ة','ه'),('ؤ','و'),('ئ','ي')):
            t = t.replace(a, b)
        return t.strip()
    byn = {}
    for x in allw:
        byn.setdefault(_norm(x), []).append(x)
    dupn = {k: v for k, v in byn.items() if len(v) > 1}
    if dupn:
        print('!! تكرار بعد تجريد التشكيل:', dupn)
    inv = {}
    for k, v in omap.items():
        inv.setdefault(v, []).append(k)
    dupp = {v: ks for v, ks in inv.items() if len(ks) > 1}
    if dupp:
        print('!! رسمة واحدة لأكتر من كلمة:', dupp)
    if missing:
        print('مش لاقي رسمة لـ', len(missing), ':')
        for m in missing:
            print('   ', m[0], '=', m[1])

if __name__ == '__main__':
    main()
