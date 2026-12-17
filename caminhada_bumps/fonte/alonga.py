# Gera o bump "Alongamento Antes de Dormir" (HTML -> PDF)
import pathlib, re
src = (pathlib.Path(__file__).parent / "cardapio.py").read_text(encoding="utf-8")
css = re.search(r'css = """(.*?)"""', src, re.S).group(1)
EX = [
 ("1. Respiração da barriga", "1 minuto", "Sentada na beira da cama, mãos na barriga. Puxe o ar pelo nariz contando até 4, sentindo a barriga encher. Solte pela boca contando até 6.", "Soltar o ar mais devagar do que puxa ajuda o corpo a desacelerar."),
 ("2. Pescoço de lado", "30 segundos de cada lado", "Sentada, ombros soltos. Incline a cabeça devagar levando a orelha em direção ao ombro direito. Respire e volte. Repita para a esquerda.", "Não force: é um alongamento leve, sem dor."),
 ("3. Torção sentada", "30 segundos de cada lado", "Sentada de pernas cruzadas, coloque a mão no joelho oposto e gire o tronco devagar para o lado. Volte ao centro e troque.", "Gire a partir da cintura, mantendo a coluna alta."),
 ("4. Joelhos no peito", "1 minuto", "Deitada de costas, abrace os dois joelhos junto ao peito e balance devagar de um lado para o outro.", "Massageia a lombar, que trabalhou na caminhada."),
 ("5. Pernas na parede", "2 minutos", "Deite de costas perto da parede e apoie as pernas retas nela. Braços abertos, olhos fechados.", "Ótimo depois de caminhar: as pernas descansam elevadas. Se incomodar a lombar, dobre um pouco os joelhos."),
 ("6. Posição da criança", "1 minuto", "Ajoelhada, sente nos calcanhares e leve os braços para a frente, apoiando a testa no colchão ou no tapete.", "Se o joelho incomodar, coloque um travesseiro entre o bumbum e os calcanhares."),
]
h = [f"<html><head><meta charset='utf-8'><style>{css}</style></head><body>"]
h.append("<div class='capa'><div class='sol'></div><h1>Alongamento Antes de Dormir</h1><p>7 minutos na cama ou no tapete para soltar o corpo depois da caminhada e preparar para o sono.</p><p style='font-size:11pt'>Bônus do plano Caminhada Japonesa 28 Dias</p></div>")
h.append("<h2>Como usar</h2><ul><li>Faça à noite, com luz baixa, de preferência depois do banho.</li><li>Siga a ordem dos 6 movimentos. Cada um tem um vídeo nas aulas deste bônus.</li><li>Respire devagar o tempo todo. Alongamento não deve doer: sinta puxar de leve e pare aí.</li></ul>")
h.append("<table><tr><th>Movimento</th><th>Tempo</th><th>Como fazer</th></tr>" + "".join(f"<tr><td><b>{a}</b></td><td>{b}</td><td>{c}<br><i>{d}</i></td></tr>" for a,b,c,d in EX) + "</table>")
h.append("<div class='box'><b>Total:</b> cerca de 7 minutos. Nos dias de caminhada, ele ajuda a soltar panturrilhas, quadril e lombar.</div>")
h.append("<p class='aviso'>Pare se sentir dor, formigamento ou tontura. Se você tem hérnia de disco, problema no joelho ou no quadril, ou fez cirurgia recente, confirme com seu médico ou fisioterapeuta quais movimentos são indicados para você.</p></body></html>")
out = pathlib.Path(__file__).resolve().parent / "alonga.html"
out.write_text("".join(h), encoding="utf-8"); print(out)
