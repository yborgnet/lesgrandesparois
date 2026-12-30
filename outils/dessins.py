"""Dessins en hachures (Sogno d'eternità, Sardaigne). Usage : python3 outils/dessins.py
Sogno : silhouette et ligne relevées sur le topo photo des ouvreurs. Sardaigne : silhouettes stylisées."""
import random, pathlib
R = pathlib.Path(__file__).resolve().parent.parent / 'src/svg'
ENCRE, PAPIER, ROUILLE = '#0b0b0a', '#f3f1ec', '#9c4407'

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

# Ultimo Valzer, Crozzon di Brenta : relevé sur « Tracé ensemble » (photo de 2020)
def t(pts, x0, y0, k): return [(round((x - x0) * k, 1), round((y - y0) * k, 1)) for x, y in pts]
C = lambda p: t(p, 560, 150, .5)
crozzon = C([(1030,1130),(1040,830),(1055,620),(1040,520),(1060,480),(1090,415),(1150,360),(1185,280),(1215,250),(1255,210),(1345,178),(1420,180),(1480,198),(1500,182),(1535,195),(1560,245),(1588,320),(1625,345),(1660,400),(1665,480),(1690,500),(1730,560),(1745,605),(1790,660),(1830,770),(1880,790),(1960,870),(2020,960),(2120,1040),(2190,1120),(2235,1220),(2240,1300),(2100,1305),(1700,1275),(1425,1192),(1200,1140)])
tosa = C([(560,1200),(560,400),(635,330),(740,345),(850,420),(880,450),(950,445),(1012,480),(1016,520),(1032,620),(1018,830),(960,960),(850,1100)])
val = [(1425,1190),(1430,1100),(1436,1030),(1443,1000),(1437,960),(1444,900),(1446,860),(1450,840),(1446,800),(1455,755),(1447,730),(1440,705),(1443,690),(1434,660),(1444,625),(1443,590),(1447,560),(1445,522),(1456,515),(1459,470),(1455,410),(1456,380),(1447,350),(1452,335),(1475,300),(1483,275),(1484,258),(1494,237),(1524,232),(1526,205),(1518,181)]
def sur_ligne(y):
    for (x1, y1), (x2, y2) in zip(val, val[1:]):
        if y2 <= y <= y1 and y1 != y2: return (x1 + (y - y1) * (x2 - x1) / (y2 - y1), y)
haut_v = [590, 547, 484, 421, 356, 294, 277, 235]
bas_v, s = [], 0
for l in (55, 50, 30, 50, 70, 50, 30, 30, 25, 45): s += l; bas_v.append(1190 - s * 600 / 465)
ecrit('voies/ultimo-valzer', 850, 582, 'Face nord-est du Crozzon di Brenta en hachures verticales, avec le tracé d’Ultimo Valzer et ses relais, la Cima Tosa en retrait',
      hachures(tosa, 6.6, 1.5, 21, (30, 130), .5) + hachures(crozzon, 5.6, 2.4, 22, (30, 130)) + ligne(C(val), 3.2) + relais(C([sur_ligne(y) for y in bas_v + haut_v] + [(1524,232)]), 4.4, 2.6))

# Last chance tourism, Pointe de la Noire : relevé sur le topo annoté
N = lambda p: t(p, 0, 40, .5)
noire = N([(20,1010),(130,770),(200,600),(270,420),(400,240),(470,170),(530,80),(610,65),(650,75),(700,55),(725,75),(733,125),(780,65),(880,90),(920,140),(985,120),(1060,190),(1115,178),(1180,210),(1240,300),(1330,350),(1400,400),(1465,480),(1530,650),(1350,700),(1180,748),(1050,790),(880,730),(760,850),(660,790),(580,800),(480,900),(300,1010)])
loin = N([(0,560),(120,485),(222,520),(180,615),(90,790),(0,900)])
loin2 = N([(1478,484),(1560,430),(1640,500),(1700,520),(1735,400),(1800,425),(1800,690),(1700,690),(1545,648)])
lct = N([(1076,1068),(1096,894),(1150,767),(1128,625),(1110,484),(1095,437),(1073,351),(1057,311),(1074,263),(1073,209)])
ecrit('voies/last-chance', 900, 530, 'Pointe de la Noire en hachures verticales au-dessus de la pente de neige laissée blanche, avec le tracé de Last chance tourism et ses relais',
      hachures(loin, 6.6, 1.5, 31, (30, 130), .5) + hachures(loin2, 6.6, 1.5, 32, (30, 130), .5) + hachures(noire, 5.6, 2.4, 33, (30, 130)) + ligne(lct, 3.2) + relais(lct[1:], 4.8, 2.8))

# X-Sierra : silhouettes de la traversée High Sierra, une ligne numérotée par voie gravie.
# Les noms sont en HTML sous le dessin (x-sierra-californie-2016.astro). Pour ajouter une voie :
# une entrée (numéro, x au pied, x au sommet) dans la paroi, puis son nom dans la page.
import re
VOIES_XS = [[(2, .25, .31), (1, .57, .62)], [(3, .50, .47)], []]  # Hulk, Conness, Tuolumne
def x_sierra(version, sol, ep, r, corps, ht):
    s = (R / f'traversees/high-sierra-{version}.svg').read_text()
    larg = float(re.search(r'viewBox="0 \S+ (\S+)', s).group(1)); haut = float(re.search(r'viewBox="0 (\S+)', s).group(1))
    chemins = re.findall(r'<path d="([^"]+)" fill="none" stroke="#f3f1ec" stroke-width="([\d.]+)"', s)
    assert len(chemins) == 3
    out, bornes, h = '', [], random.Random(5)
    for (d, w), voies in zip(chemins, VOIES_XS):
        tops = {}
        for x, y in re.findall(r'M([\d.]+) ([\d.]+)', d): tops[float(x)] = min(float(y), tops.get(float(x), 9999))
        a, b = min(tops), max(tops); bornes.append((a, b))
        out += f'<path d="{d}" fill="none" stroke="{PAPIER}" stroke-width="{w}"/>'
        for n, bas, som in voies:
            xb, xs = a + bas * (b - a), a + som * (b - a)
            yh = min(y for x, y in tops.items() if abs(x - xs) < (b - a) * .03) + 2
            k = 7
            pts = [(round(xb + (xs - xb) * i / k + (0 if i in (0, k) else h.uniform(-.022, .022) * (b - a)), 1), round(sol - 2 - (sol - 2 - yh) * i / k, 1)) for i in range(k + 1)]
            q = 'M' + 'L'.join(f'{x} {y}' for x, y in pts)
            out += f'<path d="{q}" fill="none" stroke="{ENCRE}" stroke-width="{ep*3:.1f}"/><path d="{q}" fill="none" stroke="#f58f3c" stroke-width="{ep}" stroke-linejoin="round"/>'
            out += f'<g fill="{ENCRE}" stroke="#f58f3c" stroke-width="{ep}">' + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x, y in pts[1:-1]) + '</g>'
            out += f'<circle cx="{xs:.1f}" cy="{yh - corps:.1f}" r="{corps*.86:.1f}" fill="#f58f3c"/><text x="{xs:.1f}" y="{yh - corps + corps*.36:.1f}" text-anchor="middle" fill="{ENCRE}" font-size="{corps}" font-weight="700" font-family="Manrope, sans-serif">{n}</text>'
    for (_, b), (a, _) in zip(bornes, bornes[1:]):
        out += f'<path d="M{b + 8*ep/2.56:.1f} {sol}H{a - 8*ep/2.56:.1f}" stroke="#f58f3c" stroke-width="{ep}" stroke-linecap="round" stroke-dasharray="{ep*.85:.2f} {ep*2.6:.2f}"/>'
        if version == 'ordi': out += f'<text x="{(a+b)/2:.1f}" y="{sol-9}" text-anchor="middle" fill="#f58f3c" font-size="15" font-family="Newsreader, serif" font-style="italic">à pied</text>'
    v0 = haut - ht
    (R / f'traversees/x-sierra-{version}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {v0:g} {larg:g} {sol + 4 - v0:g}" role="img" aria-label="Incredible Hulk avec deux voies, mont Conness avec une voie, puis Tuolumne Meadows, reliés à pied">{out}</svg>')
x_sierra('ordi', 340, 2.56, 4.2, 20, 26)
x_sierra('mobile', 150, 1.5, 2.3, 11, 12)

# Caucase 2019 : Totakhvimi (arête est), tour du Bashiltau (non gravi, hachures légères), Mestiatau (face est).
# Bashiltau relevé sur la photo prise du Mestiatau, les deux autres stylisés d'après les photos du voyage.
def caucase():
    tota = [(0,1),(.10,.80),(.19,.66),(.27,.58),(.33,.40),(.40,.27),(.45,.12),(.50,.03),(.54,0),(.58,.09),(.64,.14),(.70,.30),(.76,.34),(.83,.52),(.90,.66),(1,1)]
    bash = [(0,1),(.05,.80),(.13,.70),(.20,.60),(.25,.47),(.31,.41),(.35,.30),(.40,.20),(.44,.06),(.47,0),(.51,.05),(.54,.16),(.60,.24),(.65,.38),(.71,.44),(.77,.57),(.84,.60),(.91,.74),(1,1)]
    mest = [(0,1),(.07,.82),(.15,.62),(.22,.50),(.30,.38),(.38,.22),(.46,.10),(.54,.03),(.62,0),(.70,.05),(.76,.16),(.82,.36),(.88,.55),(.94,.78),(1,1)]
    sil = [(tota, 0, 205, 96, 1), (bash, 335, 565, 118, .5), (mest, 715, 900, 100, 1)]
    vt = [(.60,1),(.63,.80),(.55,.62),(.57,.44),(.51,.27),(.535,.08)]
    vm = [(.42,1),(.45,.80),(.40,.62),(.50,.44),(.53,.26),(.60,.08)]
    def rendu(k, sol, pas, eh, lt, rr, lab):
        out = ''
        for i, (p, a, b, h, op) in enumerate(sil):
            pts = [((a + x * (b - a)) * k, sol - (1 - y) * h * (k if lab else k * 1.35)) for x, y in p]
            r = random.Random(40 + i); d = ''; x = a * k + pas / 2
            while x < b * k:
                for u, v in coupes(pts, x):
                    y = u
                    while y < v:
                        f = min(v, y + r.uniform(18, 75) * (1 if lab else .6))
                        if v - f < 6: f = v
                        if f - y > 1.5: d += f'M{x:.1f} {y:.0f}V{f:.0f}'
                        y = f + r.uniform(2, 5)
                x += pas + r.uniform(-.4, .4)
            out += f'<path d="{d}" fill="none" stroke="{ENCRE}" stroke-width="{eh}" opacity="{op}"/>'
        def pied(x1, x2): return f'<path d="M{x1*k:.1f} {sol}H{x2*k:.1f}" stroke="{ROUILLE}" stroke-width="{lt}" stroke-linecap="round" stroke-dasharray="{lt*.85:.2f} {lt*2.63:.2f}"/>'
        for (p, a, b, h, op), v in ((sil[0], vt), (sil[2], vm)):
            hh = h * (k if lab else k * 1.35)
            q = [(round((a + x * (b - a)) * k, 1), round(sol - 2 - (1 - y) * (hh - 2), 1)) for x, y in v]
            m = 'M' + 'L'.join(f'{x} {y}' for x, y in q)
            out += f'<path d="{m}" fill="none" stroke="{PAPIER}" stroke-width="{lt*3}"/><path d="{m}" fill="none" stroke="{ROUILLE}" stroke-width="{lt}" stroke-linejoin="round"/>'
            out += f'<g fill="{PAPIER}" stroke="{ROUILLE}" stroke-width="{lt}">' + ''.join(f'<circle cx="{x}" cy="{y}" r="{rr}"/>' for x, y in q[1:-1]) + '</g>'
        # le tour : la ligne passe au pied du Bashiltau, devant et derrière
        cx, rx, ry = 450 * k, 132 * k, 13 * k * (1 if lab else 1.3)
        t = f'M{(450-132)*k:.1f} {sol}A{rx:.1f} {ry:.1f} 0 0 0 {(450+132)*k:.1f} {sol}'
        out += pied(212, 312) + pied(588, 708)
        out += f'<path d="{t}" fill="none" stroke="{ROUILLE}" stroke-width="{lt}" stroke-linecap="round" stroke-dasharray="{lt*.85:.2f} {lt*2.63:.2f}"/>'
        if lab:
            it = f'fill="{ROUILLE}" font-size="15" font-weight="400" font-family="Newsreader, serif" font-style="italic"'
            out += f'<text x="262" y="125" text-anchor="middle" {it}>à pied</text><text x="648" y="125" text-anchor="middle" {it}>à pied</text>'
            for x, anc, nom, sous in ((110, 'middle', 'Totakhvimi', 'Le pèlerinage du Papillon'), (450, 'middle', 'Bashiltau', 'Le tour, par les glaciers'), (820, 'middle', 'Mestiatau', 'Face est')):
                dy = 8 if nom == 'Bashiltau' else 0
                out += f'<text x="{x}" y="{158+dy}" text-anchor="{anc}" fill="{ENCRE}" font-size="15" font-weight="600" font-family="Manrope, sans-serif">{nom}</text><text x="{x}" y="{177+dy}" text-anchor="{anc}" fill="#6b675f" font-size="14" font-weight="400" font-family="Newsreader, serif" font-style="italic">{sous}</text>'
        return out
    lab = 'Caucase : arête est du Totakhvimi, tour du Bashiltau à pied par les glaciers, puis face est du Mestiatau'
    (R / 'traversees/caucase-carte-ordi.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 190" role="img" aria-label="{lab}">{rendu(1, 134, 3.8, 1.3, 1.9, 3.1, True)}</svg>')
    (R / 'traversees/caucase-carte-mobile.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 38 350 76" role="img" aria-label="{lab}">{rendu(350/900, 104, 2.6, .93, 1.36, 2.23, False)}</svg>')
caucase()

# Prochaine traversée « Sur les traces de Bruno Detassis » : même facture que traversees/prochaine (fond nuit, lignes schématiques)
def detassis():
    P, N, O = '#f3f1ec', '#0b0b0a', '#f58f3c'
    croz = [(0,1),(.05,.55),(.12,.30),(.24,.10),(.38,0),(.52,.05),(.64,.16),(.78,.22),(.90,.40),(1,.55),(1,1)]
    alta = [(0,1),(.05,.60),(.13,.50),(.20,.23),(.32,.06),(.48,0),(.64,.05),(.74,.25),(.84,.50),(.95,.63),(1,1)]
    alti = [(0,1),(.04,.38),(.12,.16),(.26,.08),(.42,0),(.58,.04),(.74,.14),(.88,.34),(.95,.66),(1,1)]
    parois = [(croz, 0, 262, 282, [(.46,1),(.44,.84),(.49,.67),(.42,.50),(.46,.33),(.41,.18),(.42,.06)]),
              (alta, 352, 520, 236, [(.50,1),(.55,.82),(.47,.62),(.52,.42),(.45,.24),(.49,.07)]),
              (alti, 610, 860, 268, [(.40,1),(.43,.82),(.37,.64),(.45,.47),(.41,.30),(.46,.15),(.44,.06)])]
    noms = [('Crozzon di Brenta', 'Via delle Guide, 800 m'), ('Brenta Alta', 'Via Detassis, 650 m'), ('Croz dell’Altissimo', 'Face sud-sud-ouest, 800 m')]
    for v, k, ky, sol, pas, eh, lt, rr, vb in (('ordi', 1, 1, 340, 4.1, 1.49, 2.53, 4.14, '0 51 860 361'), ('mobile', 350/860, .41, 170, 2.85, 1.04, 1.76, 2.88, '0 50 350 128')):
        out = ''
        for i, (p, a, b, h, voie) in enumerate(parois):
            pts = [((a + x*(b-a))*k, sol - (1-y)*h*ky) for x, y in p]; r = random.Random(70 + i); d = ''; x = a*k + pas/2
            while x < b*k:
                for u, w in coupes(pts, x):
                    y = u
                    while y < w:
                        f = min(w, y + r.uniform(25, 85) * (1 if k == 1 else .6))
                        if w - f < 6: f = w
                        if f - y > 1.5: d += f'M{x:.1f} {y:.0f}V{f:.0f}'
                        y = f + r.uniform(2, 6)
                x += pas + r.uniform(-.4, .4)
            out += f'<path d="{d}" fill="none" stroke="{P}" stroke-width="{eh}"/>'
            q = [(round((a + x*(b-a))*k, 1), round(sol - 2 - (1-y)*(h*ky - 2), 1)) for x, y in voie]
            m = 'M' + 'L'.join(f'{x} {y}' for x, y in q)
            out += f'<path d="{m}" fill="none" stroke="{N}" stroke-width="{lt*3:.1f}"/><path d="{m}" fill="none" stroke="{O}" stroke-width="{lt}" stroke-linejoin="round"/>'
            out += f'<g fill="{N}" stroke="{O}" stroke-width="{lt}">' + ''.join(f'<circle cx="{x}" cy="{y}" r="{rr}"/>' for x, y in q[1:-1]) + '</g>'
            if k == 1:
                c = (a + b) / 2
                out += f'<text x="{c}" y="364" text-anchor="middle" fill="{P}" font-size="15" font-weight="600" font-family="Manrope, sans-serif">{noms[i][0]}</text><text x="{c}" y="383" text-anchor="middle" fill="#a5a19a" font-size="14" font-family="Newsreader, serif" font-style="italic">{noms[i][1]}</text>'
        for x1, x2 in ((270, 344), (528, 602)):
            out += f'<path d="M{x1*k:.1f} {sol}H{x2*k:.1f}" stroke="{O}" stroke-width="{lt*.86:.2f}" stroke-linecap="round" stroke-dasharray="{lt*.72:.2f} {lt*2.27:.2f}"/>'
            if k == 1: out += f'<text x="{(x1+x2)/2}" y="{sol-9}" text-anchor="middle" fill="{O}" font-size="15" font-family="Newsreader, serif" font-style="italic">à pied</text>'
        (R / f'traversees/detassis-{v}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="Crozzon di Brenta, Brenta Alta et Croz dell’Altissimo en hachures verticales, reliés à pied, avec un tracé schématique sur chaque paroi">{out}</svg>')
detassis()
