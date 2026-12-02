# Biblioteca de Conselhos — Backend

API REST desenvolvida com **Node.js, Express e MongoDB**, responsável pelo gerenciamento dos conselhos utilizados pelo aplicativo Biblioteca de Conselhos.

## Funcionalidades

- Cadastro de conselhos.
- Listagem de todos os conselhos.
- Busca de conselho por ID.
- Atualização de conselhos.
- Exclusão de conselhos.
- Persistência dos dados no MongoDB.

## Tecnologias utilizadas

- Node.js
- Express
- JavaScript
- MongoDB Atlas
- Mongoose
- dotenv
- CORS

## Requisitos

- Node.js instalado.
- npm instalado.
- Conta e banco de dados configurados no MongoDB Atlas.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/flavinhogs/conselhos-api.git
```

Acesse a pasta:

```bash
cd conselhos-api
```

Instale as dependências:

```bash
npm install
```

## Configuração do ambiente

Crie um arquivo chamado `.env` na raiz do projeto.

Adicione as seguintes variáveis:

```env
MONGODB_URI=sua_string_de_conexao_do_mongodb
PORT=3000
```

Substitua o valor de `MONGODB_URI` pela string de conexão do seu próprio banco de dados MongoDB Atlas.

**Importante:** o arquivo `.env` contém informações privadas e não deve ser enviado ao GitHub.

## Execução

Para iniciar o servidor em modo de desenvolvimento:

```bash
npm run dev
```

Ou para iniciar normalmente:

```bash
npm start
```

Quando a conexão com o banco de dados for estabelecida, o servidor estará disponível em:

```text
http://localhost:3000
```

A rota inicial da API pode ser acessada em:

```text
http://localhost:3000/
```

## Endpoints da API

Base URL: `http://localhost:3000/api/conselhos`

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/conselhos` | Lista todos os conselhos |
| GET | `/api/conselhos/:id` | Busca um conselho por ID |
| POST | `/api/conselhos` | Cadastra um conselho |
| PUT | `/api/conselhos/:id` | Atualiza um conselho |
| DELETE | `/api/conselhos/:id` | Exclui um conselho |

### Exemplo de cadastro

Requisição POST:

```json
{
  "titulo": "Nunca pare de aprender",
  "texto": "Cada experiência é uma oportunidade de crescimento.",
  "categoria": "Desenvolvimento pessoal"
}
```

## Estrutura do projeto

```text
config/
└── database.js

controllers/
└── conselhoController.js

models/
└── Conselho.js

routes/
└── conselhoRoutes.js

server.js
package.json
```

- **config:** configuração da conexão com o banco de dados.
- **controllers:** implementação das operações e regras de negócio.
- **models:** definição da estrutura dos documentos armazenados no MongoDB.
- **routes:** definição dos endpoints da API.
- **server.js:** configuração e inicialização do servidor Express.

## Integração com o frontend

A API fornece os dados utilizados pelo aplicativo React Native. O frontend realiza requisições HTTP para acessar os endpoints, enquanto o backend processa as operações e interage com o MongoDB.

## Contexto

Desenvolvido como projeto acadêmico de Análise e Desenvolvimento de Sistemas.