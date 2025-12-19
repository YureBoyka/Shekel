# 💰 Shekel - Controle Financeiro Familiar

**Shekel** é uma aplicação web progressiva (PWA) completa para gerenciamento de finanças familiares. Funciona **100% offline** e salva todos os dados localmente no seu dispositivo.

## 🎯 Funcionalidades Principais

### 📊 Dashboard
- ✅ Indicadores em tempo real: Renda, Gastos, Lazer e Saldo
- ✅ Gráficos visuais de receitas e gastos
- ✅ Indicador de saúde financeira
- ✅ Distribuição de gastos por categoria

### 💰 Gerenciamento de Receitas
- ✅ Registrar salários e entradas
- ✅ Categorizar por tipo (Salário, Freelance, Bônus, Outro)
- ✅ Histórico completo com datas

### 💸 Rastreamento de Gastos
- ✅ Registrar gastos com descrição e categoria
- ✅ 14 categorias padrão (Alimentação, Moradia, Transporte, etc.)
- ✅ Análise visual por categoria

### 🏦 Investimentos
- ✅ Acompanhar investimentos e retornos
- ✅ Status dos investimentos (Ativo, Resgate, Finalizado)
- ✅ Análise de rentabilidade

### 🎮 Lazer
- ✅ Separar gastos com diversão
- ✅ Categorizar por tipo (Cinema, Restaurante, Viagem, etc.)

### 📋 Orçamento Familiar ⭐
- ✅ Planejar orçamentos por categoria
- ✅ Comparação automática: Planejado vs Realizado
- ✅ Barras de progresso com cores (Verde/Amarelo/Vermelho)
- ✅ Resumo geral de utilização
- ✅ 14 categorias disponíveis

### 🎯 Metas de Poupança
- ✅ Definir metas financeiras
- ✅ Acompanhar progresso em tempo real
- ✅ Múltiplas metas simultâneas

### 💱 Suporte a Múltiplas Moedas ⭐
Escolha entre 10 moedas:
- 🇧🇷 Real Brasileiro (BRL) - padrão
- 🇺🇸 Dólar Americano (USD)
- 🇪🇺 Euro (EUR)
- 🇬🇧 Libra Esterlina (GBP)
- 🇯🇵 Iene Japonês (JPY)
- 🇦🇺 Dólar Australiano (AUD)
- 🇨🇦 Dólar Canadense (CAD)
- 🇨🇭 Franco Suíço (CHF)
- 🇨🇳 Yuan Chinês (CNY)
- 🇮🇳 Rupia Indiana (INR)

### 📱 Funcionalidades PWA
- ✅ Instalável no celular e desktop
- ✅ Funciona offline completo
- ✅ Sincronização de dados automática
- ✅ Interface responsiva (mobile-first)
- ✅ Ícones e shortcuts personalizados

## 🚀 Como Usar

### Acessar Online
1. Acesse: `http://localhost:8000` (desenvolvimento local)
2. Ou clique em "Instalar" no seu navegador (PWA)

### Instalação Local

#### Requisitos
- Python 3.6+ (ou qualquer servidor HTTP)
- Navegador moderno (Chrome, Firefox, Edge, Safari)

#### Passos

1. **Clone o repositório**
```bash
git clone https://github.com/SEU_USUARIO/Shekel.git
cd "Shekel" ou "Planilha financeira"
```

2. **Inicie o servidor HTTP (via Python)**
```bash
python -m http.server 8000
```

3. **Abra no navegador**
```
http://localhost:8000
```

4. **Instale como PWA (Opcional)**
   - Chrome: Menu (⋮) → "Instalar Shekel"
   - Firefox: Clique no ícone no endereço
   - Safari: Compartilhar → "Adicionar à tela inicial"

## 💾 Gerenciamento de Dados

### Onde os dados são salvos?
- ✅ **localStorage** do navegador (seu dispositivo)
- ✅ Nenhum dado é enviado para servidores
- ✅ 100% seguro e privado

### Backup
1. Acesse ⚙️ **Configurações**
2. Clique em "🔄 Fazer Backup dos Dados"
3. Um arquivo `.json` será baixado

### Restaurar
1. Acesse ⚙️ **Configurações**
2. Em "📥 Restaurar Backup", selecione o arquivo `.json`
3. Seus dados serão importados

### Limpar Dados
1. Acesse ⚙️ **Configurações**
2. Clique em "🗑️ Limpar Todos os Dados"
3. Confirme para deletar tudo

## 🎨 Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Gráficos**: Chart.js
- **PWA**: Service Worker, Manifest
- **Storage**: LocalStorage (100% offline)
- **Design**: Mobile-first, Responsive

## 📁 Estrutura de Arquivos

```
Shekel/
├── index.html              # Interface principal (7 abas)
├── app.js                  # Lógica (~1100 linhas)
├── styles.css              # Estilos responsivos (~1100 linhas)
├── sw.js                   # Service Worker (offline)
├── manifest.json           # Configuração PWA
├── criar_planilha.py       # Gerador Excel (opcional)
├── requirements.txt        # Dependências
├── README.md               # Este arquivo
├── .gitignore              # Git config
└── .github/                # GitHub templates
```

## ✨ Destaques da Versão 1.0

### 🆕 Novo - Orçamento Familiar
- Cria automaticamente categorias baseado em seus gastos
- Mostra quanto você planejou vs quanto gastou
- Alerta visual quando ultrapassar o orçamento
- Resumo geral com saldo

### 🆕 Novo - Múltiplas Moedas
- Mude a moeda nas Configurações
- Toda a app se atualiza automaticamente
- Suporte a 10 moedas principais

### 🔧 Correções
- Modal fecha corretamente após salvar
- Dados persistem após recarregar página
- Interface mais intuitiva e clara

## 🛠️ Desenvolvimento

### Debug
- Abra DevTools (F12)
- Console mostra todas as ações
- Application → LocalStorage para ver dados

### Contribuindo
1. Fork o repositório
2. Crie uma branch (`git checkout -b feature/Nova-Feature`)
3. Commit suas mudanças (`git commit -m 'Add Nova-Feature'`)
4. Push (`git push origin feature/Nova-Feature`)
5. Abra um Pull Request

## 📝 Licença

MIT License - Veja arquivo LICENSE para mais detalhes

## 🙏 Créditos

**Desenvolvido para**: Prosperidade Financeira Familiar  
**Framework**: PWA Vanilla JavaScript  
**Gráficos**: Chart.js  
**Inspiração**: Gestão financeira inteligente

## 📞 Suporte

Dúvidas? Abra uma [Issue](https://github.com/SEU_USUARIO/Shekel/issues)

---

**Versão**: 1.0.0  
**Última atualização**: Dezembro 2025  
**Status**: ✅ Produção

### 🚀 Roadmap Futuro
- [ ] Relatórios PDF avançados
- [ ] Sincronização entre dispositivos (cloud)
- [ ] App nativa iOS/Android
- [ ] Previsões com Machine Learning
- [ ] Integração com bancos
- [ ] Modo escuro (dark mode)
- Resumo de economia
- Percentual de progresso em tempo real

## 📋 Abas da Aplicação (7 abas)

### 1. **Dashboard** 
Visão geral financeira com indicadores principais:
- Renda Total (Salários + Investimentos)
- Gastos Totais
- Gastos em Lazer
- Saldo Total
- % Gastos x Renda
- Gráficos em tempo real

### 2. **Salários**
Registro de todas as fontes de renda:
- Data
- Fonte/Empresa
- Valor
- Tipo (Salário, Freelance, Bônus, etc)

### 3. **Gastos**
Controle de despesas com categorias pré-definidas:
- Data
- Categoria (Alimentação, Transporte, Saúde, Educação, Utilities, Moradia, Outros)
- Descrição
- Valor

### 4. **Investimentos**
Acompanhamento de aplicações financeiras:
- Data
- Tipo (Ações, Renda Fixa, Fundos, Criptomoedas, Imóvel, Outros)
- Descrição
- Valor Investido
- Retorno
- Status

### 5. **Lazer**
Controle de gastos com entretenimento:
- Data
- Categoria (Cinema, Restaurante, Viagem, Esportes, Hobbies, Outro)
- Descrição
- Valor

### 6. **Planejamento**
Metas de poupança e planejamento familiar:
- Metas de poupança com progresso
- Resumo de economia
- Percentual de atingimento de metas

### 7. **Configurações**
Instruções e preferências de uso

## 🚀 Como Usar

### No Computador
1. Abra o arquivo `index.html` no navegador
2. Ou hospede os arquivos em um servidor web
3. A aplicação funcionará perfeitamente offline

### No Celular
1. Abra `index.html` no navegador do seu celular
2. Clique em "Instalar" ou "Adicionar à tela inicial"
3. A app aparecerá como um ícone nativo no seu celular
4. Funciona exatamente como um app normal, offline e online

### Primeira Vez
1. Clique em "+ Adicionar" em qualquer seção
2. Preencha os dados (Data, Valor, Categoria, etc)
3. Clique em "💾 Salvar"
4. Os dados são salvos automaticamente no dispositivo

### Sincronizar/Backup
- Clique no botão 🔄 no topo para fazer backup dos dados
- Um arquivo JSON será baixado com todos os seus dados
- Você pode restaurar estes dados em qualquer dispositivo

## � Dicas Importantes

- ✨ As categorias pré-definidas podem ser editadas livremente
- 📱 Você pode adicionar mais linhas em qualquer aba
- 🎨 As fórmulas no Dashboard são automáticas e atualizáveis
- 💹 O Dashboard captura todos os dados inseridos
- 📊 A aba Análise faz cálculos automáticos por categoria

## � Indicadores no Dashboard

- **Renda Total**: Sum(Salários) + Sum(Investimentos)
- **Gastos Totais**: Sum(Gastos)
- **Gastos em Lazer**: Sum(Lazer)
- **Saldo Total**: Renda - Gastos - Lazer
- **% Gastos x Renda**: (Gastos / Renda) × 100

## 💻 Requisitos

- Python 3.7+
- openpyxl 3.1.5+
- Microsoft Excel, LibreOffice Calc ou Google Sheets

## 📝 Estrutura de Categorias

### Categorias de Gastos
- Alimentação
- Transporte
- Saúde
- Educação
- Utilities (água, luz, internet)
- Moradia
- Outros

### Tipos de Investimento
- Ações
- Renda Fixa
- Fundos
- Criptomoedas
- Imóvel
- Outros

### Categorias de Lazer
- Cinema
- Restaurante
- Viagem
- Esportes
- Hobbies
- Outro

---

**Desenvolvido para fortalecer seu controle financeiro! 💪**
