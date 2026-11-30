# Website-main

**Como foi feito o setup, nunca trabalhes diretamente na main, pois é a versão oficial do site e está protegida (ou seja, não consegues fazer um push para esta). Trabalha numa branch e depois pede uma revisão através de um PR (Pull-request)**

Quem faz o quê:

- **Juniors** (`Website-Juniors`): escrevem código, criam branches e abrem PRs.
- **Seniors** (`Website-Seniors`): revêem os PRs, pedem alterações se for preciso e fazem o merge.

--- 

## Antes de começar (só uma vez)

1. Cria uma conta no [GitHub](https://github.com) e envia o teu username a um dos seniors.
2. **Aceita o convite** para a organização (chega por email e fica também em https://github.com/notifications).
3. Instala o [Git](https://git-scm.com/downloads).
4. Configura o teu nome e email no Git (usa o mesmo email da tua conta GitHub):

```No terminal do VSCODE (ou outro)
git config --global user.name "O Teu Nome"
git config --global user.email "o.teu.email@exemplo.com"
```

5. Clona o repositório (isto descarrega o projeto para o teu computador):

```No terminal do VSCODE (ou outro)
git clone https://github.com/Nucleo-de-Engenharia-Aeroespacial-FEUP/Website-main.git
cd Website-main
```

> Se o Git pedir a password, o GitHub já não aceita a password normal. Usa o [GitHub Desktop](https://desktop.github.com) ou segue [este guia de autenticação](https://docs.github.com/pt/authentication).

---

## Fluxo de trabalho (sempre que fizeres uma alteração)

### Passo 1: Atualiza a `main` local

Faz isto **sempre** antes de começares, para partires da versão mais recente:

```No terminal do VSCODE (ou outro)
git checkout main
git pull origin main
```

### Passo 2: Cria o teu branch

Dá-lhe um nome curto que diga o que vais fazer, sem espaços:

```No terminal do VSCODE (ou outro)
git checkout -b feature/nome-curto
```

Exemplos de nomes: `feature/pagina-contactos`, `fix/botao-menu`, `docs/atualizar-readme`.

Para confirmares que estás no branch certo:

```No terminal do VSCODE (ou outro)
git branch
```

O branch com `*` é aquele onde estás. **Não deve ser a `main`.**

### Passo 3: Faz as tuas alterações

Edita os ficheiros normalmente no teu editor de código. Testa localmente e confirma que o site continua a funcionar.

### Passo 4: Guarda as alterações (commit)

Vê o que mudou:

```No terminal do VSCODE (ou outro)
git status
```

Adiciona as alterações e cria o commit com uma mensagem clara:

```No terminal do VSCODE (ou outro)
git add .
git commit -m "Adiciona página de contactos"
```

Boas mensagens de commit dizem o que foi feito. Evita mensagens como `asdf`, `alterações` ou `fix`.

### Passo 5: Envia o branch para o GitHub (push)

Da primeira vez que enviares um branch:

```No terminal do VSCODE (ou outro)
git push -u origin feature/nome-curto
```

(Usa o nome exato do teu branch.) Nas vezes seguintes, no mesmo branch, basta:

```No terminal do VSCODE (ou outro)
git push
```

### Passo 6: Abre um Pull Request

1. Vai a https://github.com/Nucleo-de-Engenharia-Aeroespacial-FEUP/Website-main
2. Vai aparecer uma faixa amarela com o botão **Compare & pull request**. Clica nele.
   (Se não aparecer: separador **Pull requests → New pull request** e escolhe o teu branch.)
3. Confirma que o PR é para a **`main`** (`base: main`).
4. Preenche o modelo que aparece: o que fizeste, como testaste, e adiciona capturas de ecrã se mudaste algo visual.
5. Clica em **Create pull request**.

### Passo 7: Espera pela revisão

Um senior vai rever o teu PR. Podem acontecer duas coisas:

- **Aprovado:** um senior faz o merge. 
- **Pedidos de alterações:** lê os comentários, faz as correções no teu computador e repete os passos 4 e 5 (`git add .`, `git commit`, `git push`). O PR atualiza-se sozinho. **Não precisas de abrir um PR novo.**

### Passo 8: Limpeza (depois do merge)

```No terminal do VSCODE (ou outro)
git checkout main
git pull origin main
git branch -d feature/nome-curto
```

E já podes começar outra tarefa no Passo 1.

---

## Problemas comuns

**"Estou na `main` e já fiz alterações!"**
Não faças commit. Cria o branch agora, as alterações vão contigo:

```No terminal do VSCODE (ou outro)
git checkout -b feature/nome-curto
```

**"O push foi rejeitado" / "protected branch".**
Estás a tentar fazer push para a `main`. Muda para um branch (ver acima).

**"O meu PR tem conflitos."**
Significa que a `main` mudou entretanto. Corre:

```No terminal do VSCODE (ou outro)
git checkout main
git pull origin main
git checkout feature/nome-curto
git merge main
```

Se houver conflitos, o Git marca os ficheiros afetados.
