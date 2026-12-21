# Escala dos canais (decisão do dono em 23/11/2026).
# RanaiTech: um dia sim, um dia não (dias "ranaitech" = 23/11/2026, 25/11, 27/11, ...).
# Segredos da Escritura: 5 vídeos TODO DIA (9h, 12h, 15h, 19h e 21h) — decisão do dono em 21/12/2026 (antes eram 3).
# YouTube só nos das 12h, 15h e 19h (limite de 3 por dia do vidIQ grátis). Trava do saldo: biblia/tools/saldo.py.
# Quintal do Pipoca PARADO pelo dono em 21/12/2026 (tarefa agendada desligada).
# RanaiTech PAUSADO pelo dono em 07/12/2026 (tarefa agendada desligada); ranaitech_hoje fica sempre false.
# Uso: python3 tools/escala.py  -> imprime um JSON com o plano de HOJE (fuso America/Sao_Paulo).
import json, datetime, zoneinfo, sys
hoje = datetime.datetime.now(zoneinfo.ZoneInfo('America/Sao_Paulo')).date()
if len(sys.argv) > 1: hoje = datetime.date.fromisoformat(sys.argv[1])
ranai = False  # pausado em 07/12/2026 (antes: (hoje - 23/11/2026).days % 2 == 0)
print(json.dumps({
  'data': hoje.isoformat(),
  'ranaitech_hoje': ranai,
  'ranaitech_horario': '18:00' if ranai else None,
  'biblia_videos': 5,
  'biblia_horarios': ['09:00', '12:00', '15:00', '19:00', '21:00'],
  'biblia_youtube': ['12:00', '15:00', '19:00'],
}, ensure_ascii=False))
