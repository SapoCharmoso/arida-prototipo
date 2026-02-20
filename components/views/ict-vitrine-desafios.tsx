"use client"

import { useState } from "react"
import {
  FlaskConical,
  Target,
  TrendingUp,
  CheckCircle2,
  Send,
  Search,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface DesafioTraduzido {
  id: string
  titulo: string
  resumo: string
  trlDesejado: number
  marcos: string[]
  area: string
  aplicado: boolean
}

const desafiosTraduzidos: DesafioTraduzido[] = [
  {
    id: "DSF-2026-047",
    titulo: "Estabilizacao de Composto Bioativo por Nanoencapsulacao",
    resumo:
      "Busca-se um laboratorio capaz de desenvolver sistema de nanoencapsulacao para preservar atividade antioxidante de extrato vegetal por 18+ meses em formulacao cosmetica.",
    trlDesejado: 6,
    marcos: [
      "Caracterizacao fitoquimica completa via HPLC-MS",
      "Desenvolvimento do protocolo de nanoencapsulacao (eficiencia >90%)",
      "Estudo de estabilidade acelerada (40C/75% UR, 6 meses)",
    ],
    area: "Nanotecnologia",
    aplicado: false,
  },
  {
    id: "DSF-2026-052",
    titulo: "Bioplastico de Alto Desempenho a partir de Biomassa Residual",
    resumo:
      "Necessita-se desenvolver processo de producao de bioplastico com propriedades mecanicas comparaveis ao polipropileno, utilizando residuos da industria sucroalcooleira.",
    trlDesejado: 5,
    marcos: [
      "Caracterizacao e pre-tratamento da biomassa residual",
      "Sintese e otimizacao do biopolimero (DOE)",
      "Testes mecanicos comparativos (ASTM D638)",
    ],
    area: "Quimica Verde",
    aplicado: false,
  },
  {
    id: "DSF-2026-061",
    titulo: "Biomarcadores Salivares para Diagnostico Rapido de Dengue",
    resumo:
      "Desenvolvimento de panel de biomarcadores salivares para teste rapido (<15 min) de dengue com sensibilidade >95%, visando uso em unidades basicas de saude.",
    trlDesejado: 4,
    marcos: [
      "Identificacao de biomarcadores candidatos via proteomica",
      "Validacao do panel com amostras clinicas (n>200)",
      "Prototipagem do dispositivo de teste rapido",
    ],
    area: "Diagnostico Molecular",
    aplicado: false,
  },
  {
    id: "DSF-2026-070",
    titulo: "Biocontrole de Pragas com Fungos Entomopatogenicos",
    resumo:
      "Isolamento e formulacao de fungo entomopatogenico para controle biologico de broca-do-cafe, com viabilidade minima de 12 meses em condicoes tropicais.",
    trlDesejado: 7,
    marcos: [
      "Isolamento e selecao de cepas promissoras",
      "Desenvolvimento de formulacao estavel (WP ou SC)",
      "Ensaios de campo controlado com avaliacao de eficacia",
    ],
    area: "Biocontrole",
    aplicado: false,
  },
]

function getTRLColor(trl: number) {
  if (trl <= 3) return "border-amber-200 bg-amber-50 text-amber-800"
  if (trl <= 6) return "border-blue-200 bg-blue-50 text-blue-800"
  return "border-lime/40 bg-lime/10 text-navy"
}

export function IctVitrineDesafios() {
  const [desafios, setDesafios] = useState(desafiosTraduzidos)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAplicar = (id: string) => {
    setDesafios(desafios.map((d) => (d.id === id ? { ...d, aplicado: true } : d)))
  }

  const filtered = desafios.filter(
    (d) =>
      searchQuery === "" ||
      d.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.area.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Vitrine de Desafios</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Desafios traduzidos pela equipe ARIDA, prontos para aplicacao. A identidade da industria esta protegida.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-lg">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar desafios por titulo ou area..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-10 pl-10"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filtered.map((desafio) => (
          <Card
            key={desafio.id}
            className="border-border shadow-sm transition-shadow hover:shadow-md"
          >
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-navy/5">
                    <FlaskConical className="size-5 text-navy" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-sm font-semibold text-navy leading-snug">
                      {desafio.titulo}
                    </CardTitle>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge variant="secondary" className="text-[10px]">
                        {desafio.area}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-[10px] font-bold ${getTRLColor(desafio.trlDesejado)}`}
                      >
                        TRL {desafio.trlDesejado}
                      </Badge>
                    </div>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                  {desafio.id}
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <p className="text-xs leading-relaxed text-foreground/80">
                {desafio.resumo}
              </p>

              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <Target className="size-3" />
                  Marcos Cientificos Exigidos
                </p>
                <ul className="flex flex-col gap-1">
                  {desafio.marcos.map((marco, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-foreground"
                    >
                      <TrendingUp className="mt-0.5 size-3 shrink-0 text-lime" />
                      <span>{marco}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {desafio.aplicado ? (
                <div className="flex items-center gap-2 rounded-lg bg-lime/10 px-3 py-2">
                  <CheckCircle2 className="size-4 text-lime" />
                  <span className="text-xs font-medium text-navy">
                    Aplicacao enviada com sucesso!
                  </span>
                </div>
              ) : (
                <Button
                  className="mt-1 w-full bg-lime font-semibold text-navy hover:bg-lime-light"
                  onClick={() => handleAplicar(desafio.id)}
                >
                  <Send className="mr-1.5 size-4" />
                  Aplicar para este Desafio
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center">
          <Search className="mb-3 size-10 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">
            Nenhum desafio encontrado
          </p>
          <p className="mt-1 text-xs text-muted-foreground/60">
            Tente ajustar seus termos de busca
          </p>
        </div>
      )}
    </div>
  )
}
