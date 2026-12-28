"""Dessins en hachures (Sogno d'eternità, Sardaigne). Usage : python3 outils/dessins.py
Sogno : silhouette et ligne relevées sur le topo photo des ouvreurs. Sardaigne : silhouettes stylisées."""
import random, pathlib
R = pathlib.Path(__file__).resolve().parent.parent / 'src/svg'
ENCRE, PAPIER, ROUILLE = '#0b0b0a', '#f3f1ec', '#b93a0e'

def coupes(poly, x):
    ys = []
    for (x1, y1), (x2, y2) in zip(poly, poly[1:] + poly[:1]):
        if (x1 <= x < x2) or (x2 <= x < x1):
            ys.append(y1 + (x - x1) * (y2 - y1) / (x2 - x1))
    ys.sort()
    return list(zip(ys[::2], ys[1::2]))

def hachures(poly, pas, ep, graine, long=(60, 230), op=1):
    r = random.Random(graine); d = []
    x = min(p[0] for p in poly) + pas / 2
    while x < max(p[0] for p in poly):
        for a, b in coupes(poly, x):
            y = a + r.uniform(0, 4)
            while y < b:
                f = min(b, y + r.uniform(*long))
                if f - y > 4: d.append(f'M{x:.1f} {y:.0f}V{f:.0f}')
                y = f + r.uniform(5, 15)
        x += pas + r.uniform(-.5, .5)
    return f'<path d="{"".join(d)}" fill="none" stroke="{ENCRE}" stroke-width="{ep}" opacity="{op}"/>'

def mer(x1, x2, y1, y2, graine):
    r = random.Random(graine); d = []; y = y1
    while y < y2:
        x = x1 + r.uniform(0, 30)
        while x < x2:
            f = min(x2, x + r.uniform(18, 90)); d.append(f'M{x:.0f} {y:.0f}H{f:.0f}'); x = f + r.uniform(8, 40)
        y += 8
    return f'<path d="{"".join(d)}" fill="none" stroke="{ENCRE}" stroke-width="1.3" opacity=".5"/>'

def ligne(pts, ep=4.2, tirets=False):
    d = 'M' + 'L'.join(f'{x} {y}' for x, y in pts)
    s = ' stroke-dasharray="3 9" stroke-linecap="round"' if tirets else ''
    return (f'<path d="{d}" fill="none" stroke="{PAPIER}" stroke-width="{ep*2.9:.1f}" stroke-linejoin="round"/>'
            f'<path d="{d}" fill="none" stroke="{ROUILLE}" stroke-width="{ep}" stroke-linejoin="round"{s}/>')

def relais(pts, r=7, ep=3.6):
    return f'<g fill="{PAPIER}" stroke="{ROUILLE}" stroke-width="{ep}">' + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x, y in pts) + '</g>'

def ecrit(nom, w, h, label, corps):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{label}">{corps}</svg>'
    for v in ('ordi', 'mobile'): (R / f'{nom}-{v}.svg').write_text(s)

# Sogno d'eternità
face = [(0,395),(45,352),(75,385),(110,325),(165,290),(205,185),(265,138),(330,75),(375,56),(430,75),(490,130),(530,200),(555,300),(590,500),(622,700),(700,900),(745,1100),(760,1292),(0,1292)]
fond = [(566,340),(635,310),(700,366),(745,400),(800,430),(866,455),(866,1292),(772,1292),(757,1100),(712,900),(634,700),(602,500)]
bas = [(628,1290),(614,1255),(607,1213),(592,1203),(580,1158),(560,1155),(537,1110),(524,1083),(517,1069),(553,1066),(545,1040),(537,1026),(539,1010),(547,996),(522,988),(525,934),(518,930),(533,893),(531,871),(515,850),(489,837),(484,785),(500,761),(491,700),(486,632),(482,605),(466,586),(461,535),(455,490),(444,467)]
orba = [(444,467),(420,456),(402,454),(340,510),(282,571)]
haut = [(282,571),(243,555),(241,535),(236,500),(239,470),(249,422),(243,372),(245,312),(241,261),(232,235),(233,215),(245,190),(263,176),(266,140),(277,129)]
arete = [(277,129),(310,100),(345,72),(376,57)]
rel = [(607,1213),(560,1155),(524,1083),(537,1026),(547,996),(525,934),(531,871),(489,837),(500,761),(491,700),(486,632),(466,586),(461,535),(444,467),(282,571),(241,535),(239,470),(249,422),(243,372),(245,312),(241,261),(233,215),(263,176),(277,129)]
ecrit('voies/sogno', 866, 1292, 'Face est du Sass Maor en hachures verticales, avec le tracé de Sogno d’eternità, ses relais et la descente de la Banca Orba en pointillés',
      hachures(fond, 9, 1.8, 3, op=.55) + hachures(face, 7.6, 3.1, 8) + ligne(orba, 4, True) + ligne(arete, 4, True) + ligne(bas) + ligne(haut) + relais(rel))

# Sardaigne : trois camps
def camp(nom, label, polys, routes, eau=None):
    c = ''.join(hachures(p, 7.2, ep, g, (30, 130), op) for p, ep, g, op in polys)
    if eau: c = mer(*eau) + c
    for r, rr in routes: c += ligne(r, 3.6) + relais(rr, 6, 3.2)
    ecrit('voyages/' + nom, 640, 420, label, c)

camp('baunei', 'Pedra Longa, aiguille calcaire au bord de la mer, et la face de Punta Giradili en retrait, silhouettes stylisées',
     [([(330,372),(346,250),(372,210),(388,120),(430,92),(470,60),(520,52),(566,30),(640,24),(640,372)], 1.9, 4, .6),
      ([(120,372),(138,300),(160,262),(172,190),(196,150),(208,96),(226,72),(240,98),(262,160),(276,214),(304,262),(322,318),(346,372)], 3, 5, 1)],
     [([(214,370),(206,310),(222,250),(212,190),(224,130),(226,74)], [(206,310),(222,250),(212,190),(224,130)])], (0, 640, 376, 416, 2))
camp('golgo', 'Aguglia di Goloritzè, aiguille dressée au-dessus de la crique, silhouette stylisée',
     [([(0,372),(0,196),(46,176),(92,196),(130,238),(176,262),(214,312),(246,372)], 1.9, 7, .6),
      ([(262,372),(276,316),(290,262),(296,204),(304,150),(316,96),(334,52),(352,40),(368,62),(378,112),(392,170),(400,232),(420,292),(446,340),(470,372)], 3, 9, 1)],
     [([(338,370),(330,308),(346,248),(336,188),(348,126),(350,42)], [(330,308),(346,248),(336,188),(348,126)])], (0, 640, 376, 416, 6))
camp('oliena', 'Punta Cusidore, grande face calcaire du Supramonte, silhouette stylisée',
     [([(440,404),(470,250),(520,214),(560,226),(604,250),(640,262),(640,404)], 1.9, 12, .6),
      ([(0,404),(30,342),(84,300),(120,222),(168,176),(204,110),(250,72),(286,34),(330,24),(372,48),(404,104),(438,168),(466,240),(498,316),(530,404)], 3, 11, 1)],
     [([(306,404),(292,344),(312,284),(298,222),(316,160),(304,96),(318,26)], [(292,344),(312,284),(298,222),(316,160),(304,96)])])
