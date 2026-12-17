# Gera o bump "Cardápio Leve 28 Dias" (HTML -> PDF via Playwright)
import json, pathlib
CAFE = ["Pão integral com ovo mexido + café com leite", "Iogurte natural com banana, aveia e canela", "Tapioca com queijo branco e tomate + café",
        "Cuscuz com ovo cozido + mamão", "Mingau de aveia com leite e maçã picada", "Pão integral com queijo branco + 1 fruta",
        "Omelete de 2 ovos com espinafre + café com leite"]
ALMOCO = ["Arroz, feijão, frango grelhado e salada de alface e tomate", "Arroz integral, lentilha, peixe assado e abobrinha refogada",
          "Arroz, feijão, carne moída com legumes e salada de repolho", "Macarrão integral ao sugo com frango desfiado e brócolis",
          "Arroz, feijão, omelete de legumes e salada de pepino", "Arroz, grão-de-bico, sobrecoxa assada sem pele e cenoura cozida",
          "Arroz, feijão, bife acebolado magro e salada de folhas"]
LANCHE = ["1 fruta + 1 punhado de castanhas", "Iogurte natural com 1 colher de mel", "Pão integral com pasta de amendoim fina",
          "Banana amassada com aveia e canela", "1 ovo cozido + 1 fruta", "Queijo branco + 4 morangos ou 1 pera", "Pipoca de panela sem manteiga (1 xícara)"]
JANTAR = ["Sopa de legumes com frango desfiado", "Omelete de forno com tomate e queijo + salada", "Wrap de pão folha integral com frango e alface",
          "Caldo de abóbora com carne moída magra", "Peixe grelhado com purê de batata-doce", "Salada completa: folhas, grão-de-bico, ovo e atum",
          "Arroz, feijão, ovo e legumes no vapor (prato pequeno)"]
DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]
COMPRAS = {
 1: "ovos (2 dúzias), pão integral, aveia, leite, iogurte natural, queijo branco, frango (peito e sobrecoxa), peixe, carne moída magra, arroz, feijão, lentilha, grão-de-bico, alface, tomate, repolho, abobrinha, brócolis, cenoura, abóbora, batata-doce, bananas, maçãs, mamão, castanhas, canela",
}
def semana(n):
    # cada semana desloca as listas para nunca repetir a mesma combinação
    linhas = []
    for d in range(7):
        linhas.append((DIAS[d], CAFE[(d+n) % 7], ALMOCO[(d+2*n) % 7], LANCHE[(d+3*n) % 7], JANTAR[(d+5*n) % 7]))
    return linhas
css = """
@page{size:A4;margin:16mm 14mm}
body{font-family:Nunito,Arial,sans-serif;color:#2b2230;font-size:11.5pt;line-height:1.45}
h1{color:#e8484a;font-size:28pt;margin:0 0 4px}
h2{color:#e8484a;font-size:17pt;margin:18px 0 6px;page-break-after:avoid}
.capa{box-sizing:border-box;height:255mm;page-break-after:always;display:flex;flex-direction:column;justify-content:center;text-align:center;background:#fff1ec;border-radius:18px;padding:20mm}
.capa p{font-size:14pt;color:#7a6f78}
.sol{width:70px;height:70px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff8a6a,#e8484a);margin:0 auto 18px}
table{width:100%;border-collapse:collapse;font-size:10pt;page-break-inside:avoid}
th{background:#e8484a;color:#fff;padding:6px;text-align:left}
td{border-bottom:1px solid #f3d6cf;padding:6px;vertical-align:top}
tr:nth-child(even) td{background:#fff8f3}
.box{background:#eefaf3;border-left:5px solid #1fa463;padding:10px 14px;border-radius:8px;margin:10px 0}
.aviso{font-size:9.5pt;color:#7a6f78;border-top:1px solid #ddd;margin-top:20px;padding-top:8px}
.quebra{page-break-before:always}
ul{margin:4px 0 8px 18px;padding:0}
"""
h = [f"<html><head><meta charset='utf-8'><style>{css}</style></head><body>"]
h.append("<div class='capa'><div class='sol'></div><h1>Cardápio Leve 28 Dias</h1><p>Refeições simples, com comida de mercado comum, para acompanhar a sua Caminhada Japonesa.</p><p style='font-size:11pt'>Bônus do plano Caminhada Japonesa 28 Dias</p></div>")
h.append("<h2>Como usar este cardápio</h2><ul>"
         "<li>Cada dia tem café da manhã, almoço, lanche e jantar. Siga a ordem ou troque dias entre si.</li>"
         "<li>Monte o prato assim: metade de verduras e legumes, um quarto de proteína (ovo, frango, peixe, carne magra, feijões) e um quarto de arroz, batata ou massa.</li>"
         "<li>Porções: use o tamanho do seu apetite. A ideia é comer comida de verdade, sem passar fome.</li>"
         "<li>Água: um copo ao acordar, um antes de cada caminhada e um depois. Leve uma garrafinha.</li>"
         "<li>Nos dias de caminhada, um lanche leve 1 hora antes (fruta ou iogurte) ajuda a ter disposição.</li></ul>"
         "<div class='box'><b>Trocas que valem:</b> frango ↔ peixe ↔ ovo ↔ carne magra; arroz ↔ batata-doce ↔ mandioca ↔ macarrão; feijão ↔ lentilha ↔ grão-de-bico; qualquer fruta ↔ qualquer fruta.</div>")
for n in range(4):
    h.append(f"<div class='quebra'></div><h2>Semana {n+1}</h2><table><tr><th>Dia</th><th>Café da manhã</th><th>Almoço</th><th>Lanche</th><th>Jantar</th></tr>")
    for l in semana(n):
        h.append("<tr>" + "".join(f"<td>{c}</td>" for c in l) + "</tr>")
    h.append("</table>")
    dica = ["Prepare na segunda o frango desfiado e o feijão da semana: economiza tempo nos outros dias.",
            "Congele porções de sopa e caldo em potes: viram jantar pronto nos dias corridos.",
            "Deixe frutas lavadas à vista na geladeira: fica mais fácil escolher o lanche.",
            "Na última semana, repita os dias que você mais gostou. O melhor cardápio é o que você consegue manter."][n]
    h.append(f"<div class='box'><b>Dica da semana:</b> {dica}</div>")
h.append("<div class='quebra'></div><h2>Lista de compras base (para a semana)</h2><p>" + COMPRAS[1] + ".</p>"
         "<h2>Temperos que dão sabor sem pesar</h2><ul><li>Alho, cebola, cheiro-verde, limão, páprica, cúrcuma, orégano e pimenta-do-reino.</li><li>Use menos sal pronto e caldos em cubo; prefira os temperos naturais acima.</li></ul>"
         "<p class='aviso'>Este cardápio traz sugestões gerais de alimentação equilibrada e não substitui a orientação de um nutricionista ou médico. Se você tem diabetes, pressão alta, alergias ou outra condição de saúde, ajuste com um profissional. Não há promessa de perda de peso: os resultados variam de pessoa para pessoa.</p>")
h.append("</body></html>")
out = pathlib.Path(__file__).resolve().parent / "cardapio.html"
out.write_text("".join(h), encoding="utf-8")
print(out)
