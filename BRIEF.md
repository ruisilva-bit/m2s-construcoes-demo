# M2S — Demo de website corporativo

## Objetivo
Criar uma landing page corporativa de alta qualidade para **M2S — Construções, Lda**, em português de Portugal, com imagem contemporânea, robusta e credível. O resultado é uma demonstração conceptual, não o website oficial.

## Factos verificados
- Nome: M2S — Construções, Lda
- Setor: construção civil, obras públicas e privadas
- Fundada em 1994
- Sede/contacto atual listado no Google Maps: Rua Eng. Edgar Cardoso n.º 74, 4630-216 Marco de Canaveses, Portugal
- Telefone: +351 255 521 899
- Email histórico oficial: geral@m2s.pt
- Website histórico: m2s.pt (atualmente sem DNS funcional)
- Presença histórica em Portugal e França
- Princípios publicados pela empresa: qualidade, satisfação do cliente, segurança, responsabilidade ambiental e melhoria contínua

## Projetos históricos verificados e imagens disponíveis
Os ficheiros estão em `public/assets/`:
- `projeto-freixo.png` — Freixo, Marco de Canaveses — urbanização / 100 lotes, 26 fogos
- `projeto-valongo.png` — Valongo — 30 fogos e 11 espaços de comércio
- `projeto-sagres.png` — Sagres — 10 fogos
- `projeto-baiao.png` — Baião — Centro de Atividades Ocupacionais
- `projeto-vila-do-bispo.png` — Vila do Bispo — escola
- `projeto-marco-reabilitacao.png` — Marco de Canaveses — reabilitação, 15 fogos
- `seguranca.jpg` — imagem histórica relacionada com segurança
- `logo-m2s.png` — logótipo histórico (M contornado, 2 laranja, S preto)

## Direção visual
- Premium, arquitetónica e sóbria; evitar aspeto de template genérico.
- Paleta: laranja do logótipo como acento; carvão quase preto; marfim/cinza quente; branco.
- Tipografia editorial moderna, hierarquia forte e uso generoso de espaço.
- Imagens com crops bem escolhidos, overlays subtis e tratamento consistente.
- Pequenos detalhes inspirados em desenho técnico/planta, grelha e coordenadas.
- Animações subtis respeitando `prefers-reduced-motion`.
- 100% responsivo e excelente em mobile.

## Estrutura desejada
1. Header fixo/transparente que ganha fundo ao fazer scroll; logótipo redesenhado em HTML/CSS ou SVG nítido com palavra CONSTRUÇÕES.
2. Hero forte com imagem real de projeto, proposta de valor e CTA para pedir orçamento + explorar projetos.
3. Faixa de credibilidade com "Desde 1994", "Obra pública e privada", "Portugal e França" — sem inventar números adicionais.
4. Secção sobre a empresa, usando a história verificada de forma concisa.
5. Serviços (Construção civil; Obras públicas; Reabilitação; Empreendimentos), apresentados como capacidades gerais, sem prometer certificações não verificadas.
6. Portefólio visual com os projetos reais/imagens fornecidos; cartões ou galeria interativa e modal/lightbox se fizer sentido.
7. Bloco de método/valores: Planeamento, Execução, Controlo, Melhoria contínua (PDCA), qualidade, ambiente e segurança.
8. CTA final e contacto com telefone, email, morada e link para Google Maps.
9. Footer com aviso discreto: "Demonstração conceptual — conteúdo sujeito a validação pela M2S."

## Requisitos técnicos
- Implementar em Vite + React ou HTML/CSS/JS estático, escolhendo a solução mais robusta para uma demo.
- Sem backend e sem formulários que finjam enviar. O formulário pode abrir `mailto:` ou ser apenas um CTA; não deve alegar envio real.
- Sem dependência de assets remotos para as imagens principais.
- Links de telefone, email e Google Maps funcionais.
- Acessibilidade: HTML semântico, foco visível, contraste AA, alt text, navegação por teclado, menu mobile utilizável.
- SEO básico e Open Graph.
- Build de produção deve passar.
- Entregar implementação completa, não um stub.
