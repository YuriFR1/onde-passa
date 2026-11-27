# OndePassa

## Integrante

- Yuri Furtado Rodrigues - RA 2040482323056


# Como executar

## Backend

1. Entre na pasta backend:
```bash
cd backend
```

2. instale as dependências:
```bash
npm install
```

3. Crie um arquivo `.env`. e cole o seguinte contéudo: TMDB_TOKEN=

4. Acesse o site https://www.themoviedb.org/, entre na sua conta e vá até as configurações de API. Copie o API Read Access Token e coloque no arquivo `.env`:

Ele ficará assim:
TMDB_TOKEN=seu_token

5. Execute o backend:
```bash
npm run dev
```

### Aplicativo

1. Abra outro terminal na raiz do projeto e acesse a pasta `mobile`:
```bash
   cd mobile
   ```

2. Instale as dependências:
```bash
   npm install
   ```

3. Inicie o Expo:
```bash
   npx expo start
   ```

4. Ele irá mostrar o IP do seu computadoror no terminal. 
Por exemplo, se aparecer `exp://111.111.11.1:8081`, o IP será `111.111.11.1`.

5. Abra o arquivo `src/utils/backendClient.js` e altere o IP da baseURL para o seu IP.

O arquivo tem que ficar exatamente assim: 

import axios from 'axios'

export default axios.create({
  baseURL: 'http://SeuIP:3000/',
})

6. Com o celular e o computador conectados à mesma rede Wi-Fi, abra o Expo Go e escaneie o QR Code para a aplicação começar a rodar.
