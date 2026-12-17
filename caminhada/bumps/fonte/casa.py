# Gera o bump "Caminhada Dentro de Casa" (HTML -> PDF)
import pathlib, re
src = (pathlib.Path(__file__).parent / "cardapio.py").read_text(encoding="utf-8")
css = re.search(r'css = """(.*?)"""', src, re.S).group(1)
PASSOS = [
 ("Marcha leve", "Marcha no lugar em ritmo de passeio, braços soltos."),
 ("Marcha forte", "Joelhos um pouco mais altos e braços dobrados balançando forte. Você deve conseguir falar, mas não cantar."),
 ("Passo lateral", "Dois passos para a direita, dois para a esquerda, balançando os braços."),
 ("Passo frente e trás", "Um passo à frente com o pé direito, volta; depois o esquerdo. Ritmo constante."),
 ("Degrau (opcional)", "Suba e desça o primeiro degrau da escada segurando o corrimão. Troque a perna que sobe primeiro a cada minuto."),
]
ROTINAS = [
 ("Rotina 15 minutos (dias corridos)", [("3 min","Marcha leve"),("3 min","Marcha forte"),("3 min","Passo lateral"),("3 min","Marcha forte"),("3 min","Marcha leve")]),
 ("Rotina 21 minutos (padrão)", [("3 min","Marcha leve"),("3 min","Marcha forte"),("3 min","Passo frente e trás"),("3 min","Marcha forte"),("3 min","Passo lateral"),("3 min","Marcha forte"),("3 min","Marcha leve")]),
 ("Rotina 30 minutos (dias com mais disposição)", [("3 min","Marcha leve"),("3 min","Marcha forte"),("3 min","Passo lateral"),("3 min","Marcha forte"),("3 min","Passo frente e trás"),("3 min","Marcha forte"),("3 min","Degrau ou marcha forte"),("3 min","Passo lateral"),("3 min","Marcha forte"),("3 min","Marcha leve")]),
]
h = [f"<html><head><meta charset='utf-8'><style>{css}</style></head><body>"]
h.append("<div class='capa'><div class='sol'></div><h1>Caminhada Dentro de Casa</h1><p>Choveu, esfriou ou não dá para sair? Faça a sua Caminhada Japonesa na sala, sem equipamento.</p><p style='font-size:11pt'>Bônus do plano Caminhada Japonesa 28 Dias</p></div>")
h.append("<h2>Como funciona</h2><p>É o mesmo princípio da Caminhada Japonesa: blocos de 3 minutos alternando ritmo forte e ritmo leve. Dentro de casa, a marcha no lugar e os passos substituem a rua. Você pode usar o timer do app normalmente: quando ele disser \"acelere\", faça o bloco forte; quando disser \"diminua\", faça o bloco leve.</p>")
h.append("<h2>Os 5 movimentos</h2><table><tr><th>Movimento</th><th>Como fazer</th></tr>" + "".join(f"<tr><td><b>{a}</b></td><td>{b}</td></tr>" for a,b in PASSOS) + "</table>")
h.append("<div class='box'><b>Os vídeos</b> da marcha no lugar, da perna para o lado e da ponta dos pés estão nas aulas deste bônus e também no app, em Exercícios de apoio.</div>")
for t, blocos in ROTINAS:
    h.append(f"<h2>{t}</h2><table><tr><th>Tempo</th><th>O que fazer</th></tr>" + "".join(f"<tr><td>{a}</td><td>{b}</td></tr>" for a,b in blocos) + "</table>")
h.append("<h2>Para ficar mais gostoso</h2><ul><li>Coloque uma playlist animada: músicas de 120 a 130 batidas por minuto combinam com a marcha forte.</li><li>Use tênis mesmo dentro de casa: protege joelhos e tornozelos.</li><li>Abra uma janela e deixe uma garrafinha de água por perto.</li><li>Afaste tapetes soltos e móveis com quina.</li></ul>")
h.append("<p class='aviso'>Pare se sentir tontura, dor no peito, falta de ar fora do normal ou dor nas articulações. Se você tem problema cardíaco, pressão alta não controlada, labirintite ou fez cirurgia recente, fale com seu médico antes de começar. Os resultados variam de pessoa para pessoa.</p></body></html>")
out = pathlib.Path(__file__).resolve().parent / "casa.html"
out.write_text("".join(h), encoding="utf-8"); print(out)
