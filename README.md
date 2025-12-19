# 💰 Shekel - Controle Financeiro Familiar

Uma aplicação web profissional, progressiva (PWA) e responsiva para controle financeiro familiar. Funciona em celular, tablet e computador com sincronização automática de dados locais.

## ✨ Características Principais

- ✅ **Funciona Offline**: Salva dados localmente no dispositivo
- ✅ **Responsivo**: Perfeito para celular, tablet e desktop
- ✅ **Instalável**: Instale como aplicativo nativo (PWA)
- ✅ **Sincronização Automática**: Dados sempre atualizados
- ✅ **Backup Automático**: Exporte seus dados em qualquer momento
- ✅ **Interface Profissional**: Design moderno e intuitivo
- ✅ **Sem Servidor**: Seus dados ficam no seu dispositivo

## 🎯 Funcionalidades

### 📊 Dashboard
- Indicadores em tempo real (Renda, Gastos, Lazer, Saldo)
- Gráficos de receita vs gastos
- Distribuição de gastos por categoria
- Análise de saúde financeira
- Filtro por período

### 💼 Salários
- Registro de múltiplas fontes de renda
- Diferenciação por tipo (Salário, Freelance, Bônus)
- Data e empresa/fonte
- Cálculo automático total

### 💸 Gastos
- 7 categorias pré-definidas (Alimentação, Transporte, Saúde, Educação, Utilities, Moradia, Outros)
- Descrição detalhada
- Análise automática por categoria
- Edição e exclusão rápida

### 📈 Investimentos
- 6 tipos de investimentos (Ações, Renda Fixa, Fundos, Cripto, Imóvel, Outros)
- Acompanhamento de valor e retorno
- Status do investimento
- Impacto na renda total

### 🎮 Lazer
- Controle de gastos com entretenimento
- 6 categorias (Cinema, Restaurante, Viagem, Esportes, Hobbies, Outro)
- Separado dos gastos obrigatórios
- Análise de distribuição

### 🎯 Planejamento Familiar
- Metas de poupança com acompanhamento de progresso
- Orçamento familiar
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
