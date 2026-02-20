"use client"

import {
  Clock,
  CheckCircle2,
  GitCompareArrows,
  FileSearch,
  ArrowRight,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type DesafioStatus =
  | "aguardando-traducao"
  | "em-matchmaking"
  | "match-aprovado"
  | "em-execucao"

interface Desafio {
  id: string
  titulo: string
  orcamento: string
  status: DesafioStatus
  dataCriacao: string
}

const desafios: Desafio[] = [
  {
    id: "DSF-2026-047",
    titulo: "Estabilizacao de Composto Bioativo para Cosmeticos",
    orcamento: "R$ 250.000",
    status: "em-execucao",
    dataCriacao: "12/01/2026",
  },
  {
    id: "DSF-2026-052",
    titulo: "Desenvolvimento de Bioplastico a partir de Residuos Agroindustriais",
    orcamento: "R$ 180.000",
    status: "em-matchmaking",
    dataCriacao: "28/01/2026",
  },
  {
    id: "DSF-2026-058",
    titulo: "Otimizacao de Processo Fermentativo para Etanol 2G",
    orcamento: "R$ 320.000",
    status: "aguardando-traducao",
    dataCriacao: "05/02/2026",
  },
  {
    id: "DSF-2026-061",
    titulo: "Identificacao de Biomarcadores para Diagnostico Rapido",
    orcamento: "R$ 150.000",
    status: "match-aprovado",
    dataCriacao: "10/02/2026",
  },
  {
    id: "DSF-2026-063",
    titulo: "Encapsulamento de Probioticos para Racao Animal",
    orcamento: "R$ 200.000",
    status: "aguardando-traducao",
    dataCriacao: "14/02/2026",
  },
]

function getStatusConfig(status: DesafioStatus) {
  switch (status) {
    case "aguardando-traducao":
      return {
        label: "Aguardando Traducao",
        icon: Clock,
        className: "border-amber-200 bg-amber-50 text-amber-800",
      }
    case "em-matchmaking":
      return {
        label: "Em Matchmaking",
        icon: GitCompareArrows,
        className: "border-blue-200 bg-blue-50 text-blue-800",
      }
    case "match-aprovado":
      return {
        label: "Match Aprovado",
        icon: CheckCircle2,
        className: "border-lime/30 bg-lime/10 text-navy",
      }
    case "em-execucao":
      return {
        label: "Em Execucao",
        icon: FileSearch,
        className: "border-lime/40 bg-lime/15 text-navy",
      }
  }
}

export function IndustriaMeusDesafios() {
  const statusCounts = {
    total: desafios.length,
    aguardando: desafios.filter((d) => d.status === "aguardando-traducao").length,
    matchmaking: desafios.filter((d) => d.status === "em-matchmaking").length,
    aprovado: desafios.filter((d) => d.status === "match-aprovado").length,
    execucao: desafios.filter((d) => d.status === "em-execucao").length,
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Meus Desafios</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Acompanhe o status de todas as suas demandas de P&D
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card className="border-border shadow-sm">
          <CardContent className="py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Total
            </p>
            <p className="mt-1 text-2xl font-bold text-navy">{statusCounts.total}</p>
          </CardContent>
        </Card>
        <Card className="border-amber-200 shadow-sm">
          <CardContent className="py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-700">
              Aguardando
            </p>
            <p className="mt-1 text-2xl font-bold text-amber-800">{statusCounts.aguardando}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-200 shadow-sm">
          <CardContent className="py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-700">
              Matchmaking
            </p>
            <p className="mt-1 text-2xl font-bold text-blue-800">{statusCounts.matchmaking}</p>
          </CardContent>
        </Card>
        <Card className="border-lime/30 shadow-sm">
          <CardContent className="py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-navy/70">
              Em Execucao
            </p>
            <p className="mt-1 text-2xl font-bold text-navy">{statusCounts.execucao}</p>
          </CardContent>
        </Card>
      </div>

      {/* Desafios table */}
      <Card className="border-border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-navy">
            Lista de Desafios
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  ID
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Titulo
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Orcamento
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Data
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Status
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Acao
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {desafios.map((desafio) => {
                const statusConfig = getStatusConfig(desafio.status)
                const StatusIcon = statusConfig.icon
                return (
                  <TableRow key={desafio.id}>
                    <TableCell className="font-mono text-xs text-navy">
                      {desafio.id}
                    </TableCell>
                    <TableCell className="max-w-[300px] text-sm font-medium text-navy">
                      {desafio.titulo}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {desafio.orcamento}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {desafio.dataCriacao}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`gap-1 text-[11px] ${statusConfig.className}`}
                      >
                        <StatusIcon className="size-3" />
                        {statusConfig.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs text-navy hover:text-lime">
                        Ver Detalhes
                        <ArrowRight className="size-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
