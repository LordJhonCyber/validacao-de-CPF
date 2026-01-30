# CPF Validator (Azure Functions)

Microserviço **serverless** na **Azure Functions v4** (Node.js 20) para **validação de CPF** via HTTP.

## ✅ Endpoints

- **GET**: `/api/validateCPF?cpf=529.982.247-25`
- **POST**: `/api/validateCPF` com body JSON:
  ```json
  { "cpf": "529.982.247-25" }
  ```

## ✅ Respostas

- **200** (válido)
  ```json
  { "input":"529.982.247-25", "cpf":"52998224725", "valid": true }
  ```

- **400** (inválido)
  ```json
  { "input":"111.111.111-11", "cpf":"11111111111", "valid": false, "reason":"CPF inválido (dígitos repetidos)." }
  ```

## ▶️ Rodar local

### Pré-requisitos
- Node.js 20+
- [Azure Functions Core Tools](https://learn.microsoft.com/azure/azure-functions/functions-run-local)

### Instalar e executar
```bash
npm install
npm start
```

A API ficará disponível em:
- `http://localhost:7071/api/validateCPF?cpf=529.982.247-25`

## ☁️ Publicar na Azure

> Requer Azure CLI e uma Function App criada.

```bash
func azure functionapp publish <NOME_DA_FUNCTION_APP>
```

## 🔐 Produção (recomendado)
- Colocar **Azure API Management** na frente para rate limit, autenticação e observabilidade.
- Restringir CORS para domínios permitidos.

---

**Autor**: Jhon Wictor da Silva Melo
