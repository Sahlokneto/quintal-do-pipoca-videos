# Sorteia a "ficha" de cada música do dia (ritmo, tipo de música, tema, voz, andamento) e monta o prompt da ElevenLabs.
# Regra do dono (12/12/2026): NADA de formato fixo. Cada vídeo com música diferente, sorteada, sem repetir o que saiu há pouco.
# uso (na raiz do repositório):  python3 engine/tools/sorteio_musica.py 3          -> sorteia 3 fichas diferentes entre si
#                                python3 engine/tools/sorteio_musica.py 3 --gravar -> idem e anota em videos/musicas_usadas.tsv
# Depois de sortear, ESCREVA a letra seguindo o "molde" da ficha (letra original, em português, sem copiar música existente).
import random, sys, os, datetime, json

RITMOS = [
 ("forró pé-de-serra", "Brazilian forró pé-de-serra with accordion, zabumba and triangle", (110, 130)),
 ("baião", "Brazilian baião with accordion, zabumba and triangle, playful", (100, 120)),
 ("xote", "Brazilian xote, gentle swing with accordion", (85, 100)),
 ("samba infantil", "Brazilian children's samba with cavaquinho, pandeiro and surdo", (95, 110)),
 ("marchinha de carnaval", "Brazilian carnival marchinha with brass band, snare and claps", (115, 130)),
 ("frevo", "fast Brazilian frevo with bright brass and snare", (135, 150)),
 ("axé", "Bahian axé music with timbales, electric guitar and party energy", (110, 125)),
 ("carimbó", "Brazilian carimbó from Pará with hand drums, banjo and maracas", (105, 120)),
 ("maracatu", "Brazilian maracatu with big alfaia drums and agogô, festive", (90, 105)),
 ("ciranda", "Brazilian ciranda, circle-dance feel, soft percussion and guitar", (85, 100)),
 ("toada de boi", "Brazilian boi-bumbá toada with drums and celebratory choir", (100, 115)),
 ("sertanejo infantil", "light Brazilian sertanejo with acoustic guitar and accordion, sweet", (90, 110)),
 ("bossa nova", "soft bossa nova with nylon guitar and brushes, gentle and smiley", (80, 95)),
 ("MPB acústica", "acoustic Brazilian MPB, ukulele and light percussion, warm", (90, 105)),
 ("pop infantil", "bright kids pop with synths, claps and a catchy hook", (110, 125)),
 ("rock infantil", "fun kids rock with electric guitars and drums, energetic but friendly", (120, 140)),
 ("reggae infantil", "laid-back reggae with offbeat guitar skank and bass", (75, 90)),
 ("ska", "upbeat ska with horns and offbeat guitar", (130, 150)),
 ("country / bluegrass", "happy bluegrass with banjo, fiddle and stomps", (110, 130)),
 ("eletrônica infantil", "playful electronic dance music for kids, bouncy synths", (118, 126)),
 ("valsa", "sweet waltz in 3/4 with music box and strings", (90, 110)),
 ("canção de ninar", "lullaby with soft music box, celesta and warm pads", (60, 75)),
 ("banda de marcha", "marching band with tubas, drums and glockenspiel", (110, 120)),
 ("hip-hop infantil", "kid-friendly hip-hop beat with fun rhymes, clean and playful", (88, 98)),
 ("swing / big band", "cheerful swing big band with walking bass", (130, 150)),
]
TIPOS = [
 ("história cantada", "a letra conta uma pequena aventura da turma com começo, meio e fim; refrão curto que volta 2-3 vezes",
  "[Intro] 1 linha / [Verse 1] 4 linhas (a situação) / [Chorus] 2-4 linhas / [Verse 2] 4 linhas (a confusão do Pipoca) / [Chorus] / [Bridge] 2 linhas (a solução) / [Chorus] final"),
 ("canção de gestos", "a música ensina movimentos para a criança imitar (sem 'Pipoca mandou'); cada estrofe um gesto novo",
  "[Intro] / [Verse 1] gesto 1 / [Chorus] / [Verse 2] gesto 2 / [Chorus] / [Verse 3] gesto 3 + gesto engraçado do Pipoca / [Chorus] final"),
 ("canção acumulativa", "cada estrofe soma um item novo e repete a lista toda (letra original)",
  "[Verse 1] item 1 / [Verse 2] item 2 + item 1 / [Verse 3] item 3 + 2 + 1 / [Verse 4] item 4 + 3 + 2 + 1 / [Outro] a bagunça final"),
 ("eco (pergunta e resposta)", "o cantor canta uma linha e as crianças repetem ou respondem",
  "[Intro] / [Verse] linha + (eco das crianças) x4 / [Chorus] / [Verse] linha + (eco) x4 / [Chorus]"),
 ("contagem", "conta de 1 a 5 (ou de 5 a 1) com algo que some/aparece a cada estrofe",
  "[Intro] / [Verse 1] cinco... / [Verse 2] quatro... / ... / [Outro] surpresa do Pipoca"),
 ("música de rotina", "ensina um hábito (escovar dente, guardar brinquedo, lavar a mão, tomar banho, comer fruta) de forma divertida",
  "[Intro] / [Verse 1] o problema / [Chorus] o passo a passo / [Verse 2] o Pipoca tenta / [Chorus] / [Outro]"),
 ("dança de festa", "uma dança inventada com nome próprio e passos simples; o Pipoca inventa um passo maluco",
  "[Intro] / [Chorus] nome da dança / [Verse 1] passo 1 e 2 / [Chorus] / [Verse 2] passo 3 + passo do Pipoca / [Chorus] x2"),
 ("aprendizado", "cores, formas, sons dos bichos, frutas, dias da semana, opostos (grande/pequeno), letras",
  "[Intro] / [Verse 1] 2 itens / [Chorus] / [Verse 2] 2 itens / [Chorus] / [Bridge] pergunta ao público / [Chorus]"),
 ("canção de roda", "a turma de mãos dadas em roda; uma criança no meio a cada estrofe",
  "[Verse 1] roda + quem vai pro meio / [Chorus] / [Verse 2] outra criança / [Chorus] / [Verse 3] o Pipoca no meio / [Chorus] final"),
 ("calma / ninar", "fim de dia no quintal, estrelas, o Pipoca bocejando; voz suave",
  "[Verse 1] / [Chorus] suave / [Verse 2] / [Chorus] / [Outro] o Pipoca dorme"),
]
VOZES = [
 "warm female lead vocal", "friendly male lead vocal", "duet of a female and a male singer",
 "a choir of children singing together", "a young-sounding playful lead voice with kids choir answering",
 "female lead with kids shouting fun responses", "male lead with a playful dog bark sound effect in the chorus",
]
TEMAS = [
 "dia de chuva e poças no quintal", "o Pipoca perdeu o osso", "piquenique e as formigas", "aniversário surpresa do Pipoca",
 "a horta da turma (cenoura, tomate, alface)", "banho de mangueira no calor", "acampamento e as estrelas", "a pipa que fugiu",
 "o arco-íris depois da chuva", "o circo no quintal", "a festa junina da turma", "o carnaval do quintal", "as cores do jardim",
 "os sons dos bichos da fazenda", "o trenzinho de caixas de papelão", "a bolha de sabão gigante", "o tesouro do pirata Pipoca",
 "os dinossauros de brinquedo", "a viagem ao espaço de papelão", "o dia das frutas", "escovar os dentes antes de dormir",
 "guardar os brinquedos", "lavar as mãos", "o dia ao contrário (opostos)", "a orquestra de panelas", "o boneco de neve de areia",
 "a corrida das tartarugas", "as letras do nome", "as formas (círculo, quadrado, triângulo)", "os dias da semana",
 "as estações do ano", "o Pipoca aprendendo a nadar", "o robô de sucata", "o mercadinho de brinquedo", "a banda de garrafas",
 "o passeio no parque", "o primeiro dia de aula", "o Pipoca e o gato vizinho", "a fada do dente", "a dança da chuva",
]
AND_EN = {60: "slow", 80: "relaxed", 100: "medium", 120: "upbeat", 135: "fast"}

LOG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'videos', 'musicas_usadas.tsv')

def usados():
    if not os.path.exists(LOG): return []
    return [l.rstrip('\n').split('\t') for l in open(LOG, encoding='utf-8') if l.strip() and not l.startswith('#')]

def andamento(b):
    k = max(x for x in AND_EN if x <= b); return AND_EN[k]

def sortear(n, rng):
    hist = usados()
    rec = hist[-9:]  # últimas ~3 dias
    r_rec = {h[1] for h in rec}; t_rec = {h[2] for h in rec[-6:]}; temas_todos = {h[3] for h in hist}
    fichas = []
    for i in range(n):
        rs = [r for r in RITMOS if r[0] not in r_rec and r[0] not in {f['ritmo'] for f in fichas}] or RITMOS
        ts = [t for t in TIPOS if t[0] not in t_rec and t[0] not in {f['tipo'] for f in fichas}] or TIPOS
        tm = [t for t in TEMAS if t not in temas_todos and t not in {f['tema'] for f in fichas}] or TEMAS
        r = rng.choice(rs); t = rng.choice(ts); tema = rng.choice(tm); voz = rng.choice(VOZES)
        bpm = rng.randrange(r[2][0], r[2][1] + 1)
        if t[0] == 'calma / ninar':
            r = rng.choice([x for x in RITMOS if x[0] in ('canção de ninar', 'valsa', 'bossa nova', 'xote')]); bpm = rng.randrange(r[2][0], min(r[2][1], 90) + 1)
        dur = rng.choice([40, 45, 50, 55, 60])
        prompt = (f"Original Brazilian children's song in Portuguese, {r[1]}, {bpm} BPM, {andamento(bpm)} feel. "
                  f"{voz[0].upper() + voz[1:]}, clear diction, every word easy to understand for small kids. "
                  f"Joyful, simple and catchy melody, kid-friendly, no explicit content. Vocals start within the first 2 seconds.")
        fichas.append({'ritmo': r[0], 'tipo': t[0], 'tema': tema, 'voz': voz, 'bpm': bpm, 'duracao_s': dur,
                       'ideia': t[1], 'molde_letra': t[2], 'prompt_elevenlabs': prompt})
    return fichas

if __name__ == '__main__':
    n = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 3
    rng = random.Random()
    fs = sortear(n, rng)
    print(json.dumps(fs, ensure_ascii=False, indent=1))
    if '--gravar' in sys.argv:
        novo = not os.path.exists(LOG)
        with open(LOG, 'a', encoding='utf-8') as f:
            if novo: f.write('# data\tritmo\ttipo\ttema\n')
            for x in fs: f.write(f"{datetime.date.today()}\t{x['ritmo']}\t{x['tipo']}\t{x['tema']}\n")
