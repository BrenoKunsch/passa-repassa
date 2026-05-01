# 🏆 Jogo Passa-Repassa (Game Show Interativo)

Um jogo interativo e animado no estilo "Passa ou Repassa", desenvolvido puramente com HTML, CSS e JavaScript. O projeto foi estruturado para rodar **100% localmente no navegador**, sem a necessidade de servidores locais (como XAMPP, Node.js, etc.), tornando-o perfeito para professores utilizarem em dinâmicas de sala de aula de forma rápida e prática.

---

## ✨ Funcionalidades

* **🎮 Sistema de Turnos:** O jogo alterna automaticamente entre a Equipe A e a Equipe B a cada pergunta.
* **✅ Validação Automática:** Respostas corretas ficam verdes e erradas ficam vermelhas, pontuando automaticamente a equipe dona do turno.
* **➕ Pontuação Extra:** É possível clicar no placar de qualquer equipe para adicionar pontos manuais (perfeito para desafios extras ou gritos de guerra).
* **🎨 Visual de Game Show:** Interface moderna com letreiros em Neon, placares digitais e animações de palco.
* **🧑‍🤝‍🧑 Avatares Dinâmicos:** Integração com a API do DiceBear para gerar avatares vetoriais únicos e divertidos.
* **🎉 Tela de Vitória Épica:** Ao fim das perguntas, o jogo calcula o vencedor e exibe uma tela de comemoração com chuva de confetes e destaque para o avatar campeão.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica do palco e painéis.
* **CSS3:** Estilização avançada, gradientes, sombras, efeitos Neon e animações com `@keyframes`.
* **JavaScript (Vanilla):** Lógica do jogo, sistema de turnos, manipulação do DOM e parseamento do banco de dados de perguntas.
* **[DiceBear API](https://www.dicebear.com/):** Geração dinâmica de avatares (Estilos *Lorelei* e *Avataaars*).
* **[Canvas Confetti](https://www.npmjs.com/package/canvas-confetti):** Biblioteca JavaScript super leve para a física dos fogos/confetes na tela de vitória.

---

## 🚀 Como Rodar o Jogo

Como os dados estão embutidos diretamente no JavaScript, você não precisa de nenhuma configuração complexa de servidor.

1. Faça o clone deste repositório ou baixe o arquivo `.zip`.
2. Extraia os arquivos em uma pasta no seu computador.
3. Dê um duplo clique no arquivo `index.html`.
4. O jogo abrirá no seu navegador padrão (Chrome, Edge, Firefox, Safari).
5. Clique em **Próxima Pergunta** para iniciar o jogo!

---

## ✏️ Como Customizar

### 1. Alterando as Perguntas (Banco de Dados)
Para trocar as perguntas, basta abrir o arquivo `script.js` e editar a variável `questoesJSON`. O formato utilizado é o JSON puro. 

* **Regra importante:** A propriedade `"respostaCorreta"` sempre começa do zero. Ou seja, `0 = Alternativa A`, `1 = Alternativa B`, `2 = Alternativa C`, `3 = Alternativa D`.

Exemplo de como adicionar uma nova pergunta:
\`\`\`javascript
{
    "pergunta": "Qual é o nome do criador deste jogo?",
    "alternativas": ["A) Lucas", "B) Breno", "C) João", "D) Marcos"],
    "respostaCorreta": 1
}
\`\`\`

### 2. Alterando os Personagens (Avatares)
Os avatares são gerados por um link de imagem no arquivo `index.html`. Para trocar o personagem de uma equipe, procure pela tag `<img>` com a classe `avatar` e mude o nome escrito no parâmetro `seed=` da URL.

Exemplo:
\`\`\`html
<img src="https://api.dicebear.com/9.x/lorelei/svg?seed=Mia" alt="Equipe">

<img src="https://api.dicebear.com/9.x/lorelei/svg?seed=Breno" alt="Equipe">
\`\`\`
*(Você pode testar qualquer nome e ele gerará um personagem único para aquela palavra!)*

---

## 👨‍💻 Autor

Criado por **Breno**.
