# Confeitaria Keity Martin 🎂

Sistema de gerenciamento de pedidos para confeitaria usando Spring Boot 3.2, PostgreSQL e Frontend HTML/CSS/JavaScript.

## Pré-requisitos

- Docker Desktop instalado
- VS Code (opcional)
- Porta 8080 e 5432 disponíveis

## Estrutura do Projeto

```
confeitaria-keity/
├── back-end/
│   ├── src/main/java/com/keity/confeitaria/
│   │   ├── ConfeitariaKeityApplication.java (Classe principal)
│   │   ├── controller/PedidoController.java
│   │   ├── model/Pedido.java
│   │   └── repository/PedidoRepository.java
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── pom.xml
│   └── Dockerfile
├── front-end/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── docker-compose.yml
```

## Como Rodar

### 1. Iniciar os Containers

Na raiz do projeto, execute:

```bash
docker-compose up --build
```

Isso irá:
- Construir a imagem do backend
- Iniciar PostgreSQL (porta 5432)
- Iniciar Spring Boot (porta 8080)
- Criar o banco de dados automaticamente

### 2. Acessar o Frontend

Abra `front-end/index.html` no navegador

Ou use a extensão Live Server do VS Code

### 3. Testar a API

```bash
# Listar todos os pedidos
curl http://localhost:8080/api/pedidos

# Criar um pedido
curl -X POST http://localhost:8080/api/pedidos \
  -H "Content-Type: application/json" \
  -d '{"nomeCliente":"João","tipoBolo":"Chocolatudo","fatias":30,"preco":250}'

# Deletar um pedido
curl -X DELETE http://localhost:8080/api/pedidos/1
```

## Endpoints da API

| Método | URL | Descrição |
|--------|-----|-----------|
| GET | `/api/pedidos` | Listar todos os pedidos |
| POST | `/api/pedidos` | Criar novo pedido |
| GET | `/api/pedidos/{id}` | Obter pedido específico |
| DELETE | `/api/pedidos/{id}` | Deletar pedido |

## Configuração do Banco de Dados

**Host:** db (docker internal) ou localhost (local)  
**Porta:** 5432  
**Usuário:** postgres  
**Senha:** postgres  
**Database:** confeitaria_keity  

## Parar os Containers

```bash
docker-compose down
```

Para remover volumes também:

```bash
docker-compose down -v
```

## Troubleshooting

### ⚠️ Erro de Fetch no Frontend

**O que significa "erro de fetch"?**

No frontend, quando aparece algo como:
- `TypeError: Failed to fetch`
- `CORS error`
- `net::ERR_CONNECTION_REFUSED`

👉 **O navegador não conseguiu conversar com o backend.**

#### ✅ CHECKLIST RÁPIDO (faça na ordem)

##### 1️⃣ O backend está realmente rodando?

Execute e procure por estas linhas:

```bash
docker-compose up --build
```

Você PRECISA ver algo parecido com:

```
Tomcat started on port 8080
Started ConfeitariaApplication
```

Se não apareceu, o fetch vai falhar. Se deu erro, cole-o aqui.

##### 2️⃣ Teste o backend direto no navegador (PASSO MAIS IMPORTANTE) ✨

Abra o navegador e vá em:

```
http://localhost:8080/api/pedidos
```

O que deve acontecer:

- **405 Method Not Allowed** → 👍 ISSO É BOM (endpoint existe)
- **404** → ❌ endpoint errado
- **Não abre nada** → ❌ backend não está no ar

📌 Anote exatamente o que aparece.

##### 3️⃣ URL do fetch (erro MAIS comum)

No seu `script.js`, confira se está exatamente assim:

```javascript
fetch("http://localhost:8080/api/pedidos", {
  method: "POST",
  // ...
})
```

❌ **NÃO use:**
- `db`
- `backend`
- IP do Docker
- `127.0.0.1` (em alguns casos)

✔ **Use `localhost`**, porque:
- O frontend está rodando fora do Docker
- O navegador acessa o backend pelo host

##### 4️⃣ CORS (outro erro MUITO comum)

No `back-end/src/main/java/com/keity/confeitaria/controller/PedidoController.java`, DEVE TER:

```java
@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "*")
public class PedidoController {
    // código...
}
```

Se não tiver `@CrossOrigin`:
👉 o navegador bloqueia o fetch, mesmo com backend funcionando.

##### 5️⃣ Porta errada

Confirme no `docker-compose.yml`:

```yaml
ports:
  - "8080:8080"
```

Se mudar a porta externa, o fetch também muda.

##### 6️⃣ Erro silencioso? Abra o DevTools 🔍

No navegador (Chrome/Edge/Firefox):

1. Pressione **F12**
2. Vá na aba **Console**
3. Clique em **Network**
4. Envie o formulário
5. 👉 Veja:
   - Status da requisição (200, 404, 500, CORS)
   - Mensagem exata do erro

📌 Cole aqui o erro literal que aparece no console.

#### 🧠 90% dos casos é UM desses

1️⃣ Backend não subiu  
2️⃣ Endpoint errado  
3️⃣ Falta de `@CrossOrigin`  
4️⃣ Porta errada  
5️⃣ Docker não terminou o build  

---

### Porta 8080 já em uso
```bash
docker-compose down
```

### Erro de conexão com banco
Verifique se o container postgres_keity está rodando:
```bash
docker ps
```

### Rebuild do backend
```bash
docker-compose up --build
```

## Tecnologias Utilizadas

- **Backend:** Spring Boot 3.2, Java 21, Spring Data JPA
- **Banco:** PostgreSQL 15
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Containerização:** Docker, Docker Compose

## Próximas Melhorias

- [ ] Adicionar validação de dados
- [ ] Implementar autenticação JWT
- [ ] Adicionar Swagger/OpenAPI
- [ ] Dockerizar frontend
- [ ] Adicionar testes unitários
- [ ] Implementar CI/CD com GitHub Actions
