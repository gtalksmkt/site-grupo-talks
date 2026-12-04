# Site Grupo Talks (protótipo)

Novo site institucional do Grupo Talks e das marcas Emergency, Intensive, Ped e Clinic Talks.
Mesma linguagem visual do Portal do Aluno (`gtalksmkt/portal-aluno`).

- **Abrir:** `powershell -File serve.ps1` e acesse `http://localhost:8858`.
- **Conteúdo:** `conteudo.js` (cursos, promoções, lives, quiz, quem somos). **Banners e blog** ficam em `dados/banners.json` e `dados/blog.json` e são editados pelo [Painel de Criação](https://gtalksmkt.github.io/painel-conteudo-talks/) (repo `gtalksmkt/painel-conteudo-talks`, com login da equipe).
- **Imagens:** pasta `img/`, sempre **sem texto**. Nome do produto, selo, frase e botões são texto do site.
- **Banners:** foto para computador + foto para celular (opcional) + ponto de foco. No celular a foto vai para cima e o texto para baixo, no fundo da cor da marca.
- **Editor:** o antigo `#/editar` agora redireciona para o Painel de Criação. `?preview` é o modo que o painel usa para mostrar rascunhos.
- **Marcadores:** o que está entre colchetes, ex.: `[PREÇO]`, `[LINK DO CHECKOUT]`, ainda precisa ser preenchido.

Páginas: início, cursos, página de cada marca, página de cada curso, promoções, lives, blog e matéria, quiz e quem somos.
