// ===== Shekel - Controle Financeiro Familiar =====
// Aplicação com dados salvos localmente no dispositivo

class ShekelApp {
    constructor() {
        this.data = this.loadData();
        this.currentTab = 'dashboard';
        this.moedas = {
            'BRL': { simbolo: 'R$', locale: 'pt-BR', nome: 'Real Brasileiro' },
            'USD': { simbolo: '$', locale: 'en-US', nome: 'Dólar Americano' },
            'EUR': { simbolo: '€', locale: 'pt-BR', nome: 'Euro' },
            'GBP': { simbolo: '£', locale: 'en-GB', nome: 'Libra Esterlina' },
            'JPY': { simbolo: '¥', locale: 'ja-JP', nome: 'Iene Japonês' },
            'AUD': { simbolo: 'A$', locale: 'en-AU', nome: 'Dólar Australiano' },
            'CAD': { simbolo: 'C$', locale: 'en-CA', nome: 'Dólar Canadense' },
            'CHF': { simbolo: 'CHF', locale: 'fr-CH', nome: 'Franco Suíço' },
            'CNY': { simbolo: '¥', locale: 'zh-CN', nome: 'Yuan Chinês' },
            'INR': { simbolo: '₹', locale: 'en-IN', nome: 'Rupia Indiana' }
        };
        this.moedaAtual = this.carregarMoeda() || 'BRL';
        this.init();
    }

    // Inicialização da app
    init() {
        this.setupEventListeners();
        this.setupPWA();
        this.carregarDadosUsuario();
        // Carregar moeda selecionada no select
        const moedaSelect = document.getElementById('moedaSelect');
        if (moedaSelect) {
            moedaSelect.value = this.moedaAtual;
        }
        this.renderDashboard();
    }

    // ===== Gerenciamento de Dados =====
    loadData() {
        const saved = localStorage.getItem('shekel_data');
        return saved ? JSON.parse(saved) : {
            salarios: [],
            gastos: [],
            investimentos: [],
            lazer: [],
            metas: [],
            orcamentos: []
        };
    }

    saveData() {
        localStorage.setItem('shekel_data', JSON.stringify(this.data));
        this.showToast('✅ Dados salvos automaticamente', 'success');
    }

    // ===== PWA - Instalação =====
    setupPWA() {
        // Detectar se pode instalar
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPrompt = e;
            this.showInstallButton();
        });

        // Detectar se foi instalado
        window.addEventListener('appinstalled', () => {
            this.showToast('✅ App instalado com sucesso!', 'success');
            this.deferredPrompt = null;
        });

        // Detectar plataforma
        this.checkPlatform();
    }

    checkPlatform() {
        const ua = navigator.userAgent;
        this.isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
        this.isAndroid = /Android/.test(ua);
        this.isWindows = /Windows/.test(ua);
        this.isMobile = this.isIOS || this.isAndroid || /Mobile|Android/.test(ua);
    }

    showInstallButton() {
        const installBtn = document.getElementById('installBtn');
        if (installBtn) {
            installBtn.style.display = 'block';
            installBtn.addEventListener('click', () => this.installApp());
        }
    }

    installApp() {
        if (this.isIOS) {
            this.showIOSInstructions();
        } else if (this.deferredPrompt) {
            this.deferredPrompt.prompt();
            this.deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    this.showToast('✅ Processo de instalação iniciado!', 'success');
                }
                this.deferredPrompt = null;
            });
        }
    }

    showIOSInstructions() {
        const instructionsModal = document.getElementById('iosInstructionsModal');
        if (instructionsModal) {
            instructionsModal.classList.add('show');
        } else {
            // Se modal não existir, mostrar um alert
            alert(`📱 INSTALAR NO iPhone/iPad:

1. Abra este app no Safari
2. Toque no ícone de Compartilhamento (flecha para cima em uma caixa)
3. Role para baixo e toque em "Adicionar à Tela Inicial"
4. Toque em "Adicionar"
5. Pronto! O app aparecerá na sua tela inicial

Agora você pode usar Shekel offline e como um app nativo! 🎉`);
        }
    }

    closeIOSInstructions() {
        const instructionsModal = document.getElementById('iosInstructionsModal');
        if (instructionsModal) {
            instructionsModal.classList.remove('show');
        }
    }

    // ===== Event Listeners =====
    setupEventListeners() {
        // Navegação de abas
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => this.switchTab(e.target.closest('.nav-tab')));
        });

        // Botões de adicionar
        document.getElementById('addSalarioBtn')?.addEventListener('click', () => this.openAddModal('salario'));
        document.getElementById('addGastoBtn')?.addEventListener('click', () => this.openAddModal('gasto'));
        document.getElementById('addInvestimentoBtn')?.addEventListener('click', () => this.openAddModal('investimento'));
        document.getElementById('addLazerBtn')?.addEventListener('click', () => this.openAddModal('lazer'));
        document.getElementById('addMetaBtn')?.addEventListener('click', () => this.openAddModal('meta'));

        // Filtro de mês
        document.getElementById('monthFilter')?.addEventListener('change', () => this.renderDashboard());

        // Modal
        document.querySelector('.modal-close')?.addEventListener('click', () => this.closeModal());
        document.getElementById('modal')?.addEventListener('click', (e) => {
            if (e.target.id === 'modal') this.closeModal();
        });

        // Botões do header
        document.getElementById('syncBtn')?.addEventListener('click', () => this.syncData());
        document.getElementById('settingsBtn')?.addEventListener('click', () => this.openSettings());
    }

    switchTab(tabElement) {
        // Remove active de todas as abas
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

        // Adiciona active à aba clicada
        tabElement.classList.add('active');
        const tabName = tabElement.dataset.tab;
        this.currentTab = tabName;
        document.getElementById(tabName).classList.add('active');

        // Renderiza conteúdo específico
        this.renderTabContent(tabName);
    }

    renderTabContent(tabName) {
        switch (tabName) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'salarios':
                this.renderSalarios();
                break;
            case 'gastos':
                this.renderGastos();
                break;
            case 'investimentos':
                this.renderInvestimentos();
                break;
            case 'lazer':
                this.renderLazer();
                break;
            case 'planejamento':
                this.renderPlanejamento();
                break;
        }
    }

    // ===== Dashboard =====
    renderDashboard() {
        const renda = this.calcularRenda();
        const gastos = this.calcularGastos();
        const lazer = this.calcularLazer();
        const saldo = renda - gastos - lazer;
        const percentualGastos = renda > 0 ? ((gastos / renda) * 100).toFixed(1) : 0;

        // Atualizar indicadores
        document.getElementById('indicatorRenda').textContent = this.formatCurrency(renda);
        document.getElementById('indicatorGastos').textContent = this.formatCurrency(gastos);
        document.getElementById('indicatorLazer').textContent = this.formatCurrency(lazer);
        document.getElementById('indicatorSaldo').textContent = this.formatCurrency(saldo);
        document.getElementById('percentualGastos').textContent = percentualGastos + '%';
        document.getElementById('economia').textContent = this.formatCurrency(Math.max(0, saldo));
        document.getElementById('saude').textContent = this.calcularSaudeFinanceira(percentualGastos);

        // Renderizar gráficos
        this.renderCharts(renda, gastos, lazer);
    }

    renderCharts(renda, gastos, lazer) {
        const ctx1 = document.getElementById('chartReceitaGastos')?.getContext('2d');
        const ctx2 = document.getElementById('chartDistribuicao')?.getContext('2d');

        if (ctx1) {
            new Chart(ctx1, {
                type: 'bar',
                data: {
                    labels: ['Renda', 'Gastos', 'Lazer'],
                    datasets: [{
                        label: 'Valores (R$)',
                        data: [renda, gastos, lazer],
                        backgroundColor: ['#27AE60', '#E74C3C', '#F39C12'],
                        borderRadius: 8,
                        borderSkipped: false
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: { beginAtZero: true }
                    }
                }
            });
        }

        if (ctx2) {
            const gastoPorCategoria = this.agruparGastosPorCategoria();
            new Chart(ctx2, {
                type: 'doughnut',
                data: {
                    labels: Object.keys(gastoPorCategoria),
                    datasets: [{
                        data: Object.values(gastoPorCategoria),
                        backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE']
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true
                }
            });
        }
    }

    // ===== Cálculos =====
    calcularRenda() {
        const salarios = this.data.salarios.reduce((sum, s) => sum + (s.valor || 0), 0);
        const investimentos = this.data.investimentos.reduce((sum, i) => sum + (i.retorno || 0), 0);
        return salarios + investimentos;
    }

    calcularGastos() {
        return this.data.gastos.reduce((sum, g) => sum + (g.valor || 0), 0);
    }

    calcularLazer() {
        return this.data.lazer.reduce((sum, l) => sum + (l.valor || 0), 0);
    }

    agruparGastosPorCategoria() {
        const agrupado = {};
        this.data.gastos.forEach(gasto => {
            agrupado[gasto.categoria] = (agrupado[gasto.categoria] || 0) + gasto.valor;
        });
        return agrupado;
    }

    calcularSaudeFinanceira(percentual) {
        if (percentual > 80) return '❌ Crítico';
        if (percentual > 60) return '⚠️ Atenção';
        if (percentual > 40) return '✅ Bom';
        return '🟢 Excelente';
    }

    // ===== Renderização de Listas =====
    renderSalarios() {
        const container = document.getElementById('salariosList');
        container.innerHTML = '';

        if (this.data.salarios.length === 0) {
            container.innerHTML = '<div class="empty-state">Nenhum salário registrado</div>';
            return;
        }

        this.data.salarios.forEach((salario, index) => {
            container.innerHTML += `
                <div class="item-card">
                    <div class="item-info">
                        <div class="item-title">${salario.empresa}</div>
                        <div class="item-details">
                            <div class="item-detail">📅 ${salario.data}</div>
                            <div class="item-detail">${salario.tipo}</div>
                        </div>
                    </div>
                    <div class="item-value">${this.formatCurrency(salario.valor)}</div>
                    <div class="item-actions">
                        <button class="btn-edit" onclick="app.editarItem('salario', ${index})">✎</button>
                        <button class="btn-delete" onclick="app.deletarItem('salario', ${index})">🗑</button>
                    </div>
                </div>
            `;
        });
    }

    renderGastos() {
        const container = document.getElementById('gastosList');
        container.innerHTML = '';

        if (this.data.gastos.length === 0) {
            container.innerHTML = '<div class="empty-state">Nenhum gasto registrado</div>';
            return;
        }

        this.data.gastos.forEach((gasto, index) => {
            container.innerHTML += `
                <div class="item-card">
                    <div class="item-info">
                        <div class="item-title">${gasto.descricao}</div>
                        <div class="item-details">
                            <div class="item-detail">📅 ${gasto.data}</div>
                            <div class="item-detail">🏷️ ${gasto.categoria}</div>
                        </div>
                    </div>
                    <div class="item-value">${this.formatCurrency(gasto.valor)}</div>
                    <div class="item-actions">
                        <button class="btn-edit" onclick="app.editarItem('gasto', ${index})">✎</button>
                        <button class="btn-delete" onclick="app.deletarItem('gasto', ${index})">🗑</button>
                    </div>
                </div>
            `;
        });
    }

    renderInvestimentos() {
        const container = document.getElementById('investimentosList');
        container.innerHTML = '';

        if (this.data.investimentos.length === 0) {
            container.innerHTML = '<div class="empty-state">Nenhum investimento registrado</div>';
            return;
        }

        this.data.investimentos.forEach((inv, index) => {
            container.innerHTML += `
                <div class="item-card">
                    <div class="item-info">
                        <div class="item-title">${inv.descricao}</div>
                        <div class="item-details">
                            <div class="item-detail">📅 ${inv.data}</div>
                            <div class="item-detail">💼 ${inv.tipo}</div>
                            <div class="item-detail">Status: ${inv.status}</div>
                        </div>
                    </div>
                    <div class="item-value">${this.formatCurrency(inv.valor)}</div>
                    <div class="item-actions">
                        <button class="btn-edit" onclick="app.editarItem('investimento', ${index})">✎</button>
                        <button class="btn-delete" onclick="app.deletarItem('investimento', ${index})">🗑</button>
                    </div>
                </div>
            `;
        });
    }

    renderLazer() {
        const container = document.getElementById('lazerList');
        container.innerHTML = '';

        if (this.data.lazer.length === 0) {
            container.innerHTML = '<div class="empty-state">Nenhum gasto com lazer registrado</div>';
            return;
        }

        this.data.lazer.forEach((lazer, index) => {
            container.innerHTML += `
                <div class="item-card">
                    <div class="item-info">
                        <div class="item-title">${lazer.descricao}</div>
                        <div class="item-details">
                            <div class="item-detail">📅 ${lazer.data}</div>
                            <div class="item-detail">🎮 ${lazer.categoria}</div>
                        </div>
                    </div>
                    <div class="item-value">${this.formatCurrency(lazer.valor)}</div>
                    <div class="item-actions">
                        <button class="btn-edit" onclick="app.editarItem('lazer', ${index})">✎</button>
                        <button class="btn-delete" onclick="app.deletarItem('lazer', ${index})">🗑</button>
                    </div>
                </div>
            `;
        });
    }

    renderPlanejamento() {
        // ===== SEÇÃO DE ORÇAMENTO FAMILIAR =====
        const orcamentoContainer = document.getElementById('orcamentoList');
        
        if (orcamentoContainer) {
            orcamentoContainer.innerHTML = '';

            if (this.data.orcamentos.length === 0) {
                orcamentoContainer.innerHTML = `
                    <div class="empty-state">
                        <p>Nenhum orçamento configurado</p>
                        <button class="btn-primary" onclick="app.openAddOrcamento()">+ Adicionar Orçamento</button>
                    </div>
                `;
            } else {
                let totalOrcamentado = 0;
                let totalGasto = 0;

                this.data.orcamentos.forEach((orcamento, index) => {
                    // Calcular total gasto nesta categoria
                    const gastosCat = this.data.gastos.filter(g => g.categoria === orcamento.categoria);
                    const totalCat = gastosCat.reduce((sum, g) => sum + (g.valor || 0), 0);
                    
                    totalOrcamentado += orcamento.valorPlanejado;
                    totalGasto += totalCat;

                    const percentualUso = orcamento.valorPlanejado > 0 
                        ? (totalCat / orcamento.valorPlanejado) * 100 
                        : 0;
                    
                    const status = percentualUso > 100 ? 'acima' : percentualUso > 80 ? 'aviso' : 'ok';
                    const diferenca = totalCat - orcamento.valorPlanejado;
                    const sinaldif = diferenca > 0 ? '+' : '';

                    orcamentoContainer.innerHTML += `
                        <div class="orcamento-card orcamento-${status}">
                            <div class="orcamento-header">
                                <div class="orcamento-categoria">${orcamento.categoria}</div>
                                <div class="orcamento-actions">
                                    <button class="btn-edit" onclick="app.editarOrcamento(${index})">✎</button>
                                    <button class="btn-delete" onclick="app.deletarOrcamento(${index})">🗑</button>
                                </div>
                            </div>
                            
                            <div class="orcamento-info">
                                <div class="info-row">
                                    <span class="label">Planejado:</span>
                                    <span class="value">${this.formatCurrency(orcamento.valorPlanejado)}</span>
                                </div>
                                <div class="info-row">
                                    <span class="label">Gasto:</span>
                                    <span class="value">${this.formatCurrency(totalCat)}</span>
                                </div>
                                <div class="info-row">
                                    <span class="label">Diferença:</span>
                                    <span class="value ${diferenca > 0 ? 'negativo' : 'positivo'}">${sinaldif}${this.formatCurrency(Math.abs(diferenca))}</span>
                                </div>
                            </div>

                            <div class="orcamento-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill ${status}" style="width: ${Math.min(percentualUso, 100)}%"></div>
                                </div>
                                <div class="progress-label">
                                    ${Math.round(percentualUso)}% utilizado
                                </div>
                            </div>

                            ${orcamento.descricao ? `<div class="orcamento-descricao">${orcamento.descricao}</div>` : ''}
                        </div>
                    `;
                });

                // Resumo geral do orçamento
                const diferenca = totalGasto - totalOrcamentado;
                const percentualTotal = totalOrcamentado > 0 ? (totalGasto / totalOrcamentado) * 100 : 0;

                orcamentoContainer.innerHTML += `
                    <div class="orcamento-resumo">
                        <h3>📊 Resumo do Orçamento</h3>
                        <div class="resumo-grid">
                            <div class="resumo-item">
                                <span class="resumo-label">Total Planejado</span>
                                <span class="resumo-valor">${this.formatCurrency(totalOrcamentado)}</span>
                            </div>
                            <div class="resumo-item">
                                <span class="resumo-label">Total Gasto</span>
                                <span class="resumo-valor">${this.formatCurrency(totalGasto)}</span>
                            </div>
                            <div class="resumo-item ${diferenca > 0 ? 'negativo' : 'positivo'}">
                                <span class="resumo-label">Saldo</span>
                                <span class="resumo-valor">${diferenca > 0 ? '-' : '+'}${this.formatCurrency(Math.abs(diferenca))}</span>
                            </div>
                            <div class="resumo-item">
                                <span class="resumo-label">Utilização</span>
                                <span class="resumo-valor">${Math.round(percentualTotal)}%</span>
                            </div>
                        </div>
                    </div>
                `;
            }
        }

        // ===== SEÇÃO DE METAS =====
        const metasContainer = document.getElementById('metasList');
        metasContainer.innerHTML = '';

        if (this.data.metas.length === 0) {
            metasContainer.innerHTML = '<div class="empty-state">Nenhuma meta registrada</div>';
        } else {
            this.data.metas.forEach((meta, index) => {
                const progresso = meta.valorAlvo > 0 ? (meta.valorAtual / meta.valorAlvo) * 100 : 0;
                metasContainer.innerHTML += `
                    <div class="meta-item">
                        <div class="meta-info">
                            <div class="meta-title">${meta.nome}</div>
                            <div class="meta-progress">
                                <div class="meta-progress-bar" style="width: ${Math.min(progresso, 100)}%"></div>
                            </div>
                        </div>
                        <div class="meta-value">${Math.round(progresso)}%</div>
                        <div class="item-actions">
                            <button class="btn-edit" onclick="app.editarItem('meta', ${index})">✎</button>
                            <button class="btn-delete" onclick="app.deletarItem('meta', ${index})">🗑</button>
                        </div>
                    </div>
                `;
            });
        }

        // Atualizar resumo de poupança
        const totalPoupado = this.data.metas.reduce((sum, m) => sum + (m.valorAtual || 0), 0);
        const metaGeral = this.data.metas.reduce((sum, m) => sum + (m.valorAlvo || 0), 0);
        const progressoMeta = metaGeral > 0 ? ((totalPoupado / metaGeral) * 100).toFixed(1) : 0;

        document.getElementById('totalPoupado').textContent = this.formatCurrency(totalPoupado);
        document.getElementById('metaGeral').textContent = this.formatCurrency(metaGeral);
        document.getElementById('progressoMeta').textContent = progressoMeta + '%';
    }

    // ===== Modal para Adicionar/Editar =====
    openAddModal(type, index = null) {
        const modal = document.getElementById('modal');
        const modalBody = document.getElementById('modalBody');
        const isEdit = index !== null;

        let html = '';
        let data = null;

        if (isEdit) {
            const tiposArray = {
                'salario': 'salarios',
                'gasto': 'gastos',
                'investimento': 'investimentos',
                'lazer': 'lazer',
                'meta': 'metas'
            };
            data = this.data[tiposArray[type]][index];
        }

        switch (type) {
            case 'salario':
                html = this.getFormSalario(data, isEdit, index);
                break;
            case 'gasto':
                html = this.getFormGasto(data, isEdit, index);
                break;
            case 'investimento':
                html = this.getFormInvestimento(data, isEdit, index);
                break;
            case 'lazer':
                html = this.getFormLazer(data, isEdit, index);
                break;
            case 'meta':
                html = this.getFormMeta(data, isEdit, index);
                break;
        }

        modalBody.innerHTML = html;
        modal.classList.add('show');
    }

    getFormSalario(data = null, isEdit = false, index = null) {
        const title = isEdit ? 'Editar Salário' : 'Novo Salário';
        const valores = data || { data: new Date().toISOString().split('T')[0], empresa: '', valor: 0, tipo: 'Salário' };

        return `
            <h3>${title}</h3>
            <form onsubmit="app.salvarSalario(event, ${isEdit}, ${index})">
                <div class="form-group">
                    <label class="form-label">Data</label>
                    <input type="date" class="form-input" name="data" value="${valores.data}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Empresa/Fonte</label>
                    <input type="text" class="form-input" name="empresa" value="${valores.empresa}" placeholder="Ex: Empresa XYZ" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Valor</label>
                    <input type="number" class="form-input" name="valor" value="${valores.valor}" placeholder="0,00" step="0.01" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Tipo</label>
                    <select class="form-select" name="tipo">
                        <option ${valores.tipo === 'Salário' ? 'selected' : ''}>Salário</option>
                        <option ${valores.tipo === 'Freelance' ? 'selected' : ''}>Freelance</option>
                        <option ${valores.tipo === 'Bônus' ? 'selected' : ''}>Bônus</option>
                        <option ${valores.tipo === 'Outro' ? 'selected' : ''}>Outro</option>
                    </select>
                </div>
                <div class="form-actions">
                    <button type="submit" class="form-btn-submit">💾 Salvar</button>
                    <button type="button" class="form-btn-cancel" onclick="app.closeModal()">Cancelar</button>
                </div>
            </form>
        `;
    }

    getFormGasto(data = null, isEdit = false, index = null) {
        const title = isEdit ? 'Editar Gasto' : 'Novo Gasto';
        const valores = data || { data: new Date().toISOString().split('T')[0], categoria: 'Alimentação', descricao: '', valor: 0 };

        return `
            <h3>${title}</h3>
            <form onsubmit="app.salvarGasto(event, ${isEdit}, ${index})">
                <div class="form-group">
                    <label class="form-label">Data</label>
                    <input type="date" class="form-input" name="data" value="${valores.data}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Categoria</label>
                    <select class="form-select" name="categoria">
                        <option ${valores.categoria === 'Alimentação' ? 'selected' : ''}>Alimentação</option>
                        <option ${valores.categoria === 'Transporte' ? 'selected' : ''}>Transporte</option>
                        <option ${valores.categoria === 'Saúde' ? 'selected' : ''}>Saúde</option>
                        <option ${valores.categoria === 'Educação' ? 'selected' : ''}>Educação</option>
                        <option ${valores.categoria === 'Utilities' ? 'selected' : ''}>Utilities</option>
                        <option ${valores.categoria === 'Moradia' ? 'selected' : ''}>Moradia</option>
                        <option ${valores.categoria === 'Outros' ? 'selected' : ''}>Outros</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Descrição</label>
                    <input type="text" class="form-input" name="descricao" value="${valores.descricao}" placeholder="Ex: Compra no mercado" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Valor</label>
                    <input type="number" class="form-input" name="valor" value="${valores.valor}" placeholder="0,00" step="0.01" required>
                </div>
                <div class="form-actions">
                    <button type="submit" class="form-btn-submit">💾 Salvar</button>
                    <button type="button" class="form-btn-cancel" onclick="app.closeModal()">Cancelar</button>
                </div>
            </form>
        `;
    }

    getFormInvestimento(data = null, isEdit = false, index = null) {
        const title = isEdit ? 'Editar Investimento' : 'Novo Investimento';
        const valores = data || { data: new Date().toISOString().split('T')[0], tipo: 'Ações', descricao: '', valor: 0, retorno: 0, status: 'Ativo' };

        return `
            <h3>${title}</h3>
            <form onsubmit="app.salvarInvestimento(event, ${isEdit}, ${index})">
                <div class="form-group">
                    <label class="form-label">Data</label>
                    <input type="date" class="form-input" name="data" value="${valores.data}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Tipo</label>
                    <select class="form-select" name="tipo">
                        <option ${valores.tipo === 'Ações' ? 'selected' : ''}>Ações</option>
                        <option ${valores.tipo === 'Renda Fixa' ? 'selected' : ''}>Renda Fixa</option>
                        <option ${valores.tipo === 'Fundos' ? 'selected' : ''}>Fundos</option>
                        <option ${valores.tipo === 'Criptomoedas' ? 'selected' : ''}>Criptomoedas</option>
                        <option ${valores.tipo === 'Imóvel' ? 'selected' : ''}>Imóvel</option>
                        <option ${valores.tipo === 'Outros' ? 'selected' : ''}>Outros</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Descrição</label>
                    <input type="text" class="form-input" name="descricao" value="${valores.descricao}" placeholder="Ex: Aplicação em fundo" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Valor Investido</label>
                    <input type="number" class="form-input" name="valor" value="${valores.valor}" placeholder="0,00" step="0.01" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Retorno</label>
                    <input type="number" class="form-input" name="retorno" value="${valores.retorno}" placeholder="0,00" step="0.01" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Status</label>
                    <select class="form-select" name="status">
                        <option ${valores.status === 'Ativo' ? 'selected' : ''}>Ativo</option>
                        <option ${valores.status === 'Resgate' ? 'selected' : ''}>Resgate</option>
                        <option ${valores.status === 'Finalizado' ? 'selected' : ''}>Finalizado</option>
                    </select>
                </div>
                <div class="form-actions">
                    <button type="submit" class="form-btn-submit">💾 Salvar</button>
                    <button type="button" class="form-btn-cancel" onclick="app.closeModal()">Cancelar</button>
                </div>
            </form>
        `;
    }

    getFormLazer(data = null, isEdit = false, index = null) {
        const title = isEdit ? 'Editar Gasto' : 'Novo Gasto';
        const valores = data || { data: new Date().toISOString().split('T')[0], categoria: 'Cinema', descricao: '', valor: 0 };

        return `
            <h3>${title}</h3>
            <form onsubmit="app.salvarLazer(event, ${isEdit}, ${index})">
                <div class="form-group">
                    <label class="form-label">Data</label>
                    <input type="date" class="form-input" name="data" value="${valores.data}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Categoria</label>
                    <select class="form-select" name="categoria">
                        <option ${valores.categoria === 'Cinema' ? 'selected' : ''}>Cinema</option>
                        <option ${valores.categoria === 'Restaurante' ? 'selected' : ''}>Restaurante</option>
                        <option ${valores.categoria === 'Viagem' ? 'selected' : ''}>Viagem</option>
                        <option ${valores.categoria === 'Esportes' ? 'selected' : ''}>Esportes</option>
                        <option ${valores.categoria === 'Hobbies' ? 'selected' : ''}>Hobbies</option>
                        <option ${valores.categoria === 'Outro' ? 'selected' : ''}>Outro</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Descrição</label>
                    <input type="text" class="form-input" name="descricao" value="${valores.descricao}" placeholder="Ex: Cinema com a família" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Valor</label>
                    <input type="number" class="form-input" name="valor" value="${valores.valor}" placeholder="0,00" step="0.01" required>
                </div>
                <div class="form-actions">
                    <button type="submit" class="form-btn-submit">💾 Salvar</button>
                    <button type="button" class="form-btn-cancel" onclick="app.closeModal()">Cancelar</button>
                </div>
            </form>
        `;
    }

    getFormMeta(data = null, isEdit = false, index = null) {
        const title = isEdit ? 'Editar Meta' : 'Nova Meta';
        const valores = data || { nome: '', valorAlvo: 0, valorAtual: 0 };

        return `
            <h3>${title}</h3>
            <form onsubmit="app.salvarMeta(event, ${isEdit}, ${index})">
                <div class="form-group">
                    <label class="form-label">Nome da Meta</label>
                    <input type="text" class="form-input" name="nome" value="${valores.nome}" placeholder="Ex: Fundo de Emergência" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Valor Alvo</label>
                    <input type="number" class="form-input" name="valorAlvo" value="${valores.valorAlvo}" placeholder="0,00" step="0.01" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Valor Atual</label>
                    <input type="number" class="form-input" name="valorAtual" value="${valores.valorAtual}" placeholder="0,00" step="0.01" required>
                </div>
                <div class="form-actions">
                    <button type="submit" class="form-btn-submit">💾 Salvar</button>
                    <button type="button" class="form-btn-cancel" onclick="app.closeModal()">Cancelar</button>
                </div>
            </form>
        `;
    }

    // ===== Salvar Dados =====
    salvarSalario(event, isEdit, index) {
        event.preventDefault();
        const form = event.target;
        const salario = {
            data: form.data.value,
            empresa: form.empresa.value,
            valor: parseFloat(form.valor.value),
            tipo: form.tipo.value
        };

        if (isEdit) {
            this.data.salarios[index] = salario;
        } else {
            this.data.salarios.push(salario);
        }

        this.saveData();
        this.closeModal();
        this.renderSalarios();
        this.renderDashboard();
    }

    salvarGasto(event, isEdit, index) {
        event.preventDefault();
        const form = event.target;
        const gasto = {
            data: form.data.value,
            categoria: form.categoria.value,
            descricao: form.descricao.value,
            valor: parseFloat(form.valor.value)
        };

        if (isEdit) {
            this.data.gastos[index] = gasto;
        } else {
            this.data.gastos.push(gasto);
        }

        this.saveData();
        this.closeModal();
        this.renderGastos();
        this.renderDashboard();
    }

    salvarInvestimento(event, isEdit, index) {
        event.preventDefault();
        const form = event.target;
        const investimento = {
            data: form.data.value,
            tipo: form.tipo.value,
            descricao: form.descricao.value,
            valor: parseFloat(form.valor.value),
            retorno: parseFloat(form.retorno.value),
            status: form.status.value
        };

        if (isEdit) {
            this.data.investimentos[index] = investimento;
        } else {
            this.data.investimentos.push(investimento);
        }

        this.saveData();
        this.closeModal();
        this.renderInvestimentos();
        this.renderDashboard();
    }

    salvarLazer(event, isEdit, index) {
        event.preventDefault();
        const form = event.target;
        const lazer = {
            data: form.data.value,
            categoria: form.categoria.value,
            descricao: form.descricao.value,
            valor: parseFloat(form.valor.value)
        };

        if (isEdit) {
            this.data.lazer[index] = lazer;
        } else {
            this.data.lazer.push(lazer);
        }

        this.saveData();
        this.closeModal();
        this.renderLazer();
        this.renderDashboard();
    }

    salvarMeta(event, isEdit, index) {
        event.preventDefault();
        const form = event.target;
        const meta = {
            nome: form.nome.value,
            valorAlvo: parseFloat(form.valorAlvo.value),
            valorAtual: parseFloat(form.valorAtual.value)
        };

        if (isEdit) {
            this.data.metas[index] = meta;
        } else {
            this.data.metas.push(meta);
        }

        this.saveData();
        this.closeModal();
        this.renderPlanejamento();
    }

    // ===== Editar e Deletar =====
    editarItem(type, index) {
        this.openAddModal(type, index);
    }

    deletarItem(type, index) {
        if (!confirm('Tem certeza que deseja deletar este item?')) return;

        const tiposArray = {
            'salario': 'salarios',
            'gasto': 'gastos',
            'investimento': 'investimentos',
            'lazer': 'lazer',
            'meta': 'metas'
        };

        this.data[tiposArray[type]].splice(index, 1);
        this.saveData();
        this.renderTabContent(this.currentTab);
        this.renderDashboard();
        this.showToast('Item deletado com sucesso', 'success');
    }

    // ===== Modal Utilities =====
    closeModal() {
        document.getElementById('modal').classList.remove('show');
        document.getElementById('modalBody').innerHTML = '';
    }

    // ===== Sincronização =====
    syncData() {
        const dados = JSON.stringify(this.data, null, 2);
        const blob = new Blob([dados], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `shekel_backup_${new Date().toISOString()}.json`;
        a.click();
        this.showToast('✅ Backup realizado com sucesso', 'success');
    }

    openSettings() {
        // Atualizar select de moeda
        const moedaSelect = document.getElementById('moedaSelect');
        if (moedaSelect) {
            moedaSelect.value = this.moedaAtual;
        }
        document.getElementById('settingsModal').classList.add('show');
    }

    closeSettingsModal() {
        document.getElementById('settingsModal').classList.remove('show');
    }

    // ===== Dados do Usuário =====
    carregarDadosUsuario() {
        const userDataSaved = localStorage.getItem('shekel_user_data');
        if (userDataSaved) {
            const userData = JSON.parse(userDataSaved);
            document.getElementById('userName').value = userData.name || '';
            document.getElementById('userEmail').value = userData.email || '';
            document.getElementById('userPhone').value = userData.phone || '';
        }
    }

    salvarDadosUsuario() {
        const userData = {
            name: document.getElementById('userName').value,
            email: document.getElementById('userEmail').value,
            phone: document.getElementById('userPhone').value
        };
        localStorage.setItem('shekel_user_data', JSON.stringify(userData));
        this.showToast('✅ Dados pessoais salvos!', 'success');
    }

    // ===== Orçamento Familiar =====
    openAddOrcamento() {
        const modal = document.getElementById('modal');
        const modalBody = document.getElementById('modalBody');
        
        // Categorias padrão + categorias dos gastos
        const categoriasGastos = [...new Set(this.data.gastos.map(g => g.categoria))];
        const categoriasPadrao = [
            'Alimentação',
            'Moradia',
            'Transporte',
            'Saúde',
            'Educação',
            'Lazer',
            'Utilidades',
            'Seguros',
            'Vestuário',
            'Higiene',
            'Comunicação',
            'Assinaturas',
            'Investimentos',
            'Outros'
        ];
        
        const todasCategorias = [...new Set([...categoriasPadrao, ...categoriasGastos])].sort();
        const options = todasCategorias.map(cat => `<option value="${cat}">${cat}</option>`).join('');

        modalBody.innerHTML = `
            <h2>➕ Novo Orçamento</h2>
            <form onsubmit="app.salvarOrcamento(event, false, null)">
                <div class="form-group">
                    <label for="categoria">Categoria</label>
                    <select id="categoria" name="categoria" required>
                        <option value="">Selecione uma categoria</option>
                        ${options}
                    </select>
                </div>
                <div class="form-group">
                    <label for="valorPlanejado">Valor Planejado</label>
                    <input type="number" id="valorPlanejado" name="valorPlanejado" placeholder="0.00" step="0.01" required>
                </div>
                <div class="form-group">
                    <label for="descricao">Descrição (opcional)</label>
                    <input type="text" id="descricao" name="descricao" placeholder="Ex: Limite mensal">
                </div>
                <button type="submit" class="btn-primary">Salvar Orçamento</button>
            </form>
        `;

        modal.classList.add('show');
    }

    editarOrcamento(index) {
        const orcamento = this.data.orcamentos[index];
        const modal = document.getElementById('modal');
        const modalBody = document.getElementById('modalBody');
        
        // Categorias padrão + categorias dos gastos
        const categoriasGastos = [...new Set(this.data.gastos.map(g => g.categoria))];
        const categoriasPadrao = [
            'Alimentação',
            'Moradia',
            'Transporte',
            'Saúde',
            'Educação',
            'Lazer',
            'Utilidades',
            'Seguros',
            'Vestuário',
            'Higiene',
            'Comunicação',
            'Assinaturas',
            'Investimentos',
            'Outros'
        ];
        
        const todasCategorias = [...new Set([...categoriasPadrao, ...categoriasGastos])].sort();
        const options = todasCategorias.map(cat => 
            `<option value="${cat}" ${cat === orcamento.categoria ? 'selected' : ''}>${cat}</option>`
        ).join('');

        modalBody.innerHTML = `
            <h2>✎ Editar Orçamento</h2>
            <form onsubmit="app.salvarOrcamento(event, true, ${index})">
                <div class="form-group">
                    <label for="categoria">Categoria</label>
                    <select id="categoria" name="categoria" required>
                        <option value="">Selecione uma categoria</option>
                        ${options}
                    </select>
                </div>
                <div class="form-group">
                    <label for="valorPlanejado">Valor Planejado</label>
                    <input type="number" id="valorPlanejado" name="valorPlanejado" placeholder="0.00" step="0.01" value="${orcamento.valorPlanejado}" required>
                </div>
                <div class="form-group">
                    <label for="descricao">Descrição (opcional)</label>
                    <input type="text" id="descricao" name="descricao" placeholder="Ex: Limite mensal" value="${orcamento.descricao || ''}">
                </div>
                <button type="submit" class="btn-primary">Atualizar Orçamento</button>
            </form>
        `;

        modal.classList.add('show');
    }

    deletarOrcamento(index) {
        if (confirm('Tem certeza que deseja deletar este orçamento?')) {
            this.data.orcamentos.splice(index, 1);
            this.saveData();
            this.renderPlanejamento();
            this.showToast('✅ Orçamento deletado!', 'success');
        }
    }

    salvarOrcamento(event, isEdit, index) {
        event.preventDefault();
        const form = event.target;
        const orcamento = {
            categoria: form.categoria.value,
            valorPlanejado: parseFloat(form.valorPlanejado.value),
            descricao: form.descricao.value
        };

        if (isEdit) {
            this.data.orcamentos[index] = orcamento;
        } else {
            this.data.orcamentos.push(orcamento);
        }

        this.saveData();
        this.closeModal();
        this.renderPlanejamento();
        this.showToast('✅ Orçamento salvo!', 'success');
    }

    // ===== Backup e Restauração =====
    restaurarBackup(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const backupData = JSON.parse(e.target.result);
                
                // Validar estrutura do backup
                if (!backupData.salarios || !backupData.gastos || !backupData.investimentos) {
                    throw new Error('Arquivo de backup inválido');
                }

                // Confirmar restauração
                if (confirm('Isso substituirá todos os seus dados atuais. Tem certeza?')) {
                    this.data = backupData;
                    this.saveData();
                    this.showToast('✅ Dados restaurados com sucesso!', 'success');
                    this.renderTabContent(this.currentTab);
                }
            } catch (error) {
                this.showToast('❌ Erro ao restaurar backup: ' + error.message, 'error');
            }
        };
        reader.readAsText(file);
    }

    limparTodosDados() {
        this.data = {
            salarios: [],
            gastos: [],
            investimentos: [],
            lazer: [],
            metas: [],
            orcamentos: []
        };
        this.saveData();
        this.showToast('✅ Todos os dados foram deletados!', 'success');
        this.renderTabContent(this.currentTab);
    }

    // ===== Formatação =====
    // ===== Configurações de Moeda =====
    carregarMoeda() {
        return localStorage.getItem('shekel_moeda') || 'BRL';
    }

    salvarMoeda(moeda) {
        this.moedaAtual = moeda;
        localStorage.setItem('shekel_moeda', moeda);
        this.saveData(); // Força re-renderização
        this.renderTabContent(this.currentTab);
        this.showToast(`💱 Moeda alterada para ${this.moedas[moeda].nome}`, 'success');
    }

    formatCurrency(value) {
        const moeda = this.moedas[this.moedaAtual];
        return new Intl.NumberFormat(moeda.locale, {
            style: 'currency',
            currency: this.moedaAtual
        }).format(value);
    }

    // ===== Toast =====
    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
}

// Inicializar app
const app = new ShekelApp();
