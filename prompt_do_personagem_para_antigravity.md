# Documentação de Referência e Prompt - Personagem (Estilo GTA VI / EA FC)

## Visão Geral do Personagem
Este documento contém a ficha técnica visual, os atributos e o prompt estruturado para importação, geração de assets ou referência na ferramenta **Antigravity**.

---

## 1. Ficha Técnica do Personagem
- **Estilo Artístico:** Fotorrealista / Next-Gen (GTA VI + EA FC 27)
- **Tipo de Personagem:** Jogador urbano / Atleta de futebol e futevôlei
- **Aparência Física:**
  - Jovem, tom de pele bronzeado.
  - Cabelo curto cacheado/crespo com corte degradê (fade) nas laterais.
  - Barba aparada e bigode desenhado.
  - Tatuagens detalhadas na perna esquerda e no antebraço direito.
- **Traje Esportivo:**
  - Camiseta básica de algodão preta.
  - Shorts esportivo preto.
  - Descalço (estilo futevôlei/praia) com relógio esportivo escuro no pulso esquerdo.

---

## 2. Prompt Estruturado para o Antigravity

```text
[ROLE & CONTEXT]
Você é um assistente de criação de jogos e direção de arte (estilo ação urbana em mundo aberto inspirado em GTA VI combinado com física e fluidez esportiva estilo EA FC / FIFA). Use a imagem anexada como referência visual principal de pose, proporção e composição em fundo estúdio branco.

[SUBJECT / CHARACTER]
- Sujeito: Homem jovem, pele morena/bronzeada, cabelo curto cacheado/crespo com degradê nas laterais, barba aparada e bigode desenhado.
- Expressão e postura: Expressão concentrada e leve sorriso, corpo inclinado para trás para equilibrar o movimento, braço direito estendido para fora/cima para equilíbrio e braço esquerdo flexionado próximo ao tronco com relógio/pulseira escura no pulso.
- Vestuário: Camiseta preta básica de manga curta e bermuda/shorts esportivo preto solto.
- Membros e detalhes: Descalço (sem calçados), perna de apoio firme no chão e perna esquerda elevada à frente controlando/amortecendo a bola com o peito do pé/canela baixa. Tatuagem visível na parte inferior da perna esquerda e no antebraço direito.

[ACTION & PROP]
- Ação: Controle/domínio ou passe curto de bola no ar, com a bola preta e branca de gomos geométricos próxima ao pé/tornozelo levantado, em movimento fluido e natural.
- Cenário / Fundo: Fundo branco sólido de estúdio, limpo, sem elementos externos, sombras suaves e sutis no chão sob o pé de apoio.

[STYLE & TECHNICAL NOTES]
- Estilo visual: Fotografia de estúdio limpa e nítida, iluminação difusa uniforme, enquadramento de corpo inteiro (full-body shot) centralizado na vertical, alta legibilidade de silhueta e articulações para uso como referência de animação, pose ou recorte de personagem.
```

---

## 3. Diretrizes de Aplicação no Desenvolvimento

### A. Animação e Rigging
- **Keyframe Reference:** A pose capturada serve como *Keyframe* para animações de controle aéreo (`Air_Control`) ou chute/passe de chapa (`Volley_Pass`).
- **Mapeamento:** O fundo branco desacoplado facilita o rastreamento automático de articulações (joelhos, ombros, tornozelos) por ferramentas de rig automático ou IA de motion capture.

### B. Variantes de Traje
- **Urbano:** Jaqueta militar/jeans com botas pesadas e mochila (estilo modo história GTA VI).
- **Patrocinado / Kit:** Agasalho Adidas completo com 3 listras e tênis running (estilo modo carreira EA FC).
- **Esporte Praiano:** Camiseta leve, shorts esportivo e descalço (modo futevôlei/rua).