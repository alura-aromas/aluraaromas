"""Gera as páginas do site da Alura a partir de produtos.json.
Teste:   python3 gerar.py
Oficial: python3 gerar.py oficial   (libera o site para o Google)
Mudou preço ou texto de um aroma? Edite produtos.json e rode de novo."""
import json, sys, html, os
from urllib.parse import quote
os.chdir(os.path.dirname(os.path.abspath(__file__)))
OF = 'oficial' in sys.argv
BASE = 'https://alura-aromas.github.io/aluraaromas/'
D = json.load(open('produtos.json', encoding='utf8'))
F, A, Z = D['formatos'], D['aromas'], D['whatsapp']
R = lambda v: 'R$ ' + f'{v:.2f}'.replace('.', ',')
e = lambda s: html.escape(s, quote=True)
def wa(msg, txt, cls='btn'):
    return f'<a class="{cls}" data-wa="{e(msg)}" href="https://wa.me/{Z}?text={quote(msg)}" target="_blank" rel="noopener">{txt}</a>'
fmts = lambda a: ['atmos', 'spray', 'kit'] if a['linha'] == 'atmos' else ['classica']
curto = lambda a: 'bruma' if a['id'] == 'bruma-branca' else a['id']
pid = lambda a, f: {'spray': 'spray-', 'atmos': 'vela-', 'classica': 'vela-', 'kit': 'kit-'}[f] + curto(a)
img = lambda a, f: 'img/' + {'spray': 'spray-', 'kit': 'home-spray-'}.get(f, 'vela-') + a['id'] + '.webp'
NAV = [('catalogo', 'Catálogo'), ('descubra', 'Descubra o seu'), ('presentes', 'Presentes'), ('jenifer', 'Quem faz'), ('cuidados', 'Cuidados e refil'), ('duvidas', 'Dúvidas')]
VER = '3'
def pagina(arq, titulo, desc, corpo, ld=None, og='img/colecao-atmos.webp'):
    url = BASE + ('' if arq == 'index' else arq + '.html')
    nav = ''.join(f'<a href="{k}.html"{" aria-current=page" if k == arq else ""}>{t}</a>' for k, t in NAV)
    lds = f'<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@graph": ld}, ensure_ascii=False)}</script>' if ld else ''
    ogimg = BASE + ('og-alura-v3.jpg' if arq == 'index' else og)
    open(arq + '.html', 'w', encoding='utf8').write(f'''<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(titulo)}</title><meta name="description" content="{e(desc)}">
<meta name="robots" content="{'index,follow' if OF else 'noindex,nofollow'}"><link rel="canonical" href="{url}">
<meta property="og:locale" content="pt_BR"><meta property="og:type" content="website"><meta property="og:site_name" content="Alura Aromas"><meta property="og:title" content="{e(titulo)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{ogimg}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f8eadd"><link rel="icon" type="image/png" href="{'' if OF else '../'}favicon.png">
<link rel="preload" href="fonts/gelasio-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="estilo.css?v={VER}">{lds}</head>
<body><a class="pula" href="#c">Ir para o conteúdo</a>
<header class="topo"><div class="w"><a class="marca" href="index.html" aria-label="Alura, início"><img src="img/marca.png" alt="" width="20" height="30">ALURA</a>
<button class="menu" type="button" data-menu aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Principal">{nav}</nav>
<button class="mom" type="button" data-abre>Momentos (<span id="n">0</span>)</button></div></header>
<main id="c">{corpo}</main>
<footer class="rod"><div class="w"><div><a class="marca" href="index.html"><img src="img/marca.png" alt="" width="20" height="30">ALURA</a><p>Velas aromáticas e home sprays feitos à mão pela Jenifer, em Belo Horizonte, Minas Gerais.</p></div>
<ul>{''.join(f'<li><a href="{k}.html">{t}</a></li>' for k, t in NAV)}</ul>
<ul><li><a href="https://www.instagram.com/alura.aromas/" target="_blank" rel="noopener">Instagram @alura.aromas</a></li><li>{wa('Oi, Jenifer! Vim pelo site da Alura e quero ajuda para escolher.', 'WhatsApp da Jenifer', '')}</li><li><a href="https://wa.me/?text={quote('Lembrei de você! Olha o site da Alura: ' + BASE)}" target="_blank" rel="noopener">Mandar para uma amiga</a></li></ul></div></footer>
<div class="barra" id="barra" hidden role="status"><div class="w"><span id="bt"></span><button class="btn claro" type="button" data-abre>Ver momentos</button></div></div>
<dialog id="gav" aria-labelledby="gt"><div class="gav"><header><h2 id="gt">Seus momentos</h2><button type="button" data-fecha aria-label="Fechar">×</button></header>
<div id="vazio"><p style="margin:14px 0 20px">Nada reservado ainda. Que tal descobrir o aroma que combina com você?</p><a class="btn" href="descubra.html">Descobrir o meu aroma</a></div><ul id="itens" style="margin-top:14px"></ul>
<div id="cheio" hidden><div id="mais"></div><div class="tot"><span>Total, sem a entrega</span><span id="total"></span></div>
<div class="cp"><label for="ba">Seu bairro ou cidade</label><input type="text" id="ba" autocomplete="address-level2" placeholder="Para a Jenifer já ver a entrega"></div>
<div class="cp"><label for="cm">Como conheceu a Alura?</label><select id="cm"><option value="">Escolher</option><option>Uma amiga indicou</option><option>Instagram</option><option>Anúncio</option><option>Google</option><option>Feira ou evento</option><option>Já sou cliente</option></select></div>
<label class="ck"><input type="checkbox" id="pr"> É para presente</label>
<a class="btn" id="env" href="#" target="_blank" rel="noopener">Enviar meus momentos pelo WhatsApp</a><p class="ob">Você não paga nada aqui. A Jenifer responde com o que está pronto, a entrega e o valor final.</p></div></div></dialog>
<script>window.ALURA={json.dumps({'F': F, 'A': A, 'Z': Z, 'I': 'img/'}, ensure_ascii=False)}</script><script src="app.js?v={VER}"></script></body></html>''')

def card(a, f):
    return f'''<article class="pd" data-c="{' '.join(a['clima'])}"><a href="aroma-{a['id']}.html?f={f}" tabindex="-1" aria-hidden="true"><img src="{img(a, f)}" alt="" loading="lazy" width="900" height="900"></a><h3><a href="aroma-{a['id']}.html?f={f}">{a['nome']}</a></h3><p>{a['notas']}</p><strong>{R(F[f]['preco'])}</strong><button class="btn" type="button" data-a="{pid(a, f)}" aria-label="Reservar momento com {a['nome']}, {F[f]['nome']}">Reservar momento</button></article>'''
faixas = lambda fora=None: '<div class="faixas">' + ''.join(f'<a href="aroma-{a["id"]}.html" style="--c:{a["cor"]};--t:{a["tinta"]}"><b>{a["nome"]}</b><span>{a["notas"]}</span><i>Conhecer</i></a>' for a in A if a['id'] != fora) + '</div>'
def faq(l): return '<div class="faq">' + ''.join(f'<details><summary>{q}</summary><p>{r}</p></details>' for q, r in l) + '</div>'
JEN = '''<p>Faço cada vela à mão, em casa, em Minas. Com risada no fundo e filho aparecendo no meio do vídeo.</p><p>A casa é cheia, e eu adoro. Mas no meio dessa festa toda:</p><p class="fala">O seu tempo também conta.</p><p>O meu é na montanha, escalando. O seu pode ser na varanda, no banho ou na cozinha, naqueles cinco minutos antes de alguém gritar “mãe!”.</p>'''
DEP = '''<div class="dep"><figure><blockquote>“Eu fui trabalhar, a casa está super cheirosa. Eu voltei, o cheiro continuava.”</blockquote><figcaption>Cliente do home spray, pelo WhatsApp</figcaption></figure><figure><blockquote>“Que cheiro maravilhoso essa Véspera. Meu studio ficou super aconchegante.”</blockquote><figcaption>Cliente da vela VÉSPERA, pelo WhatsApp</figcaption></figure><figure><blockquote>“Minha casa ficou com um cheirinho de lar.”</blockquote><figcaption>Cliente do home spray, pelo Instagram</figcaption></figure></div>'''
COMO = '''<ol class="passos"><li><h3>Escolha o aroma</h3><p>Pelo cheiro, pela hora do dia ou por quem vai ganhar. Se a dúvida apertar, três perguntas resolvem.</p></li><li><h3>Reserve o seu momento</h3><p>Junte o que quiser e diga o seu bairro. O pedido já sai escrito, pronto para enviar.</p></li><li><h3>Combine com a Jenifer</h3><p>No WhatsApp ela confirma o que está pronto, a entrega e o valor. Você só paga depois disso.</p></li></ol>'''
Q = [
 ('Como eu faço um pedido?', 'Reserve os seus momentos aqui no site e toque em “Enviar meus momentos pelo WhatsApp”. A mensagem já vai pronta com os itens e o total. A Jenifer responde com o que está pronto, a entrega e o valor final.'),
 ('Quanto custa a entrega?', 'Depende de onde você está. Escreva o seu bairro ou cidade nos seus momentos e a Jenifer já responde com o valor, antes de você pagar.'),
 ('Quanto tempo demora?', 'Tudo é feito à mão, em lotes. A Jenifer diz o que está pronto agora e, se o seu aroma precisar ser feito, combina a data com você. Se for presente, conte o dia.'),
 ('Não consigo sentir o cheiro pela tela. Como escolher?', 'Comece por um cheiro que você já ama: café, roupa limpa, mato, madeira. O <a href="descubra.html">Descubra o seu</a> sugere um aroma a partir disso. E a Jenifer adora ajudar pelo WhatsApp.'),
 ('Do que as velas são feitas?', 'Cera vegetal, pavio de algodão e essência. O copo é de vidro e pode voltar para a Alura para virar refil.'),
 ('Qual a diferença entre a vela Atmos e a clássica?', 'A Atmos tem 150 g, pote com tampa dourada e os aromas AURA, OCEANO e RUBI, que também existem em home spray. A clássica tem 100 g, tampa de madeira e os aromas VÉSPERA, BRUMA BRANCA, CARAMELATTO e GAIA.'),
 ('Minha vela está com chama alta e fumaça preta. E agora?', 'É o pavio comprido. Apague, espere a vela esfriar e a cera endurecer, corte o pavio para uns 5 milímetros e acenda de novo longe de vento. Se continuar, mande uma foto para a Jenifer.'),
 ('A cera derreteu só no meio. Dá para recuperar?', 'Na próxima vez, deixe acesa até a superfície inteira derreter, sempre com você por perto. Isso evita o buraco no centro e faz a vela render mais.'),
 ('Como funciona o refil?', 'Quando a vela acabar, guarde o pote e devolva para a Alura. O pote recebe o refil e você paga com desconto. Peça as condições pelo WhatsApp.'),
 ('Vai embalado para presente?', 'Sim. Marque “é para presente” nos seus momentos. A Alura tem sacola e tag, e a proteção do transporte é de papel colmeia biodegradável.')]
pgq = lambda l: {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}} for q, r in l]}
ORG = {"@type": "Organization", "@id": BASE + "#alura", "name": "Alura Aromas", "url": BASE, "logo": BASE + "assets/logo-alura-2027.png", "description": "Velas aromáticas e home sprays artesanais feitos à mão em Belo Horizonte, Minas Gerais.", "founder": {"@type": "Person", "name": "Jenifer"}, "areaServed": "Belo Horizonte, MG", "sameAs": ["https://www.instagram.com/alura.aromas/"]}

# ---------- início
fo = [('spray', 'img/colecao-atmos.webp', 'Três home sprays Alura: RUBI, OCEANO e AURA'), ('classica', 'img/varanda-caramelatto.webp', 'Vela CARAMELATTO na mesa da varanda, com a serra ao fundo'), ('atmos', 'img/vela-aura.webp', 'Vela Atmos AURA acesa'), ('kit', 'img/home-spray-rubi.webp', 'Kit RUBI com home spray e vela')]
pagina('index', 'Alura Aromas: velas artesanais e home spray em BH', 'Velas aromáticas e home sprays feitos à mão em Belo Horizonte, com cera vegetal. Escolha o seu aroma e reserve o seu momento pelo WhatsApp.', f'''
<section class="agenda-sec"><div class="w agenda-grade"><div><h1><span>Na agenda cabe todo mundo.</span><span>Guarde um lugar para você.</span></h1>
<p class="lead">Velas aromáticas e home sprays feitos à mão pela Jenifer, em Belo Horizonte, a partir de {R(49.9)}. <a href="catalogo.html">Ir direto ao catálogo</a></p>
<ul class="agenda" id="agenda" aria-live="polite"><li data-h="7"><b>7h</b><span>Acordar a casa</span></li><li data-h="9"><b>9h</b><span>Abrir o negócio</span></li><li data-h="14"><b>14h</b><span>Cliente, boleto, mensagem</span></li><li data-h="18"><b>18h</b><span>Mercado</span></li><li class="meu" data-h="21"><b>21h</b><span>O seu momento</span><em>reservado</em></li></ul>
<div class="escolha"><p>Qual vai ser o seu momento de hoje?</p><div class="fichas"><button type="button" data-m="dormiu">Quando a casa dormir</button><button type="button" data-m="banho">Banho demorado</button><button type="button" data-m="cafe">Café, sentada</button><button type="button" data-m="chegar">Chegar em casa cheirosa</button><button type="button" data-m="jantar">Jantar sem pressa</button><button type="button" data-m="cedo">Bem cedinho</button></div></div></div>
<div class="sug" id="sug" style="--c:#dcc09a;--t:#2a1c14"><img src="img/vela-vespera.webp" alt="Vela VÉSPERA" width="900" height="900"><div><h2>VÉSPERA</h2><p>Sândalo, couros e cedro.</p><a href="aroma-vespera.html">Conhecer o aroma</a></div></div></div></section>
<section class="sec tom"><div class="w"><div class="cab"><h2>O que a Alura faz</h2><p class="lead">Sete aromas, em vela para acender com calma ou em spray para quando a calma não chegou.</p></div>
<div class="formatos">{''.join(f'<a href="catalogo.html#{f}"><img src="{i}" alt="{t}" loading="lazy" width="900" height="900"><h3>{F[f]["plural"]}</h3><p>{F[f]["frase"]}</p><strong>{R(F[f]["preco"])}</strong></a>' for f, i, t in fo)}</div>
<div class="acoes"><a class="btn" href="catalogo.html">Ver o catálogo completo</a><a class="btn vaz" href="descubra.html">Me ajude a escolher</a></div></div></section>
<section style="padding-top:clamp(60px,8vw,112px)"><div class="w cab"><h2>Cada aroma é um lugar para onde ir</h2><p class="lead">Leia as notas em voz alta e vá pelo que der saudade.</p></div>{faixas()}</section>
<section class="sec"><div class="w jen"><img src="img/varanda-vespera.webp" alt="Vela VÉSPERA na mesa de madeira da varanda, com a serra de Belo Horizonte ao fundo" loading="lazy" width="1000" height="1000"><div class="txt"><h2>Eu sou a Jenifer.</h2>{JEN}<div class="acoes"><a class="btn vaz" href="jenifer.html">Conhecer quem faz</a></div></div></div></section>
<section class="sec tom"><div class="w"><div class="cab"><h2>O que dizem as clientes</h2></div>{DEP}</div></section>
<section class="sec noite"><div class="w"><div class="cab"><h2>Reservar é simples</h2></div>{COMO}<div class="acoes"><a class="btn claro" href="catalogo.html">Reservar o meu momento</a></div></div></section>
<section class="sec"><div class="w"><div class="cab"><h2>Antes de reservar</h2></div>{faq([Q[1], Q[3], Q[2], Q[9]])}<div class="acoes"><a class="btn vaz" href="duvidas.html">Ver todas as dúvidas</a></div></div></section>''', [ORG, {"@type": "WebSite", "url": BASE, "name": "Alura Aromas", "inLanguage": "pt-BR"}])

# ---------- catálogo
CL = {'casa': 'Aconchego de casa', 'pausa': 'Uma pausa só minha', 'natureza': 'Natureza', 'energia': 'Energia e frescor', 'leve': 'Leveza', 'presenca': 'Presença'}
ordem = ['spray', 'classica', 'atmos', 'kit']
pagina('catalogo', 'Catálogo de velas aromáticas, home spray e kits | Alura Aromas', 'Todos os aromas da Alura com preço: home spray R$ 59,90, vela clássica R$ 49,90, vela Atmos R$ 74,90 e kit R$ 124,90. Feitos à mão em BH.', f'''
<section style="padding:clamp(34px,5vw,64px) 0 26px"><div class="w cab" style="margin:0 auto"><h1>Escolha o seu aroma</h1><p class="lead">Feitos à mão em Belo Horizonte, com carinho e casa cheia. Toque no nome para conhecer cada um.</p></div></section>
<div class="filtros"><div class="w"><nav class="fichas" aria-label="Tipos">{''.join(f'<a href="#{f}">{F[f]["plural"]}</a>' for f in ordem)}</nav><label>Quero sentir <select id="clima"><option value="">qualquer coisa boa</option>{''.join(f'<option value="{k}">{v}</option>' for k, v in CL.items())}</select></label></div></div>
<div class="w" style="padding-bottom:clamp(60px,8vw,110px)">{''.join(f'<section class="grupo" id="{f}"><div class="cab"><h2>{F[f]["plural"]}</h2><p class="lead">{F[f]["frase"]} {F[f]["nome"]}.</p></div><div class="prods">' + ''.join(card(a, f) for a in A if f in fmts(a)) + '</div></section>' for f in ordem)}</div>
<section class="sec noite"><div class="w"><h2>Ficou na dúvida entre dois?</h2><p class="lead" style="margin-top:12px">Três perguntas e a gente sugere um. Ou pergunte para quem fez.</p><div class="acoes"><a class="btn claro" href="descubra.html">Descobrir o meu aroma</a>{wa('Oi, Jenifer! Estou no catálogo e fiquei em dúvida entre dois aromas. Me ajuda?', 'Perguntar para a Jenifer')}</div></div></section>''',
 [{"@type": "ItemList", "name": "Catálogo Alura Aromas", "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": f"{BASE}aroma-{a['id']}.html"} for i, a in enumerate(A)]}])

# ---------- aromas
for a in A:
    fs = fmts(a); n = a['nome'].title(); f0 = fs[0]
    ops = ''.join(f'<label><input type="radio" name="f" value="{pid(a, f)}" data-f="{f}"{" checked" if f == f0 else ""}><span>{F[f]["nome"]}</span><b>{R(F[f]["preco"])}</b></label>' for f in fs)
    usa = '<dt>Vela</dt><dd>Na primeira vez, espere a superfície inteira derreter. Antes de reacender, corte o pavio para uns 5 milímetros. Saiu do cômodo, apague.</dd>' + ('<dt>Home spray</dt><dd>Borrife no ar ou em cortinas e almofadas, longe do rosto e do fogo. Em tecido, teste antes num cantinho.</dd>' if a['linha'] == 'atmos' else '<dt>Quando acabar</dt><dd>Guarde o pote. Ele volta para a Alura e vira refil, com desconto.</dd>')
    pagina('aroma-' + a['id'], f"{'Vela e home spray' if len(fs) > 1 else 'Vela aromática'} {n}: {a['notas'].lower()} | Alura", f"{n}, da Alura: {a['notas'].lower()}. {a['resumo']}. A partir de {R(min(F[f]['preco'] for f in fs))}, feito à mão em Belo Horizonte.", f'''
<section class="ar" style="--c:{a['cor']};--t:{a['tinta']}"><div class="g"><div class="tx"><h1>{a['nome']}</h1><p class="res">{a['resumo']}</p><p class="not">{a['notas']}</p>
<fieldset class="ops" id="ops"><legend>{'Como você quer?' if len(fs) > 1 else 'Disponível em'}</legend>{ops}</fieldset>
<div class="acoes"><button class="btn" type="button" id="reserva" data-a="{pid(a, f0)}">Reservar momento</button></div><p class="leg" id="leg"></p>{wa(f"Oi, Jenifer! Tenho uma dúvida sobre {a['nome']}.", 'Perguntar para a Jenifer', 'duv')}</div>
<img id="foto" src="{img(a, f0)}" alt="{F[f0]['nome']} {a['nome']}, Alura Aromas" width="900" height="900"></div></section>
<section class="sec"><div class="w hist"><div><p class="g1">{a['texto']}</p><p class="cit">“{a['frase']}”</p></div><dl><dt>Melhor hora</dt><dd>{a['momento']}</dd>{usa}</dl></div></section>
<section><div class="w cab"><h2>Outros aromas</h2></div>{faixas(a['id'])}</section>''',
     [{"@type": "Product", "name": f"{F[f]['nome']} {a['nome']}", "image": BASE + img(a, f), "description": a['texto'], "brand": {"@type": "Brand", "name": "Alura Aromas"}, "offers": {"@type": "Offer", "price": f"{F[f]['preco']:.2f}", "priceCurrency": "BRL", "url": f"{BASE}aroma-{a['id']}.html"}} for f in fs], img(a, f0))

# ---------- descubra
def perg(k, t, ops): return f'<fieldset><legend>{t}</legend><div class="fichas">' + ''.join(f'<button type="button" data-q="{k}" data-v="{v}" aria-pressed="false">{x}</button>' for v, x in ops) + '</div></fieldset>'
pagina('descubra', 'Qual vela aromática combina com você? | Alura Aromas', 'Três perguntas para descobrir o seu aroma: café, roupa limpa, mato, madeira, mar. E uma vela para cada dia da semana.', f'''
<section class="sec" style="padding-top:clamp(34px,5vw,64px)"><div class="w"><div class="cab"><h1>Descubra o seu aroma</h1><p class="lead">Três perguntas. Menos de um minuto, mesmo com alguém chamando “mãe!”.</p></div><div class="perg" id="perg">
{perg('quem', 'Para quem é?', [('mim', 'Para mim'), ('presente', 'Para dar de presente'), ('espaco', 'Para a recepção ou o consultório')])}
{perg('cheiro', 'Que cheiro abraça você?', [('caramelatto', 'Café passado e bolo no forno'), ('bruma-branca', 'Roupa limpa no varal'), ('gaia', 'Mato depois da chuva'), ('vespera', 'Madeira e silêncio'), ('oceano', 'Brisa do mar'), ('rubi', 'Flor com um toque de pimenta'), ('aura', 'Fruta cítrica de manhã')])}
{perg('jeito', 'Como você prefere?', [('vela', 'Acender uma vela'), ('spray', 'Borrifar e pronto'), ('kit', 'Os dois')])}</div><div class="resu" id="resu" hidden aria-live="polite"></div></div></section>
<section class="sec noite"><div class="w"><div class="cab"><h2>Ou acenda a sua semana</h2><p class="lead">Um aroma para cada dia. A vela de hoje já está acesa. Toque nas outras.</p></div><div class="semana" id="semana"></div><ul class="lz" id="luzes"></ul><div class="acoes"><button class="btn claro" type="button" id="rsem">Reservar este momento</button><button class="btn" style="border-color:#8d7059" type="button" id="toda">Acender a semana inteira</button></div></div></section>''')

# ---------- presentes
pagina('presentes', 'Presentes: velas e kits aromáticos em BH | Alura Aromas', 'Kits de vela e home spray, sacola e tag da Alura para presentear. Também para clientes, recepção e consultório. Feito à mão em Belo Horizonte.', f'''
<section class="sec" style="padding-top:clamp(34px,5vw,64px)"><div class="w"><div class="cab"><h1>Dê a ela um tempo só dela</h1><p class="lead">Flor é linda e dura uma semana. Um momento reservado, ela lembra toda vez que acende.</p></div><div class="prods">{''.join(card(a, 'kit') for a in A if a['linha'] == 'atmos')}{card(A[3], 'classica')}</div></div></section>
<section class="sec tom"><div class="w"><div class="cab"><h2>Como o presente chega</h2></div><div class="pres"><figure><img src="img/sacola-presente.webp" alt="Sacola de presente da Alura com tag da marca" loading="lazy" width="675" height="900"><h3>Sacola com tag</h3><p>Delicada, com a tag da Alura, pronta para entregar.</p></figure><figure><img src="img/colmeia.webp" alt="Velas Alura com sacola e proteção de papel colmeia" loading="lazy" width="506" height="900"><h3>Papel colmeia</h3><p>Protege o vidro no caminho e é biodegradável.</p></figure><figure><img src="img/sacolas.webp" alt="Duas sacolas de presente da Alura" loading="lazy" width="506" height="900"><h3>Mais de um presente</h3><p>Para as amigas, as professoras, a equipe. Conte quantas são e a data.</p></figure></div><div class="acoes">{wa('Oi, Jenifer! Quero montar um presente da Alura. Pode me ajudar?', 'Montar um presente com a Jenifer')}</div></div></section>
<section class="sec noite"><div class="w duas"><div><h2>O cheiro que recebe a sua cliente</h2><p class="lead" style="margin-top:14px">Clínica, consultório, estúdio, salão. O home spray deixa a recepção com cara de casa, e um kit vira um agradecimento que ela leva embora.</p><div class="acoes">{wa('Oi, Jenifer! Quero um aroma para a recepção do meu espaço. Qual você indica?', 'Perfumar o meu espaço', 'btn claro')}</div></div><div><h2>Tem uma loja?</h2><p class="lead" style="margin-top:14px">Se você trabalha com presentes, decoração ou bem-estar, vamos conversar sobre a Alura na sua prateleira.</p><div class="acoes">{wa('Oi, Jenifer! Tenho uma loja e quero conversar sobre a Alura.', 'Conversar sobre a minha loja')}</div></div></div></section>''')

# ---------- jenifer
pagina('jenifer', 'Quem faz a Alura: Jenifer, em Belo Horizonte', 'A Jenifer é mãe, escaladora e faz cada vela à mão, em casa, em Minas. Conheça a história da Alura Aromas.', f'''
<section class="sec" style="padding-top:clamp(34px,5vw,64px)"><div class="w jen"><div class="txt"><h1>Eu sou a Jenifer.</h1>{JEN}</div><img src="img/varanda-caramelatto.webp" alt="Vela CARAMELATTO na mesa de madeira da varanda, com a serra ao fundo" width="1000" height="1000"></div></section>
<section class="sec tom"><div class="w duas"><div><h2>Por que a Alura existe</h2><p class="lead" style="margin-top:16px;color:inherit">A rotina ocupa quase tudo: trabalho, mensagens, tarefas, pessoas, horários. A Alura nasceu para lembrar que alguns minutos podem pertencer só a você.</p></div><ul class="lista"><li><b>Uma por uma</b>Cera, essência, pavio, rótulo, laço. Tudo passa pela mão da Jenifer.</li><li><b>Em lotes pequenos</b>Por isso às vezes acaba. E por isso cada lote recebe atenção.</li><li><b>Com cuidado com a montanha</b>Quem escala aprende a deixar o lugar como encontrou. Na Alura, o pote volta e vira vela de novo.</li></ul></div></section>
<section class="sec"><div class="w"><div class="cab"><h2>O que dizem as clientes</h2></div>{DEP}<div class="acoes"><a class="btn" href="descubra.html">Descobrir o meu aroma</a>{wa('Oi, Jenifer! Vim pelo site e quero conversar.', 'Conversar com a Jenifer', 'btn vaz')}</div></div></section>''', [ORG])

# ---------- cuidados
pagina('cuidados', 'Como cuidar da vela aromática e fazer o refil | Alura Aromas', 'Primeira queima, corte do pavio, segurança e refil: como fazer a sua vela artesanal durar mais e devolver o pote para a Alura.', f'''
<section class="sec" style="padding-top:clamp(34px,5vw,64px)"><div class="w"><div class="cab"><h1>Para o seu momento durar mais</h1><p class="lead">Quatro cuidados simples, da primeira chama ao último pedacinho de cera.</p></div><ol class="passos q4"><li><h3>Primeira vez, sem pressa</h3><p>Deixe acesa até a superfície inteira derreter. A vela guarda essa memória e queima por igual.</p></li><li><h3>Corte o pavio</h3><p>Com a vela fria, deixe uns 5 milímetros. Pavio comprido faz chama alta e fumaça preta.</p></li><li><h3>Escolha o lugar</h3><p>Superfície firme, longe de cortina, vento, criança e bicho. Saiu do cômodo ou vai dormir, apague.</p></li><li><h3>Pare antes do fim</h3><p>Com cerca de um dedo de cera no fundo, a vela cumpriu o papel dela. Agora é a vez do pote.</p></li></ol></div></section>
<section class="sec noite"><div class="w"><div class="cab"><h2>O pote volta. E vira vela de novo.</h2><p class="lead">A sobra de cera nunca vai na pia: ela endurece no cano. Espere esfriar, tire com um papel e jogue no lixo.</p></div><ol class="passos q4"><li><h3>Use</h3><p>Até o fim do seu ritual.</p></li><li><h3>Guarde</h3><p>O pote inteiro, com a tampa.</p></li><li><h3>Devolva</h3><p>Combine com a Jenifer pelo WhatsApp.</p></li><li><h3>Refaça</h3><p>Receba o refil e aproveite o desconto.</p></li></ol><div class="acoes">{wa('Oi, Jenifer! Quero devolver um pote e fazer o refil. Como funciona?', 'Pedir o meu refil', 'btn claro')}</div></div></section>
<section class="sec"><div class="w duas"><div><h2>Do que é feito</h2><p class="lead" style="margin-top:14px">A gente só conta o que pode mostrar.</p></div><ul class="lista"><li><b>Cera vegetal</b>Nas velas Atmos e nas clássicas.</li><li><b>Pavio de algodão</b>Pequeno, para uma chama tranquila.</li><li><b>Vidro que volta</b>O pote das velas pode ser devolvido para refil.</li><li><b>Papel colmeia biodegradável</b>Protege os vidros no transporte.</li></ul></div></section>''')

# ---------- dúvidas
pagina('duvidas', 'Dúvidas sobre pedido, entrega, velas e refil | Alura Aromas', 'Como pedir, entrega, prazo, do que as velas são feitas, fumaça preta, refil e embalagem para presente. Respostas da Alura Aromas.', f'''
<section class="sec" style="padding-top:clamp(34px,5vw,64px)"><div class="w"><div class="cab"><h1>Dúvidas de quem está chegando</h1></div>{faq(Q)}<div class="acoes">{wa('Oi, Jenifer! Tenho uma dúvida que não achei no site.', 'Perguntar para a Jenifer')}</div></div></section>''', [pgq([(q, __import__('re').sub('<[^>]+>', '', r)) for q, r in Q])])
print('ok', 'oficial' if OF else 'teste')
