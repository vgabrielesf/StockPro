# StockPro Web - Versão GitHub Pages

## 🎯 Descrição
StockPro agora roda como uma **aplicação web moderna** hospedada no GitHub Pages com backend em Firebase.

## 🚀 Como Usar

### 1. **Clonar/Fazer Fork do Repositório**
```bash
git clone https://github.com/seu-usuario/StockPro.git
cd StockPro/web
```

### 2. **Configurar Firebase**

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Criar Projeto" e siga os passos
3. Copie suas credenciais de configuração
4. Edite `js/firebase-config.js` e adicione suas credenciais:

```javascript
const firebaseConfig = {
    apiKey: "SUA_API_KEY",
    authDomain: "seu-projeto.firebaseapp.com",
    projectId: "seu-projeto",
    storageBucket: "seu-projeto.appspot.com",
    messagingSenderId: "seu-id",
    appId: "seu-app-id"
};
```

### 3. **Habilitar Firestore no Firebase**

1. No Firebase Console, vá para **Firestore Database**
2. Clique em "Criar Banco de Dados"
3. Escolha "Começar no modo de teste" (ou configure regras de segurança)
4. Selecione a região mais próxima

### 4. **Habilitar Autenticação por Email/Senha**

1. No Firebase Console, vá para **Authentication**
2. Clique em "Get Started"
3. Habilite "Email/Password"

### 5. **Fazer Deploy no GitHub Pages**

#### Opção A: Usar GitHub Pages (Recomendado)

```bash
# Crie um repositório no GitHub chamado "seu-usuario.github.io"
# Ou um repositório qualquer e configure para usar Pages

# No repositório, coloque os arquivos em /web
# GitHub Pages servirá automaticamente
```

#### Opção B: Deploy Manual

```bash
# Copie os arquivos para a pasta raiz ou /docs do seu repositório
# Vá em Settings > Pages > Source e selecione a branch
```

### 6. **Acessar a Aplicação**

Sua app estará disponível em:
- `https://seu-usuario.github.io`
- ou `https://seu-usuario.github.io/repositorio` (se em repo específico)

## 📋 Funcionalidades

✅ **Dashboard** - Estatísticas e gráficos em tempo real
✅ **Gestão de Estoque** - CRUD completo de produtos
✅ **Gestão de Kits** - Criar e gerenciar kits
✅ **Gestão de Pedidos** - Controle de pedidos
✅ **Gestão de Obras** - Acompanhamento de projetos
✅ **Relatórios** - Exportar dados em PDF/JSON
✅ **Financeiro** - Controle de custos
✅ **Autenticação** - Login seguro com Firebase
✅ **Responsivo** - Funciona em desktop, tablet e mobile
✅ **Sincronização em Tempo Real** - Firestore integrado

## 🔧 Estrutura de Arquivos

```
web/
├── index.html          # Página principal
├── css/
│   └── style.css       # Estilos da aplicação
├── js/
│   ├── app.js          # Lógica principal
│   └── firebase-config.js  # Configuração Firebase
└── README.md           # Este arquivo
```

## 🔐 Segurança

Não compartilhe suas credenciais Firebase! Se isso acontecer:

1. Vá ao Firebase Console
2. Vá em **Project Settings > Service Accounts**
3. Regenere as chaves

## 📦 Dependências Externas

- **Firebase** - Database, Authentication
- **Chart.js** - Gráficos
- **Font Awesome** - Ícones
- **UI Avatars** - Avatares de usuário

## 🐛 Troubleshooting

### "Erro de autenticação"
- Verifique se as credenciais Firebase estão corretas em `firebase-config.js`
- Verifique se Email/Password está habilitado no Firebase

### "Dados não sincronizam"
- Verifique se Firestore está criado e funcionando
- Verifique as regras de segurança do Firestore

### "Página em branco"
- Abra o console do navegador (F12) para ver erros
- Verifique se todos os arquivos .js estão sendo carregados

## 📱 Compatibilidade

- ✅ Chrome/Chromium (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🎨 Personalização

### Mudar Cores
Edite `:root` em `css/style.css`:

```css
:root {
    --primary-color: #2d7a3e;     /* Verde principal */
    --secondary-color: #1e5a2d;   /* Verde secundário */
    --accent-color: #4ecdc4;      /* Cor de destaque */
    /* ... mais cores ... */
}
```

### Adicionar Novos Campos
1. Edite o HTML (adicione input no modal)
2. Edite o JavaScript (salve o novo campo no Firebase)
3. Edite o CSS se necessário

## 📞 Suporte

Para reportar bugs ou sugerir melhorias, abra uma issue no GitHub.

## 📄 Licença

Este projeto é de uso livre para fins não comerciais.

---

**Versão:** 2.0 Web
**Última atualização:** Junho 2026
