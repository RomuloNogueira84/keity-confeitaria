const API_URL = "http://localhost:8080/api/pedidos";

// Mapa de emojis para bolos
const boloEmojis = {
    "Chocolatudo": "🍫",
    "Red Velvet": "❤️",
    "Frutas": "🍓"
};

// Função para formatar moeda
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

// Função para exibir mensagem
function exibirMensagem(texto, tipo) {
    const mensagem = document.getElementById("mensagem");
    
    // Adicionar ícone
    let icone = tipo === 'sucesso' ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-exclamation-circle"></i>';
    
    mensagem.innerHTML = icone + ' ' + texto;
    mensagem.className = "mensagem " + tipo;
    
    // Scroll para a mensagem
    setTimeout(() => {
        mensagem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
    
    // Remover mensagem após 5 segundos
    setTimeout(() => {
        mensagem.className = "mensagem";
        mensagem.innerHTML = '';
    }, 5000);
}

// Submeter formulário
document.getElementById("pedidoForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    // Validar campos
    const nome = document.getElementById("nome").value.trim();
    const bolo = document.getElementById("bolo").value;
    const fatias = document.getElementById("fatias").value;

    if (!nome || !bolo || !fatias) {
        exibirMensagem("Por favor, preencha todos os campos", "erro");
        return;
    }

    const fatiaNum = Number(fatias);
    const precos = {
        30: 250,
        35: 300,
        40: 350
    };

    const pedido = {
        nomeCliente: nome,
        tipoBolo: bolo,
        fatias: fatiaNum,
        preco: precos[fatiaNum]
    };

    try {
        // Desabilitar botão durante requisição
        const btnSubmit = document.querySelector('.btn-submit');
        btnSubmit.disabled = true;
        btnSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

        const response = await fetch(API_URL, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json"
            },
            body: JSON.stringify(pedido),
            mode: "cors"
        });

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.json();
        console.log("Pedido criado:", data);
        
        exibirMensagem("Pedido cadastrado com sucesso!", "sucesso");
        document.getElementById("pedidoForm").reset();
        await carregarPedidos();
        
    } catch (error) {
        console.error("Erro completo:", error);
        exibirMensagem(`Erro: ${error.message}`, "erro");
    } finally {
        // Reabilitar botão
        const btnSubmit = document.querySelector('.btn-submit');
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = '<i class="fas fa-check-circle"></i> Cadastrar Pedido';
    }
});

// Carregar pedidos
async function carregarPedidos() {
    try {
        const response = await fetch(API_URL);
        const pedidos = await response.json();
        
        const lista = document.getElementById("pedidosList");
        const contador = document.getElementById("contador");
        
        lista.innerHTML = "";
        
        // Atualizar contador
        const numPedidos = Array.isArray(pedidos) ? pedidos.length : 0;
        contador.textContent = numPedidos;

        if (numPedidos === 0) {
            lista.innerHTML = "<p>Nenhum pedido cadastrado ainda.</p>";
            return;
        }

        // Converter para array se necessário (alguns backends retornam objeto)
        const pedidosArray = Array.isArray(pedidos) ? pedidos : pedidos.value || [];

        pedidosArray.forEach((pedido, index) => {
            const card = document.createElement("div");
            card.className = "pedido-card";
            card.style.animationDelay = `${index * 0.1}s`;
            
            const emoji = boloEmojis[pedido.tipoBolo] || '🎂';
            
            card.innerHTML = `
                <div class="pedido-info">
                    <h3><i class="fas fa-user-circle"></i> ${pedido.nomeCliente}</h3>
                    <div class="pedido-details">
                        <p><strong>${emoji} Bolo:</strong> ${pedido.tipoBolo}</p>
                        <p><strong><i class="fas fa-layer-group"></i> Fatias:</strong> ${pedido.fatias}</p>
                    </div>
                    <p class="preco"><i class="fas fa-tag"></i> ${formatarMoeda(pedido.preco)}</p>
                </div>
                <div class="pedido-actions">
                    <button class="btn-delete" onclick="deletarPedido(${pedido.id})">
                        <i class="fas fa-trash-alt"></i> Deletar
                    </button>
                </div>
            `;
            lista.appendChild(card);
        });
        
    } catch (error) {
        console.error("Erro ao carregar pedidos:", error);
    }
}

// Deletar pedido
async function deletarPedido(id) {
    if (!confirm("Tem certeza que deseja deletar este pedido?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, { 
            method: "DELETE",
            mode: "cors"
        });

        if (!response.ok) {
            throw new Error(`Erro ao deletar: ${response.status}`);
        }

        exibirMensagem("Pedido deletado com sucesso!", "sucesso");
        await carregarPedidos();
        
    } catch (error) {
        console.error("Erro ao deletar:", error);
        exibirMensagem(`Erro ao deletar: ${error.message}`, "erro");
    }
}

// Carregar pedidos ao abrir a página
window.addEventListener("load", carregarPedidos);

// Adicionar listener para detectar tipo de acesso
if (!window.location.protocol.startsWith('http')) {
    console.warn('⚠️ Frontend sendo acessado via file://. Use um servidor web para melhor suporte.');
}
