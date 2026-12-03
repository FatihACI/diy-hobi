import json,sys,re
d=json.load(open('/home/claude/altin40.json'))
for pid in sys.argv[1:]:
    p=next(x for x in d['projeler'] if x['proje']['id']==pid)['proje']
    print(f"## {pid} | {p['ad']} | {p['zorluk']} | {p['sure']}")
    print("M:", "; ".join(re.sub(r'\s*\(.*?\)','',m['ad']) for m in p['malzemeler']))
    print("G:", " / ".join(p['guvenlik'][:4]))
    for i,a in enumerate(p['adimlar']):
        s=re.split(r'(?<=[.!?])\s+',a['aciklama'])
        print(f" {i+1}. {a['baslik']}: {' '.join(s[:3])[:260]}")
    print("İ:", (p.get('ipuclari') or [''])[0])
