#!/usr/bin/env bash
# Cria um repositório de treino e percorre o fluxo básico, branches e merge.
set -e

DIR="${1:-git-practice}"
rm -rf "$DIR" && mkdir "$DIR" && cd "$DIR"

step() { echo; echo "▶ $1"; }

step "1. Criando o repositório"
git init -q -b main
echo "<h1>Minha página</h1>" > index.html
git add index.html
git commit -q -m "feat: add home page"
git log --oneline

step "2. Criando a branch feat/footer"
git switch -q -c feat/footer
echo "<footer>Contato</footer>" >> index.html
git commit -q -am "feat(footer): add footer"
git log --oneline

step "3. Voltando para a main e fazendo o merge"
git switch -q main
git merge -q --no-ff feat/footer -m "Merge branch 'feat/footer'"
git log --oneline --graph

step "4. Desfazendo um commit com revert"
echo "<p>texto errado</p>" >> index.html
git commit -q -am "feat: add paragraph"
git revert --no-edit HEAD >/dev/null
git log --oneline

step "Pronto! Explore o repositório em: $(pwd)"
