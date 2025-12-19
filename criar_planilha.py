"""
Gerador de Planilha de Controle Financeiro - Shekel
Script para criar uma planilha Excel completa para controlar:
Gastos, Salários, Investimentos e Lazer
"""

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from datetime import datetime

def criar_planilha():
    """Cria a planilha de controle financeiro"""
    
    # Criar workbook
    wb = Workbook()
    wb.remove(wb.active)  # Remove a planilha padrão
    
    # Definir cores e estilos
    cor_header = PatternFill(start_color="1F4E78", end_color="1F4E78", fill_type="solid")
    cor_subheader = PatternFill(start_color="4472C4", end_color="4472C4", fill_type="solid")
    cor_total = PatternFill(start_color="D9E1F2", end_color="D9E1F2", fill_type="solid")
    cor_positivo = PatternFill(start_color="C6EFCE", end_color="C6EFCE", fill_type="solid")
    cor_negativo = PatternFill(start_color="FFC7CE", end_color="FFC7CE", fill_type="solid")
    
    fonte_header = Font(bold=True, color="FFFFFF", size=12)
    fonte_titulo = Font(bold=True, size=14, color="1F4E78")
    fonte_negrito = Font(bold=True)
    
    borda = Border(
        left=Side(style='thin'),
        right=Side(style='thin'),
        top=Side(style='thin'),
        bottom=Side(style='thin')
    )
    
    # Criar abas
    ws_dashboard = wb.create_sheet("Dashboard", 0)
    ws_salarios = wb.create_sheet("Salários", 1)
    ws_gastos = wb.create_sheet("Gastos", 2)
    ws_investimentos = wb.create_sheet("Investimentos", 3)
    ws_lazer = wb.create_sheet("Lazer", 4)
    ws_analise = wb.create_sheet("Análise", 5)
    ws_config = wb.create_sheet("Configurações", 6)
    
    # ==================== DASHBOARD ====================
    ws_dashboard.column_dimensions['A'].width = 25
    ws_dashboard.column_dimensions['B'].width = 20
    ws_dashboard.column_dimensions['C'].width = 25
    ws_dashboard.column_dimensions['D'].width = 20
    
    # Título
    ws_dashboard['A1'] = "DASHBOARD FINANCEIRO - SHEKEL"
    ws_dashboard['A1'].font = fonte_titulo
    ws_dashboard.merge_cells('A1:D1')
    ws_dashboard['A1'].alignment = Alignment(horizontal='center', vertical='center')
    
    ws_dashboard['A2'] = f"Data de Atualização: {datetime.now().strftime('%d/%m/%Y')}"
    ws_dashboard.merge_cells('A2:D2')
    
    # Indicadores principais
    linha = 4
    
    # Renda Total (Salários + Investimentos)
    ws_dashboard[f'A{linha}'] = "RENDA TOTAL"
    ws_dashboard[f'A{linha}'].fill = cor_subheader
    ws_dashboard[f'A{linha}'].font = fonte_header
    ws_dashboard[f'B{linha}'] = "=SUM(Salários!C:C)+SUM(Investimentos!D:D)"
    ws_dashboard[f'B{linha}'].fill = cor_positivo
    ws_dashboard[f'B{linha}'].font = fonte_negrito
    ws_dashboard[f'B{linha}'].number_format = 'R$ #,##0.00'
    
    linha += 2
    
    # Gastos Total
    ws_dashboard[f'A{linha}'] = "GASTOS TOTAIS"
    ws_dashboard[f'A{linha}'].fill = cor_subheader
    ws_dashboard[f'A{linha}'].font = fonte_header
    ws_dashboard[f'B{linha}'] = "=SUM(Gastos!D:D)"
    ws_dashboard[f'B{linha}'].fill = cor_negativo
    ws_dashboard[f'B{linha}'].font = fonte_negrito
    ws_dashboard[f'B{linha}'].number_format = 'R$ #,##0.00'
    
    linha += 2
    
    # Gastos em Lazer
    ws_dashboard[f'A{linha}'] = "GASTOS EM LAZER"
    ws_dashboard[f'A{linha}'].fill = cor_subheader
    ws_dashboard[f'A{linha}'].font = fonte_header
    ws_dashboard[f'B{linha}'] = "=SUM(Lazer!D:D)"
    ws_dashboard[f'B{linha}'].fill = cor_negativo
    ws_dashboard[f'B{linha}'].font = fonte_negrito
    ws_dashboard[f'B{linha}'].number_format = 'R$ #,##0.00'
    
    linha += 2
    
    # Saldo Total
    ws_dashboard[f'A{linha}'] = "SALDO TOTAL"
    ws_dashboard[f'A{linha}'].fill = cor_header
    ws_dashboard[f'A{linha}'].font = fonte_header
    ws_dashboard[f'B{linha}'] = f"=B4-B6-B8"
    ws_dashboard[f'B{linha}'].fill = cor_total
    ws_dashboard[f'B{linha}'].font = fonte_negrito
    ws_dashboard[f'B{linha}'].number_format = 'R$ #,##0.00'
    
    linha += 2
    
    # Percentual de Gastos
    ws_dashboard[f'A{linha}'] = "% GASTOS x RENDA"
    ws_dashboard[f'A{linha}'].fill = cor_subheader
    ws_dashboard[f'A{linha}'].font = fonte_header
    ws_dashboard[f'B{linha}'] = "=IF(B4=0,0,(B6/B4)*100)"
    ws_dashboard[f'B{linha}'].fill = cor_positivo
    ws_dashboard[f'B{linha}'].font = fonte_negrito
    ws_dashboard[f'B{linha}'].number_format = '0.00"%"'
    
    # Coluna C - Indicadores adicionais
    linha = 4
    
    ws_dashboard[f'C{linha}'] = "Total Salários"
    ws_dashboard[f'C{linha}'].fill = cor_subheader
    ws_dashboard[f'C{linha}'].font = fonte_header
    ws_dashboard[f'D{linha}'] = "=SUM(Salários!C:C)"
    ws_dashboard[f'D{linha}'].fill = cor_positivo
    ws_dashboard[f'D{linha}'].font = fonte_negrito
    ws_dashboard[f'D{linha}'].number_format = 'R$ #,##0.00'
    
    linha += 2
    
    ws_dashboard[f'C{linha}'] = "Total Investimentos"
    ws_dashboard[f'C{linha}'].fill = cor_subheader
    ws_dashboard[f'C{linha}'].font = fonte_header
    ws_dashboard[f'D{linha}'] = "=SUM(Investimentos!D:D)"
    ws_dashboard[f'D{linha}'].fill = cor_positivo
    ws_dashboard[f'D{linha}'].font = fonte_negrito
    ws_dashboard[f'D{linha}'].number_format = 'R$ #,##0.00'
    
    linha += 2
    
    ws_dashboard[f'C{linha}'] = "Total Lazer"
    ws_dashboard[f'C{linha}'].fill = cor_subheader
    ws_dashboard[f'C{linha}'].font = fonte_header
    ws_dashboard[f'D{linha}'] = "=SUM(Lazer!D:D)"
    ws_dashboard[f'D{linha}'].fill = cor_negativo
    ws_dashboard[f'D{linha}'].font = fonte_negrito
    ws_dashboard[f'D{linha}'].number_format = 'R$ #,##0.00'
    
    # ==================== SALÁRIOS ====================
    ws_salarios.column_dimensions['A'].width = 12
    ws_salarios.column_dimensions['B'].width = 25
    ws_salarios.column_dimensions['C'].width = 15
    ws_salarios.column_dimensions['D'].width = 18
    ws_salarios.column_dimensions['E'].width = 20
    
    # Cabeçalho
    headers_salario = ['Data', 'Fonte/Empresa', 'Valor', 'Tipo', 'Observações']
    for col, header in enumerate(headers_salario, 1):
        cell = ws_salarios.cell(row=1, column=col)
        cell.value = header
        cell.fill = cor_header
        cell.font = fonte_header
        cell.alignment = Alignment(horizontal='center', vertical='center')
        cell.border = borda
    
    # Adicionar linhas vazias para dados
    for row in range(2, 52):
        for col in range(1, 6):
            cell = ws_salarios.cell(row=row, column=col)
            cell.border = borda
            if col == 3:  # Coluna de valor
                cell.number_format = 'R$ #,##0.00'
            if col == 1:  # Coluna de data
                cell.number_format = 'dd/mm/yyyy'
    
    # ==================== GASTOS ====================
    ws_gastos.column_dimensions['A'].width = 12
    ws_gastos.column_dimensions['B'].width = 18
    ws_gastos.column_dimensions['C'].width = 20
    ws_gastos.column_dimensions['D'].width = 15
    ws_gastos.column_dimensions['E'].width = 25
    
    # Cabeçalho
    headers_gastos = ['Data', 'Categoria', 'Descrição', 'Valor', 'Observações']
    for col, header in enumerate(headers_gastos, 1):
        cell = ws_gastos.cell(row=1, column=col)
        cell.value = header
        cell.fill = cor_header
        cell.font = fonte_header
        cell.alignment = Alignment(horizontal='center', vertical='center')
        cell.border = borda
    
    # Categorias de gastos pré-preenchidas
    categorias_gastos = ['Alimentação', 'Transporte', 'Saúde', 'Educação', 
                         'Utilities', 'Moradia', 'Outros']
    
    # Adicionar linhas vazias para dados
    for row in range(2, 52):
        for col in range(1, 6):
            cell = ws_gastos.cell(row=row, column=col)
            cell.border = borda
            if col == 4:  # Coluna de valor
                cell.number_format = 'R$ #,##0.00'
            if col == 1:  # Coluna de data
                cell.number_format = 'dd/mm/yyyy'
    
    # ==================== INVESTIMENTOS ====================
    ws_investimentos.column_dimensions['A'].width = 12
    ws_investimentos.column_dimensions['B'].width = 20
    ws_investimentos.column_dimensions['C'].width = 15
    ws_investimentos.column_dimensions['D'].width = 15
    ws_investimentos.column_dimensions['E'].width = 20
    ws_investimentos.column_dimensions['F'].width = 15
    
    # Cabeçalho
    headers_invest = ['Data', 'Tipo', 'Descrição', 'Valor', 'Retorno', 'Status']
    for col, header in enumerate(headers_invest, 1):
        cell = ws_investimentos.cell(row=1, column=col)
        cell.value = header
        cell.fill = cor_header
        cell.font = fonte_header
        cell.alignment = Alignment(horizontal='center', vertical='center')
        cell.border = borda
    
    # Tipos de investimento pré-preenchidos
    tipos_invest = ['Ações', 'Renda Fixa', 'Fundos', 'Criptomoedas', 'Imóvel', 'Outros']
    
    # Adicionar linhas vazias para dados
    for row in range(2, 52):
        for col in range(1, 7):
            cell = ws_investimentos.cell(row=row, column=col)
            cell.border = borda
            if col in [4, 5]:  # Colunas de valor e retorno
                cell.number_format = 'R$ #,##0.00'
            if col == 1:  # Coluna de data
                cell.number_format = 'dd/mm/yyyy'
    
    # ==================== LAZER ====================
    ws_lazer.column_dimensions['A'].width = 12
    ws_lazer.column_dimensions['B'].width = 20
    ws_lazer.column_dimensions['C'].width = 20
    ws_lazer.column_dimensions['D'].width = 15
    ws_lazer.column_dimensions['E'].width = 25
    
    # Cabeçalho
    headers_lazer = ['Data', 'Categoria', 'Descrição', 'Valor', 'Observações']
    for col, header in enumerate(headers_lazer, 1):
        cell = ws_lazer.cell(row=1, column=col)
        cell.value = header
        cell.fill = cor_header
        cell.font = fonte_header
        cell.alignment = Alignment(horizontal='center', vertical='center')
        cell.border = borda
    
    # Categorias de lazer pré-preenchidas
    categorias_lazer = ['Cinema', 'Restaurante', 'Viagem', 'Esportes', 'Hobbies', 'Outro']
    
    # Adicionar linhas vazias para dados
    for row in range(2, 52):
        for col in range(1, 6):
            cell = ws_lazer.cell(row=row, column=col)
            cell.border = borda
            if col == 4:  # Coluna de valor
                cell.number_format = 'R$ #,##0.00'
            if col == 1:  # Coluna de data
                cell.number_format = 'dd/mm/yyyy'
    
    # ==================== ANÁLISE ====================
    ws_analise.column_dimensions['A'].width = 25
    ws_analise.column_dimensions['B'].width = 20
    ws_analise.column_dimensions['C'].width = 25
    ws_analise.column_dimensions['D'].width = 20
    
    # Título
    ws_analise['A1'] = "ANÁLISE FINANCEIRA"
    ws_analise['A1'].font = fonte_titulo
    ws_analise.merge_cells('A1:D1')
    ws_analise['A1'].alignment = Alignment(horizontal='center', vertical='center')
    
    # Análise por Categoria de Gastos
    linha = 3
    ws_analise[f'A{linha}'] = "GASTOS POR CATEGORIA"
    ws_analise[f'A{linha}'].font = fonte_negrito
    ws_analise[f'A{linha}'].fill = cor_subheader
    ws_analise[f'A{linha}'].font = fonte_header
    
    linha += 1
    for categoria in categorias_gastos:
        ws_analise[f'A{linha}'] = categoria
        ws_analise[f'B{linha}'] = f'=SUMIF(Gastos!B:B,"{categoria}",Gastos!D:D)'
        ws_analise[f'B{linha}'].number_format = 'R$ #,##0.00'
        linha += 1
    
    linha += 2
    
    # Análise de Investimentos
    ws_analise[f'A{linha}'] = "INVESTIMENTOS POR TIPO"
    ws_analise[f'A{linha}'].font = fonte_negrito
    ws_analise[f'A{linha}'].fill = cor_subheader
    ws_analise[f'A{linha}'].font = fonte_header
    
    linha += 1
    for tipo in tipos_invest:
        ws_analise[f'A{linha}'] = tipo
        ws_analise[f'B{linha}'] = f'=SUMIF(Investimentos!B:B,"{tipo}",Investimentos!D:D)'
        ws_analise[f'B{linha}'].number_format = 'R$ #,##0.00'
        linha += 1
    
    linha += 2
    
    # Análise de Lazer
    ws_analise[f'A{linha}'] = "LAZER POR CATEGORIA"
    ws_analise[f'A{linha}'].font = fonte_negrito
    ws_analise[f'A{linha}'].fill = cor_subheader
    ws_analise[f'A{linha}'].font = fonte_header
    
    linha += 1
    for categoria in categorias_lazer:
        ws_analise[f'A{linha}'] = categoria
        ws_analise[f'B{linha}'] = f'=SUMIF(Lazer!B:B,"{categoria}",Lazer!D:D)'
        ws_analise[f'B{linha}'].number_format = 'R$ #,##0.00'
        linha += 1
    
    # ==================== CONFIGURAÇÕES ====================
    ws_config['A1'] = "CONFIGURAÇÕES E INSTRUÇÕES"
    ws_config['A1'].font = fonte_titulo
    ws_config.merge_cells('A1:B1')
    
    linha = 3
    ws_config[f'A{linha}'] = "Moeda:"
    ws_config[f'B{linha}'] = "R$ (Real)"
    
    linha += 1
    ws_config[f'A{linha}'] = "Período:"
    ws_config[f'B{linha}'] = "Mensal"
    
    linha += 2
    ws_config[f'A{linha}'] = "INSTRUÇÕES DE USO"
    ws_config[f'A{linha}'].font = fonte_negrito
    ws_config[f'A{linha}'].fill = cor_subheader
    ws_config[f'A{linha}'].font = fonte_header
    
    linha += 1
    instrucoes = [
        "1. Preencha a aba 'Salários' com suas rendas",
        "2. Preencha a aba 'Gastos' com suas despesas",
        "3. Registre seus investimentos na aba 'Investimentos'",
        "4. Registre lazer e entretenimento na aba 'Lazer'",
        "5. O Dashboard atualiza automaticamente",
        "6. Acompanhe a análise na aba 'Análise'",
        "",
        "DICAS:",
        "- Categorias pré-definidas podem ser editadas",
        "- Use datas no formato DD/MM/YYYY",
        "- Valores devem ser números com ou sem decimais",
        "- O Dashboard mostra totalizações automáticas"
    ]
    
    for instrucao in instrucoes:
        ws_config[f'A{linha}'] = instrucao
        linha += 1
    
    # Salvar arquivo
    caminho_arquivo = r"c:\Users\HP\Documents\Apps\Planilha financeira\Planilha_Financeira_Shekel.xlsx"
    wb.save(caminho_arquivo)
    print(f"✅ Planilha criada com sucesso: {caminho_arquivo}")
    print("\n📊 Abas da planilha:")
    print("  - Dashboard: Visão geral com indicadores principais")
    print("  - Salários: Registro de fontes de renda")
    print("  - Gastos: Controle de despesas")
    print("  - Investimentos: Acompanhamento de investimentos")
    print("  - Lazer: Gastos com entretenimento e lazer")
    print("  - Análise: Relatórios financeiros automáticos")
    print("  - Configurações: Instruções e preferências")

if __name__ == "__main__":
    criar_planilha()
