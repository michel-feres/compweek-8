<template>
  <div class="container">
    <h1>Cadastro de Produtos</h1>
    <form @submit.prevent="gravarProduto()" class="form">
      <label>ID:</label>
      <input type="text" v-model="produto.idProduto" readonly />
      <label>Nome:</label>
      <input type="text" v-model="produto.nomeProduto" required />
      <label>Descrição:</label>
      <input type="text" v-model="produto.descricaoProduto" required />
      <button type="submit" class="btn primary">Cadastrar</button>
    </form>

    <table class="tabela">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Descrição</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="produto in produtos" :key="produto.idProduto">
          <td>{{ produto.idProduto }}</td>
          <td>{{ produto.nomeProduto }}</td>
          <td>{{ produto.descricaoProduto }}</td>
          <td>
            <button type="button" class="btn edit" @click="consultarProduto(produto.idProduto)">Editar</button>
            <button type="button" class="btn delete" @click="excluirProduto(produto.idProduto)">Deletar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import axios from 'axios'
import { onMounted, ref } from "vue"

const produto = ref({
  idProduto: "",
  nomeProduto: "",
  descricaoProduto: ""
})

const produtos: any = ref([])

onMounted(() => {
  listarProdutos()
})

function consultarProduto(idProduto: number) {
  axios.get(`http://localhost:8080/produto/${idProduto}`).then((res) => {
    produto.value = res.data
  }).catch((error) => {
    alert(error.response.data.mensagem)
  })
}

function excluirProduto(idProduto: number) {
  axios.delete(`http://localhost:8080/produto/${idProduto}`).then((res) => {
    alert(res.data.mensagem)
    listarProdutos()
  }).catch((error) => {
    alert(error.response.data.mensagem)
  })
}

function listarProdutos() {
  axios.get("http://localhost:8080/produto").then((res) => {
    produtos.value = res.data
  }).catch((error) => {
    alert(error.response.data.mensagem)
  })
}

function gravarProduto() {
  if (produto.value.idProduto) {
    axios.put(`http://localhost:8080/produto/${produto.value.idProduto}`, produto.value).then((res) => {
      alert(res.data.mensagem)
      listarProdutos()
      produto.value = { idProduto: "", nomeProduto: "", descricaoProduto: "" }
    }).catch((error) => {
      alert(error.response.data.mensagem)
    })
  } else {
    axios.post("http://localhost:8080/produto", produto.value).then((res) => {
      alert(res.data.mensagem)
      listarProdutos()
      produto.value = { idProduto: "", nomeProduto: "", descricaoProduto: "" }
    }).catch((error) => {
      alert(error.response.data.mensagem)
    })
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');

html,
body,
#app {
  background-color: #121212;
  /* ou a cor escura que quiser */
  height: 100%;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}
</style>

<style scoped>

* {
  box-sizing: border-box;
  font-family: "Montserrat", sans-serif;
  background: #202020;
}

.container {
  max-width: 900px;
  margin: 40px auto;
  background: #1e1e1e;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
}

h1 {
  text-align: center;
  margin-bottom: 25px;
  color: #00d4ff;
}

.form {
  display: grid;
  gap: 10px;
  margin-bottom: 30px;
}

label {
  font-weight: 500;
  color: #fff;
}

input {
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #2a2a2a;
  color: #fff;
  outline: none;
  transition: 0.3s;
}

input:focus {
  background: #333;
  box-shadow: 0 0 0 2px #00d4ff;
}

.btn {
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
  font-weight: 600;
}

.btn.primary {
  background: #00d4ff;
  color: #000;
}

.btn.primary:hover {
  background: #00b4d8;
}

.btn.edit {
  background: #4caf50;
  color: #fff;
}

.btn.edit:hover {
  background: #45a049;
}

.btn.delete {
  background: #f44336;
  color: #fff;
  margin: 12px;
}

.btn.delete:hover {
  background: #e53935;
}

.tabela {
  width: 100%;
  border-collapse: collapse;
  color: #fff;
}

.tabela th,
.tabela td {
  padding: 12px;
  text-align: center;
}

.tabela th {
  background: #00d4ff;
  color: #000;
}

.tabela tr:nth-child(even) {
  background: #2a2a2a;
}

.tabela tr:hover {
  background: #333;
}
</style>