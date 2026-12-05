#! /usr/bin/env node
const fs = require('node:fs')
const path = require('node:path')
const { execSync } = require('node:child_process')

const aliases = `

function commit() {
  git add . -A

  if [[ -z "$1" ]]; then
    git commit
  else
    git commit -m "$*"
  fi
}

function aicommit() {
  git add . -A
  ai-commit
}

function amend() {
  git add . -A
  git commit --amend --no-edit
}

alias amendx="git commit --amend"
alias glog="git log --graph --abbrev-commit --decorate --format=format:'%C(bold blue)%h%C(reset) - %C(bold green)(%ar)%C(reset) %C(white)%s%C(reset) %C(dim white)- %an%C(reset)%C(bold yellow)%d%C(reset)' --all"
alias grc="git add . -A && git rebase --continue"
alias gpf="git push --force-with-lease"
alias gp="git push"
alias gpl="git pull"
alias gs="git status"
alias n="npm start"
alias t="npm test"
alias d="npm run dev"
alias b="npm run build"
alias w="npm run watch"
alias i="npm i"
alias l="npm run lint"
alias lt="npm run lint && npm run test"
alias lb="npm run lint && npm run build"
alias ltb="npm run lint && npm run test && npm run build"
alias conflicts="git diff --name-only --diff-filter=U --relative"
alias fps-on="/bin/launchctl setenv MTL_HUD_ENABLED 1"
alias fps-off="/bin/launchctl setenv MTL_HUD_ENABLED 0"
alias dw="npm run dev:web"
alias de="npm run dev:emulators"
alias ds="npm run dev:backend"
alias dx="npm run dev:stripe"
alias db="npm run dev:database"
alias dg="npm run dev:codegen"
alias ggr="git checkout master && git pull"
alias ggm="git checkout main && git pull"
alias ggd="git checkout dev && git pull"
alias ggs="git checkout staging && git pull"
`

const zshrcPath = path.resolve(process.env.HOME, '.zshrc')
const zshrc = fs.readFileSync(zshrcPath, 'utf8')

fs.writeFileSync(zshrcPath, zshrc + aliases)

execSync(`source ${zshrcPath}`, { shell: '/bin/zsh' })
execSync('npm i -g ai-commit', { shell: '/bin/zsh' })
