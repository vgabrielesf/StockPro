// StockPro Web App - Main Application Logic

// State Management
const app = {
    currentUser: null,
    currentScreen: 'dashboard',
    produtos: [],
    categorias: [],
    kits: [],
    pedidos: [],
    obras: [],
    movimentacoes: [],
    
    // Initialize app
    async init() {
        this.setupEventListeners();
        this.setupNavigation();
        this.setupAuthentication();
        this.loadData();
    },

    // Setup event listeners
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const screen = item.getAttribute('data-screen');
                this.switchScreen(screen);
                
                // Update active state
                document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                
                // Close sidebar on mobile
                document.querySelector('.sidebar').classList.remove('active');
            });
        });

        // Menu toggle on mobile
        document.getElementById('menuToggle')?.addEventListener('click', () => {
            document.querySelector('.sidebar').classList.toggle('active');
        });

        // Logout button
        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            this.logout();
        });

        // Global search
        document.getElementById('globalSearch')?.addEventListener('input', (e) => {
            this.performGlobalSearch(e.target.value);
        });

        // Product modal events
        document.getElementById('novaoProdutoBtn')?.addEventListener('click', () => {
            this.openProductModal();
        });

        document.getElementById('produtoForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProduto();
        });

        // Close modal
        document.querySelector('.close')?.addEventListener('click', () => {
            this.closeModal('produtoModal');
        });

        // Dark mode toggle
        document.getElementById('darkMode')?.addEventListener('change', (e) => {
            this.toggleDarkMode(e.target.checked);
        });

        // Export/Import
        document.getElementById('exportarDados')?.addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('importarDados')?.addEventListener('click', () => {
            document.createElement('input', { type: 'file' }).click();
        });
    },

    setupNavigation() {
        // Page title updates
        const pageNames = {
            'dashboard': 'Dashboard',
            'estoque': 'Gestão de Estoque',
            'kits': 'Gestão de Kits',
            'pedidos': 'Gestão de Pedidos',
            'obras': 'Gestão de Obras',
            'relatorios': 'Relatórios',
            'financeiro': 'Financeiro',
            'categorias': 'Categorias',
            'config': 'Configurações'
        };

        window.pageNames = pageNames;
    },

    setupAuthentication() {
        // Check if user is logged in
        auth.onAuthStateChanged(async (user) => {
            if (user) {
                this.currentUser = user;
                document.getElementById('userName').textContent = user.displayName || 'Usuário';
                await this.loadData();
            } else {
                // Redirect to login page or show login dialog
                this.showLoginDialog();
            }
        });
    },

    showLoginDialog() {
        const loginHTML = `
            <div id="loginModal" class="modal active">
                <div class="modal-content" style="margin-top: 15%;">
                    <h2>StockPro - Login</h2>
                    <form id="loginForm">
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" id="loginEmail" required>
                        </div>
                        <div class="form-group">
                            <label>Senha</label>
                            <input type="password" id="loginPassword" required>
                        </div>
                        <div class="form-actions">
                            <button type="submit" class="btn btn-primary" style="width: 100%;">Entrar</button>
                        </div>
                        <p style="text-align: center; margin-top: 15px; font-size: 12px;">
                            Não tem conta? <a href="#" id="registerLink" style="color: var(--primary-color);">Criar conta</a>
                        </p>
                    </form>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', loginHTML);

        document.getElementById('loginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            try {
                await auth.signInWithEmailAndPassword(email, password);
            } catch (error) {
                this.showToast(error.message, 'error');
            }
        });

        document.getElementById('registerLink')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showRegisterDialog();
        });
    },

    showRegisterDialog() {
        const registerHTML = `
            <div id="registerModal" class="modal active">
                <div class="modal-content" style="margin-top: 10%;">
                    <h2>StockPro - Criar Conta</h2>
                    <form id="registerForm">
                        <div class="form-group">
                            <label>Nome</label>
                            <input type="text" id="registerName" required>
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" id="registerEmail" required>
                        </div>
                        <div class="form-group">
                            <label>Senha (mín. 6 caracteres)</label>
                            <input type="password" id="registerPassword" minlength="6" required>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" id="backToLogin">Voltar</button>
                            <button type="submit" class="btn btn-primary">Criar Conta</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        document.getElementById('loginModal')?.remove();
        document.body.insertAdjacentHTML('beforeend', registerHTML);

        document.getElementById('registerForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const displayName = document.getElementById('registerName').value;

            try {
                const result = await auth.createUserWithEmailAndPassword(email, password);
                await result.user.updateProfile({ displayName });
                document.getElementById('registerModal')?.remove();
            } catch (error) {
                this.showToast(error.message, 'error');
            }
        });

        document.getElementById('backToLogin')?.addEventListener('click', () => {
            document.getElementById('registerModal')?.remove();
            this.showLoginDialog();
        });
    },

    switchScreen(screenName) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show selected screen
        const screen = document.getElementById(screenName);
        if (screen) {
            screen.classList.add('active');
            document.getElementById('pageTitle').textContent = window.pageNames[screenName] || screenName;
            this.currentScreen = screenName;

            // Load data for specific screens
            if (screenName === 'estoque') {
                this.loadProdutos();
            } else if (screenName === 'dashboard') {
                this.loadDashboardData();
            } else if (screenName === 'kits') {
                this.loadKits();
            } else if (screenName === 'pedidos') {
                this.loadPedidos();
            } else if (screenName === 'obras') {
                this.loadObras();
            }
        }
    },

    async loadData() {
        if (!this.currentUser) return;

        try {
            // Load all data from Firestore
            await Promise.all([
                this.loadProdutos(),
                this.loadCategorias(),
                this.loadKits(),
                this.loadPedidos(),
                this.loadObras(),
                this.loadMovimentacoes()
            ]);
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
            this.showToast('Erro ao carregar dados', 'error');
        }
    },

    async loadProdutos() {
        if (!this.currentUser) return;

        try {
            const snapshot = await db.collection('users').doc(this.currentUser.uid)
                .collection('produtos').get();

            this.produtos = [];
            snapshot.forEach(doc => {
                this.produtos.push({ id: doc.id, ...doc.data() });
            });

            this.renderProdutosTable();
            this.updateDashboardStats();
        } catch (error) {
            console.error('Erro ao carregar produtos:', error);
        }
    },

    async loadCategorias() {
        if (!this.currentUser) return;

        try {
            const snapshot = await db.collection('users').doc(this.currentUser.uid)
                .collection('categorias').get();

            this.categorias = [];
            snapshot.forEach(doc => {
                this.categorias.push({ id: doc.id, ...doc.data() });
            });

            this.updateCategorySelects();
        } catch (error) {
            console.error('Erro ao carregar categorias:', error);
        }
    },

    async loadKits() {
        if (!this.currentUser) return;

        try {
            const snapshot = await db.collection('users').doc(this.currentUser.uid)
                .collection('kits').get();

            this.kits = [];
            snapshot.forEach(doc => {
                this.kits.push({ id: doc.id, ...doc.data() });
            });

            this.renderKits();
        } catch (error) {
            console.error('Erro ao carregar kits:', error);
        }
    },

    async loadPedidos() {
        if (!this.currentUser) return;

        try {
            const snapshot = await db.collection('users').doc(this.currentUser.uid)
                .collection('pedidos').get();

            this.pedidos = [];
            snapshot.forEach(doc => {
                this.pedidos.push({ id: doc.id, ...doc.data() });
            });

            this.renderPedidos();
        } catch (error) {
            console.error('Erro ao carregar pedidos:', error);
        }
    },

    async loadObras() {
        if (!this.currentUser) return;

        try {
            const snapshot = await db.collection('users').doc(this.currentUser.uid)
                .collection('obras').get();

            this.obras = [];
            snapshot.forEach(doc => {
                this.obras.push({ id: doc.id, ...doc.data() });
            });

            this.renderObras();
        } catch (error) {
            console.error('Erro ao carregar obras:', error);
        }
    },

    async loadMovimentacoes() {
        if (!this.currentUser) return;

        try {
            const snapshot = await db.collection('users').doc(this.currentUser.uid)
                .collection('movimentacoes').get();

            this.movimentacoes = [];
            snapshot.forEach(doc => {
                this.movimentacoes.push({ id: doc.id, ...doc.data() });
            });
        } catch (error) {
            console.error('Erro ao carregar movimentações:', error);
        }
    },

    renderProdutosTable() {
        const tbody = document.getElementById('estoqueTbody');
        if (!tbody) return;

        if (this.produtos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 20px;">Nenhum produto cadastrado</td></tr>';
            return;
        }

        tbody.innerHTML = this.produtos.map(produto => {
            const status = produto.quantidade <= produto.minimo ? 'critico' :
                          produto.quantidade <= produto.minimo * 1.5 ? 'alerta' : 'ok';
            const statusText = status === 'critico' ? 'Crítico' :
                              status === 'alerta' ? 'Alerta' : 'OK';

            return `
                <tr>
                    <td>${produto.id}</td>
                    <td><strong>${produto.nome}</strong></td>
                    <td>${produto.categoria || '-'}</td>
                    <td>${produto.quantidade}</td>
                    <td>${produto.minimo}</td>
                    <td><span class="status-badge status-${status}">${statusText}</span></td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn" onclick="app.editProduto('${produto.id}')">
                                <i class="fas fa-edit"></i> Editar
                            </button>
                            <button class="action-btn" onclick="app.deleteProduto('${produto.id}')">
                                <i class="fas fa-trash"></i> Deletar
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    },

    renderKits() {
        const container = document.getElementById('kitsContainer');
        if (!container) return;

        if (this.kits.length === 0) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">Nenhum kit cadastrado</p>';
            return;
        }

        container.innerHTML = this.kits.map(kit => `
            <div class="card">
                <h3>${kit.nome}</h3>
                <p>${kit.descricao || 'Sem descrição'}</p>
                <div class="action-buttons">
                    <button class="action-btn" onclick="app.editKit('${kit.id}')">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="action-btn" onclick="app.deleteKit('${kit.id}')">
                        <i class="fas fa-trash"></i> Deletar
                    </button>
                </div>
            </div>
        `).join('');
    },

    renderPedidos() {
        const container = document.getElementById('pedidosContainer');
        if (!container) return;

        if (this.pedidos.length === 0) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">Nenhum pedido cadastrado</p>';
            return;
        }

        container.innerHTML = this.pedidos.map(pedido => `
            <div class="card">
                <h3>Pedido #${pedido.id?.substring(0, 8) || 'N/A'}</h3>
                <p><strong>Cliente:</strong> ${pedido.cliente || '-'}</p>
                <p><strong>Total:</strong> R$ ${(pedido.total || 0).toFixed(2)}</p>
                <p><strong>Status:</strong> ${pedido.status || 'Pendente'}</p>
                <div class="action-buttons">
                    <button class="action-btn" onclick="app.editPedido('${pedido.id}')">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="action-btn" onclick="app.deletePedido('${pedido.id}')">
                        <i class="fas fa-trash"></i> Deletar
                    </button>
                </div>
            </div>
        `).join('');
    },

    renderObras() {
        const container = document.getElementById('obrasContainer');
        if (!container) return;

        if (this.obras.length === 0) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">Nenhuma obra cadastrada</p>';
            return;
        }

        container.innerHTML = this.obras.map(obra => `
            <div class="card">
                <h3>${obra.nome}</h3>
                <p><strong>Cliente:</strong> ${obra.cliente || '-'}</p>
                <p><strong>Endereço:</strong> ${obra.endereco || '-'}</p>
                <p><strong>Status:</strong> ${obra.status || 'Planejada'}</p>
                <div class="action-buttons">
                    <button class="action-btn" onclick="app.editObra('${obra.id}')">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="action-btn" onclick="app.deleteObra('${obra.id}')">
                        <i class="fas fa-trash"></i> Deletar
                    </button>
                </div>
            </div>
        `).join('');
    },

    updateCategorySelects() {
        const select = document.getElementById('produtoCategoria');
        if (!select) return;

        const currentValue = select.value;
        select.innerHTML = '<option value="">Selecione uma categoria</option>' +
            this.categorias.map(cat => 
                `<option value="${cat.nome}">${cat.nome}</option>`
            ).join('');
        select.value = currentValue;
    },

    updateDashboardStats() {
        document.getElementById('totalProdutos').textContent = this.produtos.length;

        const produtosEmFalta = this.produtos.filter(p => p.quantidade <= p.minimo).length;
        document.getElementById('produtosEmFalta').textContent = produtosEmFalta;

        const totalPedidos = this.pedidos.length;
        document.getElementById('totalPedidos').textContent = totalPedidos;

        const valorEstoque = this.produtos.reduce((sum, p) => 
            sum + (p.quantidade * (p.preco || 0)), 0);
        document.getElementById('valorEstoque').textContent = 
            `R$ ${valorEstoque.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;

        this.renderTopProdutos();
        this.renderMovimentacoesChart();
    },

    renderTopProdutos() {
        const container = document.getElementById('topProdutos');
        if (!container) return;

        const topProdutos = this.produtos
            .sort((a, b) => b.quantidade - a.quantidade)
            .slice(0, 5);

        if (topProdutos.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Sem dados disponíveis</p>';
            return;
        }

        container.innerHTML = topProdutos.map(p => `
            <div class="product-item">
                <span class="product-name">${p.nome}</span>
                <span class="product-qty">${p.quantidade} unid.</span>
            </div>
        `).join('');
    },

    renderMovimentacoesChart() {
        const ctx = document.getElementById('movimentacoesChart');
        if (!ctx) return;

        // Group movimentações by day
        const today = new Date();
        const days = [];
        const data = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            
            const count = this.movimentacoes.filter(m => 
                m.data?.split('T')[0] === dateStr
            ).length;
            
            days.push(date.toLocaleDateString('pt-BR', { weekday: 'short', month: 'numeric', day: 'numeric' }));
            data.push(count);
        }

        // Destroy existing chart if any
        if (window.movimentacoesChart) {
            window.movimentacoesChart.destroy();
        }

        window.movimentacoesChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: days,
                datasets: [{
                    label: 'Movimentações',
                    data: data,
                    borderColor: '#2d7a3e',
                    backgroundColor: 'rgba(45, 122, 62, 0.1)',
                    tension: 0.3,
                    fill: true,
                    pointRadius: 5,
                    pointBackgroundColor: '#2d7a3e',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: { color: 'white' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { color: 'white' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    },
                    x: {
                        ticks: { color: 'white' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                }
            }
        });
    },

    async loadDashboardData() {
        await this.loadData();
        this.updateDashboardStats();
    },

    openProductModal() {
        document.getElementById('produtoId').value = '';
        document.getElementById('produtoNome').value = '';
        document.getElementById('produtoCategoria').value = '';
        document.getElementById('produtoQtd').value = '0';
        document.getElementById('produtoMinimo').value = '0';
        document.getElementById('produtoFoto').value = '';
        document.getElementById('produtoModalTitle').textContent = 'Novo Produto';
        document.getElementById('produtoModal').classList.add('active');
    },

    async editProduto(id) {
        const produto = this.produtos.find(p => p.id === id);
        if (!produto) return;

        document.getElementById('produtoId').value = id;
        document.getElementById('produtoNome').value = produto.nome;
        document.getElementById('produtoCategoria').value = produto.categoria || '';
        document.getElementById('produtoQtd').value = produto.quantidade || 0;
        document.getElementById('produtoMinimo').value = produto.minimo || 0;
        document.getElementById('produtoFoto').value = produto.foto || '';
        document.getElementById('produtoModalTitle').textContent = 'Editar Produto';
        document.getElementById('produtoModal').classList.add('active');
    },

    async saveProduto() {
        const id = document.getElementById('produtoId').value;
        const dados = {
            nome: document.getElementById('produtoNome').value,
            categoria: document.getElementById('produtoCategoria').value,
            quantidade: parseInt(document.getElementById('produtoQtd').value),
            minimo: parseInt(document.getElementById('produtoMinimo').value),
            foto: document.getElementById('produtoFoto').value
        };

        try {
            if (id) {
                // Update existing
                await db.collection('users').doc(this.currentUser.uid)
                    .collection('produtos').doc(id).update(dados);
                this.showToast('Produto atualizado com sucesso!', 'success');
            } else {
                // Create new
                await db.collection('users').doc(this.currentUser.uid)
                    .collection('produtos').add({
                        ...dados,
                        data_entrada: new Date().toISOString()
                    });
                this.showToast('Produto criado com sucesso!', 'success');
            }

            this.closeModal('produtoModal');
            await this.loadProdutos();
        } catch (error) {
            console.error('Erro ao salvar produto:', error);
            this.showToast('Erro ao salvar produto', 'error');
        }
    },

    async deleteProduto(id) {
        if (!confirm('Tem certeza que deseja deletar este produto?')) return;

        try {
            await db.collection('users').doc(this.currentUser.uid)
                .collection('produtos').doc(id).delete();
            this.showToast('Produto deletado com sucesso!', 'success');
            await this.loadProdutos();
        } catch (error) {
            console.error('Erro ao deletar produto:', error);
            this.showToast('Erro ao deletar produto', 'error');
        }
    },

    async editKit(id) {
        // Implement later
    },

    async deleteKit(id) {
        if (!confirm('Tem certeza que deseja deletar este kit?')) return;

        try {
            await db.collection('users').doc(this.currentUser.uid)
                .collection('kits').doc(id).delete();
            this.showToast('Kit deletado com sucesso!', 'success');
            await this.loadKits();
        } catch (error) {
            console.error('Erro ao deletar kit:', error);
            this.showToast('Erro ao deletar kit', 'error');
        }
    },

    async editPedido(id) {
        // Implement later
    },

    async deletePedido(id) {
        if (!confirm('Tem certeza que deseja deletar este pedido?')) return;

        try {
            await db.collection('users').doc(this.currentUser.uid)
                .collection('pedidos').doc(id).delete();
            this.showToast('Pedido deletado com sucesso!', 'success');
            await this.loadPedidos();
        } catch (error) {
            console.error('Erro ao deletar pedido:', error);
            this.showToast('Erro ao deletar pedido', 'error');
        }
    },

    async editObra(id) {
        // Implement later
    },

    async deleteObra(id) {
        if (!confirm('Tem certeza que deseja deletar esta obra?')) return;

        try {
            await db.collection('users').doc(this.currentUser.uid)
                .collection('obras').doc(id).delete();
            this.showToast('Obra deletada com sucesso!', 'success');
            await this.loadObras();
        } catch (error) {
            console.error('Erro ao deletar obra:', error);
            this.showToast('Erro ao deletar obra', 'error');
        }
    },

    async logout() {
        try {
            await auth.signOut();
            this.showToast('Desconectado com sucesso!', 'success');
        } catch (error) {
            console.error('Erro ao desconectar:', error);
            this.showToast('Erro ao desconectar', 'error');
        }
    },

    performGlobalSearch(query) {
        if (!query.trim()) return;

        const results = this.produtos.filter(p =>
            p.nome.toLowerCase().includes(query.toLowerCase()) ||
            p.categoria?.toLowerCase().includes(query.toLowerCase())
        );

        // In a real app, you would show these results in a modal or separate view
        console.log('Search results:', results);
    },

    exportData() {
        const data = {
            produtos: this.produtos,
            kits: this.kits,
            pedidos: this.pedidos,
            obras: this.obras,
            movimentacoes: this.movimentacoes,
            exportDate: new Date().toISOString()
        };

        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `stockpro-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();

        this.showToast('Dados exportados com sucesso!', 'success');
    },

    toggleDarkMode(enabled) {
        if (enabled) {
            document.body.style.filter = 'invert(0)';
        } else {
            document.body.style.filter = 'invert(1)';
        }
        localStorage.setItem('darkMode', enabled);
    },

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast active ${type}`;

        setTimeout(() => {
            toast.classList.remove('active');
        }, 3000);
    },

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
