# 📤 Instruções para Upload no GitHub

## Pré-requisito
Você já criou o repositório `Shekel` no GitHub. Agora siga os passos:

## Passo 1: Substituir o usuário do GitHub

Abra o PowerShell e execute os comandos abaixo **SUBSTITUINDO `seu_usuario_github`** pelo seu usuário real:

```powershell
cd "c:\Users\HP\Documents\Apps\Planilha financeira"

# Remover remote antigo
git remote remove origin

# Adicionar novo remote (SUBSTITUA seu_usuario_github pelo seu usuário GitHub!)
git remote add origin https://github.com/SEU_USUARIO_GITHUB/Shekel.git

# Verificar se está correto
git remote -v
```

## Passo 2: Fazer o Push

```powershell
# Fazer branch main
git branch -M main

# Fazer push (pode pedir autenticação do GitHub)
git push -u origin main
```

## Passo 3: Autenticação (se necessário)

Se aparecer um prompt pedindo:
- **Usuário**: Seu usuário GitHub
- **Senha**: Use um **Personal Access Token** em vez de senha
  - Acesse: https://github.com/settings/tokens
  - Crie um novo token com permissão `repo`
  - Cole o token como senha

## ✅ Depois de Fazer Push

O repositório estará em: `https://github.com/SEU_USUARIO_GITHUB/Shekel`

## 📝 Arquivos que Serão Enviados

```
✅ index.html           - Interface principal PWA
✅ app.js              - Lógica da aplicação (1183 linhas)
✅ styles.css          - Estilos CSS (1350+ linhas)
✅ sw.js               - Service Worker (offline)
✅ manifest.json       - Configuração PWA
✅ icon.svg            - Ícone SVG referência
✅ generate_icons.py   - Script para gerar ícones PNG
✅ requirements.txt    - Dependências Python
✅ criar_planilha.py   - Script da planilha Excel
✅ README.md           - Documentação completa
✅ GITHUB_SETUP.md     - Instruções de setup
```

## 🎯 Commits que Serão Enviados

```
1. initial: Estrutura inicial do projeto
2. feat: Adicionar PWA e Dashboard
3. feat: Adicionar CSS para modal iOS
```

---

**Pronto! Seu app Shekel estará no GitHub! 🚀**
