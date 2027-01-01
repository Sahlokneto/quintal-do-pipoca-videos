# saldo.py — quantos vídeos cabem HOJE sem faltar saldo até a renovação do ElevenLabs (trava pedida em 21/12/2026).
# Uso: python3 biblia/tools/saldo.py <character_count> <character_limit> <next_character_count_reset_unix> [custo_por_video]
#   Os 3 primeiros números vêm de account_get_usage. custo_por_video: some o custo das 8 falas do 1º vídeo
#   (creative_generate_speech com estimate_only true). Sem ele, usa 616 (medido em 21/12, com 50% de desconto). Desde 01/01/2027 o desconto acabou: use ≈ 1.232 (1 crédito por caractere).
# Imprime JSON: "videos" = quantos fazer hoje (de 0 até o máximo da escala).
import sys, json, math, datetime, zoneinfo
MAX = 5
usado, limite, reset = map(int, sys.argv[1:4])
custo = float(sys.argv[4]) if len(sys.argv) > 4 else 616.0
tz = zoneinfo.ZoneInfo('America/Sao_Paulo')
agora = datetime.datetime.now(tz); fim = datetime.datetime.fromtimestamp(reset, tz)
dias = max(1, (fim.date() - agora.date()).days + 1)  # conta hoje e o dia da renovação (a produção é de manhã)
saldo = limite - usado
ritmo = math.floor(saldo / (dias * custo))
cabem_hoje = math.floor(saldo / custo)
n = min(MAX, max(ritmo, min(1, cabem_hoje)), cabem_hoje)
print(json.dumps({'videos': n, 'maximo': MAX, 'saldo': saldo, 'dias_ate_renovar': dias, 'custo_por_video': custo,
  'gasto_previsto': round(n * custo * dias), 'renova': fim.isoformat()}, ensure_ascii=False))
