# Aula 28 — Ordenar listas (sort) (o Cubinho faz nova = notas.sort() e recebe None: "minhas notas sumiram!")
# Uso (dentro de ranaitech/): python3 patches/patch28.py  -> aulas/aula-28/aula28.html + script.json
# (parte da aula 27; usa os ícones 'chat', 'note', 'alert', 'no', 'ok')
import os, re, json
SRC = 'aulas/aula-27/aula27.html'; D = 'aulas/aula-28'; OUT = D + '/aula28.html'
S = open(SRC).read()
def cut(s, a, b, new):
    i = s.index(a); j = s.index(b, i); return s[:i] + new + s[j:]
def rep(s, a, b):
    assert a in s, a[:60]; return s.replace(a, b)

SCRIPT = r'''  var SCRIPT = [
    { id: 'P1', who: 'P', gap: 2.4, text: 'Olá, turma! Bem-vindos à aula vinte e oito: ordenar listas. Com o sort, o Python coloca tudo em ordem pra você.' },
    { id: 'C1', who: 'C', gap: 0.35, text: 'Em ordem? Igual fila do lanche, do menor pro maior!' },
    { id: 'P2', who: 'P', gap: 0.3, text: 'Isso! Escreve o nome da lista, ponto sort, abre e fecha parênteses. As notas ficam do menor pro maior.' },
    { id: 'C2', who: 'C', gap: 0.3, text: 'Deixa comigo! Guardei as notas ordenadas numa variável nova... Ué, saiu None! Minhas notas sumiram!' },
    { id: 'P3', who: 'P', gap: 0.35, text: 'Calma! O sort arruma a própria lista e não devolve nada. Pra ganhar uma lista nova, use sorted.' },
    { id: 'C3', who: 'C', gap: 0.3, text: 'Então o sort arruma o meu quarto, mas não me dá um quarto novo!' },
    { id: 'P4', who: 'P', gap: 0.3, text: 'Exato! E com reverse igual a True, a ordem vira do maior pro menor. Ótimo pra montar um ranking.' },
    { id: 'C4', who: 'C', gap: 0.3, text: 'Então: sort arruma a lista, sorted cria outra, e reverse inverte tudo!' },
    { id: 'P5', who: 'P', gap: 0.35, text: 'Muito bem! Na próxima aula: procurar na lista com in. Tchau, turma!' },
    { id: 'C5', who: 'C', gap: 0.3, text: 'Tchau! Vou ordenar minha coleção de figurinhas!' },
    { id: 'P6', who: 'P', gap: 0.35, text: 'Curtiu? Deixa o like, compartilha com quem está começando e segue o canal!' }
  ];
'''
S = cut(S, "  var SCRIPT = [", "  var NAMES", SCRIPT)

S = cut(S, "    EV = {", "    var P = [{ t: -9", r'''    EV = {
      w0: BYID.P1.t0 + 2.6, w1: ev('P3', 0.3),
      L0: ev('P2', 0.3), L1: ev('P2', 0.55), L2: ev('C2', 0.12), L3: ev('C2', 0.84), O1: ev('C2', 0.62),
      B0: ev('P3', 0.36), B1: ev('P3', 0.6), B2: ev('P3', 0.8), B4: ev('P4', 0.4), O2: 999, B3: ev('C4', 0.15), O3: 999, B5: ev('P4', 0.75),
      pH: ev('P2', 0.45), pS: ev('C2', 0.66), nada: ev('C2', 0.84), lemb: ev('P3', 0.42), pC: ev('P3', 0.42), pD: ev('P3', 0.78), pE: ev('P4', 0.75),
      hop: ev('C4', 0.82), jump: ev('P5', 0.1), err: ev('C2', 0.66),
      noteI: ev('P1', 0.6), hashI: ev('C2', 0.2), okA: ev('C2', 0.8), noI: ev('C3', 0.2), noteI2: ev('P4', 0.2),
      okB: ev('P5', 0.0), noteI3: ev('C5', 0.3),
      heart: ev('P6', 0.22), share: ev('P6', 0.45), plus: ev('P6', 0.75), g0: 0, g1: 0
    };
''')

BOARD = r'''  function drawBoard(tt) {
    var e0 = eraseF(tt, EV.w0), e1 = eraseF(tt, EV.w1);
    function nS(t0, d, k) { return Math.round(lin(tt, t0, t0 + d) * k); }
    var phB = tt >= EV.w1 + 0.7;
    var A1 = 'notas = [7, 10, 5]', A2 = '# do menor pro maior', A3 = 'nova = notas.sort()',
        A4 = '> None', A5 = '# cadê as notas?';
    var B1 = '# sort não devolve nada!', B2 = 'nova = sorted(notas)', B3 = '> [5, 7, 10]',
        B4 = 'notas.sort(reverse=True)', B5 = '> [10, 7, 5]', B6 = '# sort, sorted e reverse';
    var l0 = nS(EV.L0, 1.0, A1.length), l1 = nS(EV.L1, 1.0, A2.length), l2 = nS(EV.L2, 0.8, A3.length),
        o1 = nS(EV.O1, 0.6, A4.length), l3 = nS(EV.L3, 0.8, A5.length);
    var b0 = nS(EV.B0, 0.9, B1.length), b1 = nS(EV.B1, 0.9, B2.length), b2 = nS(EV.B2, 0.7, B3.length),
        b4 = nS(EV.B4, 0.9, B4.length), b5 = nS(EV.B5, 0.6, B5.length), b3 = nS(EV.B3, 0.8, B6.length);
    var hlA = tt > EV.L2 && tt < EV.w1, hlB = tt > EV.B1 && tt < BYID.C3.t0 + 0.6;
    var key = [Math.round(e0 * 30), Math.round(e1 * 30), phB, l0, l1, l2, o1, l3, b0, b1, b2, b4, b5, b3, hlA, hlB, fontsVer].join();
    if (key === boardKey) return;
    boardKey = key;
    bx.clearRect(0, 0, 1024, 540);
    bx.fillStyle = '#2b5a58'; bx.fillRect(0, 0, 1024, 540);
    bx.textBaseline = 'middle'; bx.textAlign = 'center';
    if (tt < EV.w0 + 0.7) {
      bx.fillStyle = '#ffe69a'; bx.font = '700 140px ' + FM; bx.fillText('.sort()', 512, 190);
      bx.fillStyle = '#ffffff'; bx.font = '700 54px ' + FD; bx.fillText('= lista em ordem', 512, 385);
      bx.fillStyle = '#2b5a58'; bx.fillRect(0, 0, 1024 * e0, 540);
    } else if (!phB) {
      bx.textAlign = 'left'; bx.font = '500 44px ' + FM;
      if (hlA) { bx.fillStyle = 'rgba(255,154,154,0.18)'; bx.fillRect(35, 222, 620, 72); }
      bx.fillStyle = '#c9c9c9'; bx.fillText(A1.slice(0, l0), 50, 70);
      bx.fillText(A2.slice(0, l1), 50, 142);
      bx.fillStyle = '#7fd4ff'; bx.fillText(A3.slice(0, l2), 50, 258);
      bx.fillStyle = '#ffd6a0'; bx.fillText(A4.slice(0, o1), 50, 350);
      bx.fillStyle = '#ff9a9a'; bx.fillText(A5.slice(0, l3), 50, 450);
      bx.fillStyle = '#2b5a58'; bx.fillRect(0, 0, 1024 * e1, 540);
    } else {
      bx.textAlign = 'left'; bx.font = '500 42px ' + FM;
      if (hlB) { bx.fillStyle = 'rgba(154,242,200,0.18)'; bx.fillRect(35, 115, 640, 68); }
      bx.fillStyle = '#c9c9c9'; bx.fillText(B1.slice(0, b0), 50, 62);
      bx.fillStyle = '#9af2c8'; bx.fillText(B2.slice(0, b1), 50, 149);
      bx.fillStyle = '#ffd6a0'; bx.fillText(B3.slice(0, b2), 50, 236);
      bx.fillStyle = '#7fd4ff'; bx.fillText(B4.slice(0, b4), 50, 323);
      bx.fillStyle = '#ffd6a0'; bx.fillText(B5.slice(0, b5), 50, 403);
      bx.fillStyle = '#ffe69a'; bx.fillText(B6.slice(0, b3), 50, 487);
    }
    boardTex.needsUpdate = true;
  }

'''
S = cut(S, "  function drawBoard(tt) {", "  var woodM", BOARD)

S = cut(S, "  var pnH = mkPlane(", "\n\n\n  function iconTex", r'''  var pnH = mkPlane(panelTex('notas', '5,7,10', '#4a90e2'), 0.9, 0.53), rPula = mkPlane(resTex('None', '#e0484f'), 0.9, 0.53);
  var rNada = mkPlane(resTex('SUMIU?', '#7a5cf0'), 0.9, 0.53);
  var rLemb = mkPlane(panelTex('sort', 'arruma', '#e0484f'), 0.9, 0.53);
  var pn3 = mkPlane(panelTex('sort', 'arruma', '#4a90e2'), 0.9, 0.53), pn2 = mkPlane(panelTex('sorted', 'nova', '#2fae7a'), 0.9, 0.53);
  var pnE = mkPlane(panelTex('reverse', '10,7,5', '#e9893b'), 0.9, 0.53);''')

S = cut(S, "  var icNote = mkIcon(", "\n\n  var CONF", r'''  var icNote = mkIcon('chat', '', 0.5), icHash = mkIcon('note', '', 0.5), icOkA = mkIcon('alert', '', 0.5), icNo = mkIcon('no', '', 0.5),
      icNote2 = mkIcon('ok', '', 0.5), icOkB = mkIcon('ok', '', 0.5), icNote3 = mkIcon('chat', '', 0.5),
      icHeart = mkIcon('heart', 'Curte', 0.7), icShare = mkIcon('share', 'Compartilha', 0.7), icPlus = mkIcon('plus', 'Segue', 0.7);''')

S = rep(S, 'ensina f-strings a um aluno desastrado', 'ensina a ordenar listas a um aluno desastrado')
os.makedirs(D, exist_ok=True)
open(OUT, 'w').write(S)
L = re.findall(r"\{ id: '(\w+)', who: '(\w)', gap: [\d.]+, text: '(.*?)' \}", S)
json.dump({i: t.replace("\\'", "'") for i, w, t in L}, open(D + '/script.json', 'w'), ensure_ascii=False)
print(len(L), 'falas,', sum(len(t) for i, w, t in L), 'caracteres')
