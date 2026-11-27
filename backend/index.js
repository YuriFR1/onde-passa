
require('dotenv').config()
const axios = require('axios')
const cors = require('cors')
const express = require('express')
const app = express()

app.use(cors())
app.use(express.json())

const chaveAPI = process.env.TMDB_TOKEN

const tmdbClient = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    Authorization: `Bearer ${chaveAPI}`
  },
  params: {
    language: 'pt-BR'
  }
})

const simplificarFilme = (filme) => {
  return {
    id: filme.id,
    titulo: filme.title,
    ano: filme.release_date ? filme.release_date.substring(0, 4) : null,
    nota: Math.round(filme.vote_average * 10) / 10,
    poster: filme.poster_path ? `https://image.tmdb.org/t/p/w342${filme.poster_path}` : null
  }
}

const simplificarProvedores = (provedores) => {
  if (!provedores) {
    return []
  }

  return provedores.map((provedor) => {
    return {
      nome: provedor.provider_name,
      logo: `https://image.tmdb.org/t/p/w92${provedor.logo_path}`
    }
  })
}

app.get('/', (req, res) => {
res.json({app: 'OndePassa', status: 'online'}) })

app.get('/em-alta', async (req, res) => {
  try {
    const result = await tmdbClient.get('/trending/movie/week')
    const filmes = result.data.results.map((filme) => simplificarFilme(filme))
    res.json(filmes)
  } catch (erro) {
    console.log(erro.message)
    res.status(502).json({mensagem: 'Não foi possível consultar o catálogo de filmes.'})
  } })

app.get('/filmes', async (req, res) => {
  const busca = req.query.busca

  if (!busca || busca.trim() === '') {
    return res.status(400).json({mensagem: 'Informe o título de um filme.'})
  }

  const termo = busca.trim()
  console.log(`Busca: ${termo}`)

try {
 const result = await tmdbClient.get('/search/movie', {
      params: {
        query: termo,
        include_adult: false
      }
    })

    const filmes = result.data.results.map((filme) => simplificarFilme(filme))
        res.json(filmes)
  }     catch (erro) {
        console.log(erro.message)
        res.status(502).json({mensagem: 'Não foi possível consultar o catálogo de filmes.'})
  }
})


app.get('/filme', async (req, res) => {
  const id = req.query.id

  if (!id) {
    return res.status(400).json({mensagem: 'Informe o id do filme.'})
  }

  try {
    const result = await tmdbClient.get(`/movie/${id}`, {
      params: {
        append_to_response: 'watch/providers'
      }
    })

    const filme = result.data

    let provedores = {}

    if (filme['watch/providers'] && filme['watch/providers'].results && filme['watch/providers'].results.BR) {
      provedores = filme['watch/providers'].results.BR
    }

const detalhes = simplificarFilme(filme)
    detalhes.duracao = filme.runtime ? filme.runtime : null
    detalhes.generos = filme.genres.map((genero) => genero.name)
    detalhes.sinopse = filme.overview ? filme.overview : null
    detalhes.fundo = filme.backdrop_path ? `https://image.tmdb.org/t/p/w780${filme.backdrop_path}` : null

    detalhes.ondeAssistir = {
      assinatura: simplificarProvedores(provedores.flatrate),
      aluguel: simplificarProvedores(provedores.rent),
      compra: simplificarProvedores(provedores.buy)
    }

    res.json(detalhes)
  } catch (erro) {
    console.log(erro.message)

    if (erro.response && erro.response.status === 404) {
      return res.status(404).json({mensagem: 'Filme não encontrado.'})
    }

 res.status(502).json({mensagem: 'Não foi possível consultar o catálogo de filmes.'})
  }
})

const port = 3000
app.listen(port, () => {
  console.log(`Backend do OndePassa no ar. Porta: ${port}`)
})
