const express = require('express');
const app = express();
const PORT = 80;
app.use(express.json());

// Dados em memória
let produtos = [
    { id: 1, nome: "Notebook Dell", preco: 3500, categoria: "Informática", estoque: 15 },
    { id: 2, nome: "Mouse Logitech", preco: 150, categoria: "Informática", estoque: 50 },
    { id: 3, nome: "Livro JavaScript", preco: 89, categoria: "Livros", estoque: 30 },
    { id: 4, nome: "Teclado Mecânico", preco: 450, categoria: "Informática", estoque: 20 },
    { id: 5, nome: "Mesa de Escritório", preco: 1200, categoria: "Móveis", estoque: 10 },
    { id: 6, nome: "Cadeira Gamer", preco: 800, categoria: "Móveis", estoque: 5 },
    { id: 7, nome: "Monitor LG", preco: 900, categoria: "Informática", estoque: 8 },
    { id: 8, nome: "Caneca Personalizada", preco: 25, categoria: "Acessórios", estoque: 100 },
    { id: 9, nome: "Fone Bluetooth", preco: 300, categoria: "Informática", estoque: 25 },
    { id: 10, nome: "Caderno de Anotações", preco: 15, categoria: "Acessórios", estoque: 200 }
];

// GET /api/produtos - Listar com filtros, ordenação e paginação
app.get('/api/produtos', (req, res) => {
    const { categoria, preco_max, preco_min, ordem, direcao, pagina = 1, limite = 10 } = req.query;
    
    let resultado = produtos;
    
    // Filtros
    if (categoria) resultado = resultado.filter(p => p.categoria === categoria);
    if (preco_max) resultado = resultado.filter(p => p.preco <= parseFloat(preco_max));
    if (preco_min) resultado = resultado.filter(p => p.preco >= parseFloat(preco_min));
    
    // Ordenação
    if (ordem) {
        resultado = resultado.sort((a, b) => {
            if (ordem === 'preco') {
                return direcao === 'desc' ? b.preco - a.preco : a.preco - b.preco;
            }
            if (ordem === 'nome') {
                return direcao === 'desc' ? b.nome.localeCompare(a.nome) : a.nome.localeCompare(b.nome);
            }
        });
    }
    
    // Paginação
    const paginaNum = parseInt(pagina);
    const limiteNum = parseInt(limite);
    const inicio = (paginaNum - 1) * limiteNum;
    const paginado = resultado.slice(inicio, inicio + limiteNum);
    
    res.json({
        dados: paginado,
        paginacao: {
            pagina_atual: paginaNum,
            itens_por_pagina: limiteNum,
            total_itens: resultado.length,
            total_paginas: Math.ceil(resultado.length / limiteNum)
        }
    });
});

// GET /api/produtos/:id - Buscar por ID
app.get('/api/produtos/:id', (req, res) => {
    const produto = produtos.find(p => p.id === parseInt(req.params.id));
    if (!produto) return res.status(404).json({ erro: "Produto não encontrado" });
    res.json(produto);
});

// GET /api/produtos - Listar todos
app.get('/api/produtos', (req, res) => {
    // Retorna o array completo
    res.json(produtos);
});

// GET /api/produtos?categoria=Informática&preco_max=500
app.get('/api/produtos', (req, res) => {
    // 1. Pegar query parameters
    const { categoria, preco_max, preco_min } = req.query;
    
    // 2. Começar com todos os produtos
    let resultado = produtos;
    
    // 3. Aplicar filtro de categoria (se fornecido)
    if (categoria) {
        resultado = resultado.filter(p => p.categoria === categoria);
    }
    
    // 4. Aplicar filtro de preço máximo
    if (preco_max) {
        resultado = resultado.filter(p => p.preco <= parseFloat(preco_max));
    }
    
    // 5. Aplicar filtro de preço mínimo
    if (preco_min) {
        resultado = resultado.filter(p => p.preco >= parseFloat(preco_min));
    }
    
    // 6. Retornar resultados filtrados
    res.json(resultado);
});

// GET /api/produtos?ordem=preco&direcao=asc
app.get('/api/produtos', (req, res) => {
    const { categoria, preco_max, preco_min, ordem, direcao } = req.query;
    
    let resultado = produtos;
    
    // ... filtros anteriores ...
    
    // Ordenação
    if (ordem) {
        resultado = resultado.sort((a, b) => {
            if (ordem === 'preco') {
                // Ordenar por preço
                return direcao === 'desc' 
                    ? b.preco - a.preco  // Decrescente
                    : a.preco - b.preco; // Crescente
            }
            
            if (ordem === 'nome') {
                // Ordenar por nome (alfabético)
                return direcao === 'desc'
                    ? b.nome.localeCompare(a.nome)
                    : a.nome.localeCompare(b.nome);
            }
        });
    }
    
    res.json(resultado);
});

// GET /api/produtos?pagina=1&limite=2
app.get('/api/produtos', (req, res) => {
    const { 
        categoria, preco_max, preco_min, 
        ordem, direcao,
        pagina = 1,      // Página padrão: 1
        limite = 10     // Itens por página: 10
    } = req.query;
    
    let resultado = produtos;
    
    // ... aplicar filtros e ordenação ...
    
    // Paginação
    const paginaNum = parseInt(pagina);
    const limiteNum = parseInt(limite);
    
    const inicio = (paginaNum - 1) * limiteNum;
    const fim = inicio + limiteNum;
    
    const paginado = resultado.slice(inicio, fim);
    
    // Retornar com metadados
    res.json({
        dados: paginado,
        paginacao: {
            pagina_atual: paginaNum,
            itens_por_pagina: limiteNum,
            total_itens: resultado.length,
            total_paginas: Math.ceil(resultado.length / limiteNum)
        }
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});