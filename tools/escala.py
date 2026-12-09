# Escala dos canais (decisão do dono em 23/11/2026).
# RanaiTech: um dia sim, um dia não (dias "ranaitech" = 23/11/2026, 25/11, 27/11, ...).
# Segredos da Escritura: 3 vídeos TODO DIA (12h, 15h e 19h) — decisão do dono em 07/12/2026.
# RanaiTech PAUSADO pelo dono em 07/12/2026 (tarefa agendada desligada); ranaitech_hoje fica sempre false.
# Uso: python3 tools/escala.py  -> imprime um JSON com o plano de HOJE (fuso America/Sao_Paulo).
import json, datetime, zoneinfo, sys
hoje = datetime.datetime.now(zoneinfo.ZoneInfo('America/Sao_Paulo')).date()
if len(sys.argv) > 1: hoje = datetime.date.fromisoformat(sys.argv[1])
# Exceção (dono, 09/12/2026): saldo do ElevenLabs só renova ~16/12 -> 15/12 e 16/12 com 2 vídeos (12h e 19h).
DOIS = {'2026-12-15', '2026-12-16'}
ranai = False  # pausado em 07/12/2026 (antes: (hoje - 23/11/2026).days % 2 == 0)
print(json.dumps({
  'data': hoje.isoformat(),
  'ranaitech_hoje': ranai,
  'ranaitech_horario': '18:00' if ranai else None,
  'biblia_videos': 2 if hoje.isoformat() in DOIS else 3,
  'biblia_horarios': ['12:00', '19:00'] if hoje.isoformat() in DOIS else ['12:00', '15:00', '19:00'],
}, ensure_ascii=False))
