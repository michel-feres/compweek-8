import express, { Request, Response } from 'express'
import cors from "cors"
import { PrismaClient } from "./src/database"

const app = express()
const prismaClient = new PrismaClient()
app.use(express.json())
app.use(cors({
    origin: '*'
}))

app.post("/produto", (req: Request, res: Response) => {
    try {
        const { nomeProduto, descricaoProduto } = req.body
        prismaClient.produto.create({
            data: {
                nomeProduto,
                descricaoProduto
            }
        }).then(() => {
            res.status(200).json({
                mensagem: "Produto criado com sucesso",
            }).end()
        }).catch(() => {
            res.status(500).json({
                mensagem: "Erro ao criar produto",
            }).end()
        })
    } catch {
        res.status(400).json({
            mensagem: "Dados do produto incompletos",
        }).end()
    }
})

app.put("/produto/:idProduto", (req: Request, res: Response) => {
    try {
        const { nomeProduto, descricaoProduto } = req.body
        const idProduto = Number(req.params.idProduto)
        prismaClient.produto.update({
            data: {
                nomeProduto,
                descricaoProduto
            },
            where: {
                idProduto
            }
        }).then(() => {
            res.status(200).json({
                mensagem: "Produto atualizado com sucesso",
            }).end()
        }).catch(() => {
            res.status(500).json({
                mensagem: "Erro ao atualizar produto",
            }).end()
        })
    } catch {
        res.status(400).json({
            mensagem: "Dados do produto incompletos",
        }).end()
    }
})

app.get("/produto/:idProduto", (req: Request, res: Response) => {
    try {
        const idProduto = Number(req.params.idProduto)
        prismaClient.produto.findFirst({
            where: {
                idProduto
            }
        }).then((produto) => {
            res.status(200).json(produto).end()
        }).catch(() => {
            res.status(500).json({
                mensagem: "Erro ao atualizar produto",
            }).end()
        })
    } catch {
        res.status(400).json({
            mensagem: "Dados do produto incompletos",
        }).end()
    }
})

app.get("/produto", (req: Request, res: Response) => {
    try {
        prismaClient.produto.findMany().then((produtos) => {
            res.status(200).json(produtos).end()
        }).catch(() => {
            res.status(500).json({
                mensagem: "Erro ao listar produtos",
            }).end()
        })
    } catch {
        res.status(400).json({
            mensagem: "Dados do produto incompletos",
        }).end()
    }
})

app.delete("/produto/:idProduto", (req: Request, res: Response) => {
    try {
        const idProduto = Number(req.params.idProduto)
        prismaClient.produto.delete({
            where: {
                idProduto
            }
        }).then(() => {
            res.status(200).json({
                mensagem: "Produto deletado com sucesso",
            }).end()
        }).catch(() => {
            res.status(500).json({
                mensagem: "Erro ao deletar produto",
            }).end()
        })
    } catch {
        res.status(400).json({
            mensagem: "Dados do produto incompletos",
        }).end()
    }
})

app.listen(8080, () => console.log("Servidor rodando na porta 8080"))