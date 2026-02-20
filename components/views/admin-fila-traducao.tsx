"use client"

import { useState } from "react"
import {
  ArrowRight,
  FlaskConical,
  Factory,
  Pencil,
  Save,
  Plus,
  Trash2,
  FileText,
  Clock,
  CheckCircle2,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Marco {
  id: number
  fase: string
  descricao: string
}

interface DemandaBruta {
  id: string
  industria: string
  titulo: string
  demanda: string
  orcamento: string
  dataCriacao: string
  status: "pendente" | "em-traducao" | "traduzido"
}

const filaItems: DemandaBruta[] = [
  {
    id: "DSF-2026-058",
    industria: "EtanolBR S.A.",
    titulo: "Otimizacao de Processo Fermentativo para Etanol 2G",
    demanda:
      "Temos uma planta piloto de etanol de segunda geracao que opera com bagaco de cana. O rendimento atual e de apenas 65% do teorico. Precisamos otimizar o pre-tratamento enzimatico e as condicoes de fermentacao para atingir pelo menos 85% de rendimento. O processo deve ser escalavel para planta industrial de 100.000L.",
    orcamento: "R$ 320.000",
    dataCriacao: "05/02/2026",
    status: "pendente",
  },
  {
    id: "DSF-2026-063",
    industria: "NutriPet Ltda",
    titulo: "Encapsulamento de Probioticos para Racao Animal",
    demanda:
      "Nossos probioticos perdem viabilidade durante o processo de peletizacao da racao (80-90C). Precisamos de uma tecnologia de encapsulamento que mantenha pelo menos 10^8 UFC/g apos processamento termico e armazenamento por 6 meses.",
    orcamento: "R$ 200.000",
    dataCriacao: "14/02/2026",
    status: "pendente",
  },
  {
    id: "DSF-2026-052",
    industria: "PlastiVerde S.A.",
    titulo: "Bioplastico de Alto Desempenho a partir de Biomassa Residual",
    demanda:
      "Buscamos desenvolver bioplastico com propriedades mecanicas similares ao polipropileno utilizando residuos da industria sucroalcooleira. Precisamos que o material tenha resistencia a tracao >30 MPa e elongacao >200%.",
    orcamento: "R$ 180.000",
    dataCriacao: "28/01/2026",
    status: "em-traducao",
  },
]

export function AdminFilaTraducao() {
  const [selectedItem, setSelectedItem] = useState<DemandaBruta | null>(filaItems[0])
  const [marcos, setMarcos] = useState<Marco[]>([
    {
      id: 1,
      fase: "Sprint 1",
      descricao: "",
    },
  ])
  const [editing, setEditing] = useState<number | null>(null)
  const [editText, setEditText] = useState("")
  const [editFase, setEditFase] = useState("")
  const [translated, setTranslated] = useState(false)

  const handleEdit = (marco: Marco) => {
    setEditing(marco.id)
    setEditText(marco.descricao)
    setEditFase(marco.fase)
  }

  const handleSave = (id: number) => {
    setMarcos(
      marcos.map((m) =>
        m.id === id ? { ...m, descricao: editText, fase: editFase } : m
      )
    )
    setEditing(null)
  }

  const addMarco = () => {
    const newId = Math.max(...marcos.map((m) => m.id), 0) + 1
    const newMarco: Marco = {
      id: newId,
      fase: `Sprint ${newId}`,
      descricao: "",
    }
    setMarcos([...marcos, newMarco])
    setEditing(newId)
    setEditText("")
    setEditFase(newMarco.fase)
  }

  const removeMarco = (id: number) => {
    setMarcos(marcos.filter((m) => m.id !== id))
  }

  const handleTranslate = () => {
    setTranslated(true)
    setTimeout(() => setTranslated(false), 3000)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Fila de Traducao</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Traduza as demandas brutas da industria em marcos cientificos estruturados.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
        {/* Queue list */}
        <div className="flex flex-col gap-2">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Demandas na Fila ({filaItems.length})
          </p>
          {filaItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedItem(item)
                setTranslated(false)
              }}
              className={`flex flex-col gap-1 rounded-lg border p-3 text-left transition-colors ${
                selectedItem?.id === item.id
                  ? "border-lime bg-lime/5"
                  : "border-border bg-card hover:border-lime/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-muted-foreground">
                  {item.id}
                </span>
                <Badge
                  variant="outline"
                  className={`text-[10px] ${
                    item.status === "pendente"
                      ? "border-amber-200 bg-amber-50 text-amber-800"
                      : item.status === "em-traducao"
                      ? "border-blue-200 bg-blue-50 text-blue-800"
                      : "border-lime/40 bg-lime/10 text-navy"
                  }`}
                >
                  {item.status === "pendente" && "Pendente"}
                  {item.status === "em-traducao" && "Em Traducao"}
                  {item.status === "traduzido" && "Traduzido"}
                </Badge>
              </div>
              <p className="text-sm font-medium text-navy">{item.titulo}</p>
              <p className="text-[11px] text-muted-foreground">{item.orcamento}</p>
            </button>
          ))}
        </div>

        {/* Translation workspace */}
        {selectedItem && (
          <Card className="border-border shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold text-navy">
                  {selectedItem.titulo}
                </CardTitle>
                <Badge variant="outline" className="font-mono text-[10px] text-muted-foreground">
                  {selectedItem.id}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-0 xl:grid-cols-[1fr_auto_1fr]">
                {/* Industry demand - Left */}
                <div className="rounded-xl border border-border bg-secondary/50 p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <Factory className="size-4 text-navy" />
                    <span className="text-xs font-bold uppercase tracking-wider text-navy">
                      Demanda da Industria (Texto Bruto)
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">
                    {selectedItem.demanda}
                  </p>
                  <div className="mt-4 flex items-center gap-4 border-t border-border pt-3">
                    <div className="flex items-center gap-1.5">
                      <FileText className="size-3.5 text-muted-foreground" />
                      <span className="text-[11px] text-muted-foreground">
                        Orcamento: <strong className="text-navy">{selectedItem.orcamento}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="size-3.5 text-muted-foreground" />
                      <span className="text-[11px] text-muted-foreground">
                        {selectedItem.dataCriacao}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Arrow divider */}
                <div className="flex items-center justify-center px-4 py-4 xl:py-0">
                  <div className="flex size-10 items-center justify-center rounded-full bg-lime">
                    <ArrowRight className="size-5 text-navy" />
                  </div>
                </div>

                {/* Scientific milestones - Right */}
                <div className="rounded-xl border border-lime/30 bg-lime/5 p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FlaskConical className="size-4 text-navy" />
                      <span className="text-xs font-bold uppercase tracking-wider text-navy">
                        Marcos Cientificos / Sprints
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 gap-1 border-lime/30 text-[11px] text-navy hover:bg-lime/10"
                      onClick={addMarco}
                    >
                      <Plus className="size-3" />
                      Adicionar Marco
                    </Button>
                  </div>
                  <div className="flex flex-col gap-3">
                    {marcos.map((marco) => (
                      <div
                        key={marco.id}
                        className="rounded-lg border border-border bg-card p-3"
                      >
                        {editing === marco.id ? (
                          <div className="flex flex-col gap-2">
                            <Input
                              className="h-8 text-xs font-bold"
                              value={editFase}
                              onChange={(e) => setEditFase(e.target.value)}
                              placeholder="Nome da fase (ex: Sprint 1: Caracterizacao)"
                            />
                            <textarea
                              className="w-full rounded-md border border-lime/40 bg-card p-2 text-xs leading-relaxed text-foreground outline-none focus:border-lime focus:ring-1 focus:ring-lime/50"
                              rows={4}
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              placeholder="Descreva o marco cientifico, entregaveis esperados e criterios de aceitacao..."
                            />
                            <div className="flex items-center justify-between">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-7 gap-1 text-destructive hover:text-destructive"
                                onClick={() => removeMarco(marco.id)}
                              >
                                <Trash2 className="size-3" />
                                Remover
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-7 gap-1 text-lime hover:text-navy"
                                onClick={() => handleSave(marco.id)}
                              >
                                <Save className="size-3" />
                                Salvar
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="mb-1.5 flex items-center justify-between">
                              <span className="text-xs font-bold text-navy">
                                {marco.fase}
                              </span>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-7 gap-1 text-muted-foreground hover:text-navy"
                                onClick={() => handleEdit(marco)}
                              >
                                <Pencil className="size-3" />
                                Editar
                              </Button>
                            </div>
                            <p className="text-xs leading-relaxed text-foreground/80">
                              {marco.descricao || (
                                <span className="italic text-muted-foreground">
                                  Clique em Editar para definir este marco...
                                </span>
                              )}
                            </p>
                          </>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Translate action */}
                  <div className="mt-4">
                    {translated ? (
                      <div className="flex items-center gap-2 rounded-lg bg-lime/15 px-3 py-2">
                        <CheckCircle2 className="size-4 text-lime" />
                        <span className="text-xs font-medium text-navy">
                          Traducao salva! Desafio enviado para a Vitrine.
                        </span>
                      </div>
                    ) : (
                      <Button
                        className="w-full bg-lime font-semibold text-navy hover:bg-lime-light"
                        onClick={handleTranslate}
                      >
                        <CheckCircle2 className="mr-2 size-4" />
                        Salvar Traducao e Publicar na Vitrine
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
