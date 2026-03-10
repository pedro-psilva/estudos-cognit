# Configuração - config global

git config --global user.name "Pedro Paulo"

git config --global user.email "pedro.paulo@iebtinnovation.com"

# Configuraar editor global (vim por padrão)

git config --global core.editor vim

# Consultar valores, como email e user 

git config user.name

git config user.email

# Criar pasta do projeto

mkdir estudos-cognit (cria)

cd estudos-cognit (seleciona)

git init (inicia o respositório e monitora as mudanças)

ls -la (lista todos os diretórios)

abrindo o diretório git (cd .git/), há pastas contendo configuração do repositório, branch padrão, branchs existentes, descrição, hooks e outros

# Ciclo de vida dos status dos Arquivos  

untracked, unmodified, modified, staged

untracked: desconhecido pelo git
unmodified: existe no git, mas sem modificações
modified: arquivo existente modificado
staged: arquivo existente modificado e adicionado para ser levado quando a versão for fechada

# Comandos

git status (verifica o status, retornando o status dos arquivos, branch atual)

git add (adiciona o arquivo - staged)

git commit -m "message" (salva para o repositório remoto)

git log (mostra os logs, com informações, de autor, date, podendo ser adicionado outras coisas como filtro --author="Pedro Paulo", --decorate, --graph)

git shortlog (mostra em ordem alfabetica os autores, quantos commits e quais commits fizeram, podendo ser filtrado também)

git show (com o git log é possível obter uma hask e com o git show hash é possível ver o que foi feito no commit de forma detalhada)

git diff (mostra as diferenças entre dois pontos no repositório)

git reset (-- soft, as moficiações dos commits revertidos permanencem na staging area, prontas para um novo commit; --mixed, as modificações dos commits revertidos são movidos para o Working Directory, necessario git add para incluílas, -- hard, descarte definitivo de todas as alterações e exclusão das modificações presentes nos commits revertidos)

git clone <url> (clona um repositório remoto)

git remote add origin <url> (associa o repositório local com o remoto)

git remove -v (lista as urls dos repositórios remotos)

git push -u origin <branch> (envia os commits locais para o repositório remoto)

git pull (busca e mescla as alterações do repositório remoto)

git fetch (busca alterações do repositório remoto sem alterar o diretório de trabalho)

# Trabalhando com Branchs

git branch (lista todas as branchs locais)

git branch <nome-da-branch> (cria uma nova branch)

git checkout <nome-da-branch> (muda para a branch especifica)

git checkout -b <nome-da-branch> (cria e muda para a nova branch)

git merge <nome-da-branch> (mescla a branch especificada à branch atual)

git branch -d <nome-da-branch> (exclui a branch especificada)

# Trabalhando com alterações temporárias (Stash)

git stash (guarda as alterações temporariamente)

git stash list (lista as alterações guardadas no stash)

git statsh pop (aplica e remove a alteração mais recente do stash)

git stash drop (descarta a alteração mais recente do stash)

# Outros

git rm <nome-do-arquivo> (remove o arquivo do diretório de trabalho e da staging area)

git mv <nome-antigo> <nome-novo> (renomeia um arquivo ou diretório)

git restore <nome-do-arquivo> (descarta modiciações não staged de um arquivo)