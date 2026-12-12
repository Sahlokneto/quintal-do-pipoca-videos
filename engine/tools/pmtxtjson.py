import json,sys
# uso: mktxt.py nome "TEMA!" corTema P1 K1 P2 K2 RUNT OUTT  (listas json) + comandos json
nm=sys.argv[1];spec=json.loads(sys.argv[2])
P1,K1,P2,K2,RUNT,OUTT=spec['P1'],spec['K1'],spec['P2'],spec['K2'],spec['RUNT'],spec['OUTT'];C=spec['C']
out=[[0.15,P1[0]-0.2,["PIPOCA MANDOU",spec['tema']],["#ffd640",spec['tc']],[92,spec.get('ts',150)]]]
for i in range(4):
    out.append([K1[i]-0.2,(P1[i+1] if i<3 else RUNT)-0.2]+C[i])
out.append([RUNT,K2[0]-0.5,["TODO MUNDO","JUNTO!"],["#ffd640","#ffffff"],[110,130]])
for i in range(4):
    out.append([K2[i]-0.2,(P2[i+1]-0.15 if i<3 else OUTT-0.5)]+C[i])
json.dump(out,open(nm+'_txt.json','w'));print(json.dumps(out))
