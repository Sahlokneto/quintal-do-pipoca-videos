# Aula 26 — APIs (o Cubinho pede pizza na API do clima e recebe 404: "o garçom me ignorou?")
# Uso (dentro de ranaitech/): python3 patches/patch26.py  -> aulas/aula-26/aula26.html + script.json
# (parte da aula 25; usa os ícones 'chat', 'pizza', 'alert', 'no', 'ok')
import os, re, json
SRC = 'aulas/aula-25/aula25.html'; D = 'aulas/aula-26'; OUT = D + '/aula26.html'
S = open(SRC).read()
def cut(s, a, b, new):
    i = s.index(a); j = s.index(b, i); return s[:i] + new + s[j:]
def rep(s, a, b):
    assert a in s, a[:60]; return s.replace(a, b)

SCRIPT = r'''  var SCRIPT = [
    { id: 'P1', who: 'P', gap: 2.4, text: 'Olá, turma! Bem-vindos à aula vinte e seis: APIs. Uma API é como um garçom: você faz o pedido e ele traz a resposta.' },
    { id: 'C1', who: 'C', gap: 0.35, text: 'Garçom? Então já vou pedindo uma pizza!' },
    { id: 'P2', who: 'P', gap: 0.3, text: 'Calma! No código, usamos requests ponto get com o endereço da API. Ela devolve dados, como a temperatura da cidade.' },
    { id: 'C2', who: 'C', gap: 0.3, text: 'Deixa comigo! Pedi pizza na API do clima... Ué, veio quatro zero quatro! O garçom me ignorou?' },
    { id: 'P3', who: 'P', gap: 0.35, text: 'Quatro zero quatro quer dizer: não encontrado. Cada API tem o seu cardápio, e a do clima não tem pizza!' },
    { id: 'C3', who: 'C', gap: 0.3, text: 'Ah, então eu pedi pizza na previsão do tempo. Faz sentido...' },
    { id: 'P4', who: 'P', gap: 0.3, text: 'Isso! Pedindo certo, vem o código duzentos: deu certo. E ponto json transforma a resposta num dicionário.' },
    { id: 'C4', who: 'C', gap: 0.3, text: 'Então é: pedido certo, resposta duzentos e os dados no dicionário!' },
    { id: 'P5', who: 'P', gap: 0.35, text: 'Muito bem! Na próxima aula: formatar textos. Tchau, turma!' },
    { id: 'C5', who: 'C', gap: 0.3, text: 'Tchau! Vou pedir um lanche pra API da cozinha!' },
    { id: 'P6', who: 'P', gap: 0.35, text: 'Curtiu? Deixa o like, compartilha com quem quer programar e segue o canal!' }
  ];
'''
S = cut(S, "  var SCRIPT = [", "  var NAMES", SCRIPT)

S = cut(S, "    EV = {", "    var P = [{ t: -9", r'''    EV = {
      w0: BYID.P1.t0 + 2.6, w1: ev('P3', 0.3),
      L0: ev('P2', 0.3), L1: ev('P2', 0.55), L2: ev('C2', 0.12), L3: ev('C2', 0.72), O1: ev('C2', 0.45),
      B0: ev('P3', 0.36), B1: ev('P3', 0.62), B2: ev('P3', 0.8), B4: ev('P4', 0.55), O2: 999, B3: ev('C4', 0.15), O3: 999, B5: ev('P4', 0.8),
      pH: ev('P2', 0.45), pS: ev('C2', 0.55), nada: ev('C2', 0.8), lemb: ev('P3', 0.42), pC: ev('P3', 0.42), pD: ev('P3', 0.78), pE: ev('P4', 0.55),
      hop: ev('C4', 0.82), jump: ev('P5', 0.1), err: ev('C2', 0.55),
      noteI: ev('P1', 0.6), hashI: ev('C1', 0.2), okA: ev('C2', 0.7), noI: ev('C3', 0.2), noteI2: ev('P4', 0.2),
      okB: ev('P5', 0.0), noteI3: ev('C5', 0.3),
      heart: ev('P6', 0.22), share: ev('P6', 0.45), plus: ev('P6', 0.75), g0: 0, g1: 0
    };
''')

BOARD = r'''  function drawBoard(tt) {
    var e0 = eraseF(tt, EV.w0), e1 = eraseF(tt, EV.w1);
    function nS(t0, d, k) { return Math.round(lin(tt, t0, t0 + d) * k); }
    var phB = tt >= EV.w1 + 0.7;
    var A1 = 'import requests', A2 = "r = requests.get('clima/pizza')", A3 = 'print(r.status_code)',
        A4 = '> 404', A5 = '# 404? o garçom sumiu?';
    var B1 = '# 404 = não encontrado', B2 = "r = requests.get('clima/hoje')", B3 = '# cada API tem seu cardápio',
        B4 = 'print(r.json())', B5 = "> {'temp': 30}", B6 = '# 200 = deu certo!';
    var l0 = nS(EV.L0, 1.0, A1.length), l1 = nS(EV.L1, 1.0, A2.length), l2 = nS(EV.L2, 0.8, A3.length),
        o1 = nS(EV.O1, 0.6, A4.length), l3 = nS(EV.L3, 0.8, A5.length);
    var b0 = nS(EV.B0, 0.9, B1.length), b1 = nS(EV.B1, 0.9, B2.length), b2 = nS(EV.B2, 0.7, B3.length),
        b4 = nS(EV.B4, 0.7, B4.length), b5 = nS(EV.B5, 0.6, B5.length), b3 = nS(EV.B3, 0.8, B6.length);
    var hlA = tt > EV.L2 && tt < EV.w1, hlB = tt > EV.B1 && tt < BYID.C3.t0 + 0.6;
    var key = [Math.round(e0 * 30), Math.round(e1 * 30), phB, l0, l1, l2, o1, l3, b0, b1, b2, b4, b5, b3, hlA, hlB, fontsVer].join();
    if (key === boardKey) return;
    boardKey = key;
    bx.clearRect(0, 0, 1024, 540);
    bx.fillStyle = '#2b5a58'; bx.fillRect(0, 0, 1024, 540);
    bx.textBaseline = 'middle'; bx.textAlign = 'center';
    if (tt < EV.w0 + 0.7) {
      bx.fillStyle = '#ffe69a'; bx.font = '700 150px ' + FM; bx.fillText('API', 512, 190);
      bx.fillStyle = '#ffffff'; bx.font = '700 56px ' + FD; bx.fillText('= o garçom dos dados', 512, 385);
      bx.fillStyle = '#2b5a58'; bx.fillRect(0, 0, 1024 * e0, 540);
    } else if (!phB) {
      bx.textAlign = 'left'; bx.font = '500 44px ' + FM;
      if (hlA) { bx.fillStyle = 'rgba(255,154,154,0.18)'; bx.fillRect(35, 222, 560, 72); }
      bx.fillStyle = '#c9c9c9'; bx.fillText(A1.slice(0, l0), 50, 70);
      bx.fillText(A2.slice(0, l1), 50, 142);
      bx.fillStyle = '#7fd4ff'; bx.fillText(A3.slice(0, l2), 50, 258);
      bx.fillStyle = '#ffd6a0'; bx.fillText(A4.slice(0, o1), 50, 350);
      bx.fillStyle = '#ff9a9a'; bx.fillText(A5.slice(0, l3), 50, 450);
      bx.fillStyle = '#2b5a58'; bx.fillRect(0, 0, 1024 * e1, 540);
    } else {
      bx.textAlign = 'left'; bx.font = '500 42px ' + FM;
      if (hlB) { bx.fillStyle = 'rgba(154,242,200,0.18)'; bx.fillRect(35, 115, 760, 68); }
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

S = cut(S, "  var pnH = mkPlane(", "\n\n\n  function iconTex", r'''  var pnH = mkPlane(panelTex('pedido', 'GET', '#4a90e2'), 0.9, 0.53), rPula = mkPlane(resTex('404', '#e0484f'), 0.9, 0.53);
  var rNada = mkPlane(resTex('CADÊ?', '#7a5cf0'), 0.9, 0.53);
  var rLemb = mkPlane(panelTex('status', '404', '#e0484f'), 0.9, 0.53);
  var pn3 = mkPlane(panelTex('status', '404', '#e0484f'), 0.9, 0.53), pn2 = mkPlane(panelTex('cardápio', 'clima', '#2fae7a'), 0.9, 0.53);
  var pnE = mkPlane(resTex('200', '#2fae7a'), 0.9, 0.53);''')

S = cut(S, "  var icNote = mkIcon(", "\n\n  var CONF", r'''  var icNote = mkIcon('chat', '', 0.5), icHash = mkIcon('pizza', '', 0.5), icOkA = mkIcon('alert', '', 0.5), icNo = mkIcon('no', '', 0.5),
      icNote2 = mkIcon('ok', '', 0.5), icOkB = mkIcon('ok', '', 0.5), icNote3 = mkIcon('pizza', '', 0.5),
      icHeart = mkIcon('heart', 'Curte', 0.7), icShare = mkIcon('share', 'Compartilha', 0.7), icPlus = mkIcon('plus', 'Segue', 0.7);''')

S = rep(S, 'ensina a fatiar listas a um aluno desastrado', 'ensina APIs a um aluno desastrado')
os.makedirs(D, exist_ok=True)
open(OUT, 'w').write(S)
L = re.findall(r"\{ id: '(\w+)', who: '(\w)', gap: [\d.]+, text: '(.*?)' \}", S)
json.dump({i: t.replace("\\'", "'") for i, w, t in L}, open(D + '/script.json', 'w'), ensure_ascii=False)
print(len(L), 'falas,', sum(len(t) for i, w, t in L), 'caracteres')
