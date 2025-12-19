# 🚀 Instruções para Upload no GitHub

## Passo 1: Criar Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Faça login na sua conta
3. Clique no ícone `+` no canto superior direito
4. Selecione **"New repository"**

### Configurações do Repositório:
- **Nome**: `Shekel` ou `Planilha-Financeira`
- **Descrição**: `💰 Aplicação web para controle financeiro familiar (PWA)`
- **Público**: ✅ Sim (público)
- **Initialize with README**: ❌ Não (já temos um)
- **License**: MIT
- Clique em **"Create repository"**

## Passo 2: Adicionar Remote do GitHub

Após criar o repositório, você verá uma URL como:
```
https://github.com/SEU_USUARIO/Shekel.git
```

No terminal, execute:

```bash
cd "c:\Users\HP\Documents\Apps\Planilha financeira"
git remote add origin https://github.com/SEU_USUARIO/Shekel.git
git branch -M main
git push -u origin main
```

**Substitua `SEU_USUARIO` pelo seu nome de usuário no GitHub!**

## Passo 3: Fazer Upload (Push)

Se o código já foi commitado localmente:

```bash
git push -u origin main
```

## ✅ Pronto!

Seu repositório está no GitHub! Acesse:
```
https://github.com/SEU_USUARIO/Shekel
```

## 📋 Próximas Alterações

Quando fizer mudanças, use:

```bash
git add .
git commit -m "Descrição da mudança"
git push
```

## 🔗 Links Úteis

- [GitHub Guides](https://guides.github.com/)
- [Git Cheat Sheet](https://github.github.com/training-kit/)
- [GitHub Pages](https://pages.github.com/) - Para hospedar a app

## 💡 Dica: Hostear no GitHub Pages

1. Vá para as **Settings** do seu repositório
2. Procure por **"Pages"** no menu lateral
3. Em "Source", selecione **"Deploy from a branch"**
4. Escolha **"main"** branch
5. Salve

Sua app estará disponível em:
```
https://SEU_USUARIO.github.io/Shekel
```

Pronto! Agora qualquer um pode acessar sua aplicação online! 🎉
