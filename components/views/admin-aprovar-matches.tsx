"use client"

import { useState } from "react"
import {
  CheckCircle2,
  XCircle,
  EyeOff,
  FlaskConical,
  Factory,
  ShieldCheck,
  Star,
  Award,
  Trophy,
  Medal,
  Upload,
  FileCheck,
  X,
  File,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface MatchCandidate {
  id: string
  desafioId: string
  desafioTitulo: string
  industria: string
  labNome: string
  labICT: string
  labTRL: number
  score: number
  expertiseMatch: string[]
  equipamentosMatch: string[]
  ranking: 1 | 2 | 3
}

const topMatches: MatchCandidate[] = [
  {
    id: "MCH-001",
    desafioId: "DSF-2026-047",
    desafioTitulo: "Estabilizacao de Composto Bioativo por Nanoencapsulacao",
    industria: "FarmaCorp S.A.",
    labNome: "Centro de Nanobiotecnologia",
    labICT: "USP",
    labTRL: 7,
    score: 95,
    expertiseMatch: ["Nanoencapsulacao", "Caracterizacao de Nanoparticulas", "Estabilidade"],
    equipamentosMatch: ["MEV", "DLS", "Liofilizador", "HPLC"],
    ranking: 1,
  },
  {
    id: "MCH-002",
    desafioId: "DSF-2026-047",
    desafioTitulo: "Estabilizacao de Composto Bioativo por Nanoencapsulacao",
    industria: "FarmaCorp S.A.",
    labNome: "Lab. de Quimica Verde",
    labICT: "UNESP",
    labTRL: 6,
    score: 88,
    expertiseMatch: ["Quimica Verde", "Polimeros Biodegradaveis"],
    equipamentosMatch: ["Reator Continuo", "Ensaios Mecanicos", "FTIR"],
    ranking: 2,
  },
  {
    id: "MCH-003",
    desafioId: "DSF-2026-047",
    desafioTitulo: "Estabilizacao de Composto Bioativo por Nanoencapsulacao",
    industria: "FarmaCorp S.A.",
    labNome: "Lab. de Genomica Funcional",
    labICT: "UFRJ",
    labTRL: 5,
    score: 82,
    expertiseMatch: ["Proteomica", "Diagnostico Molecular"],
    equipamentosMatch: ["Sequenciador NGS", "PCR Real-Time", "ELISA"],
    ranking: 3,
  },
]

const rankingConfig = {
  1: {
    label: "1o Lugar",
    border: "border-amber-400",
    bg: "bg-amber-50",
    headerBg: "bg-gradient-to-r from-amber-400 to-amber-500",
    icon: Trophy,
    iconColor: "text-amber-500",
    medalBg: "bg-amber-100",
    ring: "ring-amber-400/30",
  },
  2: {
    label: "2o Lugar",
    border: "border-slate-400",
    bg: "bg-slate-50",
    headerBg: "bg-gradient-to-r from-slate-400 to-slate-500",
    icon: Medal,
    iconColor: "text-slate-500",
    medalBg: "bg-slate-100",
    ring: "ring-slate-400/30",
  },
  3: {
    label: "3o Lugar",
    border: "border-orange-400",
    bg: "bg-orange-50",
    headerBg: "bg-gradient-to-r from-orange-400 to-orange-500",
    icon: Medal,
    iconColor: "text-orange-500",
    medalBg: "bg-orange-100",
    ring: "ring-orange-400/30",
  },
}

function ScoreCircle({ score, size = "lg" }: { score: number; size?: "lg" | "sm" }) {
  const color =
    score >= 90 ? "text-lime" : score >= 80 ? "text-blue-500" : "text-amber-500"
  const bgColor =
    score >= 90 ? "text-lime/20" : score >= 80 ? "text-blue-100" : "text-amber-100"
  const dim = size === "lg" ? "size-24" : "size-16"
  const radius = size === "lg" ? 40 : 26
  const circum = 2 * Math.PI * radius
  const viewBox = size === "lg" ? "0 0 96 96" : "0 0 64 64"
  const cx = size === "lg" ? 48 : 32
  const cy = size === "lg" ? 48 : 32
  const sw = size === "lg" ? 5 : 4

  return (
    <div className={`relative flex ${dim} items-center justify-center`}>
      <svg className={`${dim} -rotate-90`} viewBox={viewBox}>
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={sw}
          className={bgColor}
        />
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={sw}
          strokeDasharray={`${(score / 100) * circum} ${circum}`}
          strokeLinecap="round"
          className={color}
        />
      </svg>
      <span className={`absolute font-bold text-navy ${size === "lg" ? "text-2xl" : "text-sm"}`}>
        {score}%
      </span>
    </div>
  )
}

type FlowStep = "podium" | "nda-upload" | "concluido"

export function AdminAprovarMatches() {
  const [approvedId, setApprovedId] = useState<string | null>(null)
  const [rejectedIds, setRejectedIds] = useState<string[]>([])
  const [flowStep, setFlowStep] = useState<FlowStep>("podium")
  const [ndaFiles, setNdaFiles] = useState<{ name: string; type: string }[]>([])
  const [uploading, setUploading] = useState(false)

  const handleApprove = (id: string) => {
    setApprovedId(id)
    setRejectedIds(topMatches.filter((m) => m.id !== id).map((m) => m.id))
    setTimeout(() => {
      setFlowStep("nda-upload")
    }, 800)
  }

  const handleReject = (id: string) => {
    setRejectedIds((prev) => [...prev, id])
  }

  const simulateUpload = (fileName: string) => {
    setUploading(true)
    setTimeout(() => {
      setNdaFiles((prev) => [...prev, { name: fileName, type: "PDF" }])
      setUploading(false)
    }, 1000)
  }

  const removeFile = (name: string) => {
    setNdaFiles((prev) => prev.filter((f) => f.name !== name))
  }

  const handleFinalize = () => {
    setFlowStep("concluido")
  }

  const approvedMatch = topMatches.find((m) => m.id === approvedId)

  // NDA Upload step
  if (flowStep === "nda-upload" && approvedMatch) {
    const config = rankingConfig[approvedMatch.ranking]
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-navy">Upload de NDA / Contratos</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Antes de prosseguir, faca o upload do NDA e contratos para formalizar a parceria.
          </p>
        </div>

        {/* Approved match summary */}
        <Card className={`${config.border} border-2 shadow-sm`}>
          <CardContent className="py-5">
            <div className="flex items-center gap-4">
              <div className={`flex size-12 items-center justify-center rounded-full ${config.medalBg}`}>
                <CheckCircle2 className="size-6 text-lime" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-navy">Match Aprovado: {approvedMatch.labNome} - {approvedMatch.labICT}</p>
                <p className="text-xs text-muted-foreground">
                  {approvedMatch.desafioTitulo} ({approvedMatch.desafioId})
                </p>
              </div>
              <ScoreCircle score={approvedMatch.score} size="sm" />
            </div>
          </CardContent>
        </Card>

        {/* Upload area */}
        <Card className="border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-navy">
              <Upload className="size-5" />
              Documentos Contratuais
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="text-xs text-muted-foreground">
              Envie o NDA (Acordo de Confidencialidade), Contrato de P&D e quaisquer anexos relevantes.
            </p>

            {/* Drop zone */}
            <button
              type="button"
              onClick={() => simulateUpload(`NDA_${approvedMatch.desafioId}_${Date.now().toString().slice(-4)}.pdf`)}
              disabled={uploading}
              className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-lime/40 bg-lime/5 p-8 transition-colors hover:border-lime hover:bg-lime/10"
            >
              {uploading ? (
                <>
                  <div className="flex size-12 items-center justify-center rounded-full bg-lime/15">
                    <Upload className="size-5 animate-bounce text-lime" />
                  </div>
                  <span className="text-sm font-medium text-navy">Enviando documento...</span>
                </>
              ) : (
                <>
                  <div className="flex size-12 items-center justify-center rounded-full bg-lime/15">
                    <Upload className="size-5 text-lime" />
                  </div>
                  <div className="text-center">
                    <span className="text-sm font-medium text-navy">
                      Clique para fazer upload ou arraste arquivos aqui
                    </span>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      PDF, DOCX ou imagens (max. 25MB)
                    </p>
                  </div>
                </>
              )}
            </button>

            {/* Uploaded files */}
            {ndaFiles.length > 0 && (
              <div className="flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Documentos Enviados ({ndaFiles.length})
                </p>
                {ndaFiles.map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center gap-3 rounded-lg border border-lime/20 bg-lime/5 px-3 py-2"
                  >
                    <File className="size-4 text-lime" />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-navy">{file.name}</p>
                      <span className="text-[10px] text-muted-foreground">
                        {file.type} - Enviado agora
                      </span>
                    </div>
                    <button
                      onClick={() => removeFile(file.name)}
                      className="rounded-full p-1 hover:bg-navy/5"
                      aria-label={`Remover ${file.name}`}
                    >
                      <X className="size-3.5 text-muted-foreground" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Required docs checklist */}
            <div className="flex flex-col gap-2 rounded-lg border border-border bg-secondary/50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy">
                Documentos Necessarios
              </p>
              {[
                { label: "NDA - Acordo de Confidencialidade", required: true },
                { label: "Contrato de P&D Colaborativo", required: true },
                { label: "Plano de Trabalho Detalhado", required: false },
                { label: "Termos de PI (Propriedade Intelectual)", required: false },
              ].map((doc) => {
                const uploaded = ndaFiles.some((f) =>
                  f.name.toLowerCase().includes(doc.label.toLowerCase().slice(0, 3))
                )
                return (
                  <div key={doc.label} className="flex items-center gap-2">
                    {uploaded || ndaFiles.length >= 2 ? (
                      <CheckCircle2 className="size-4 text-lime" />
                    ) : (
                      <div className="size-4 rounded-full border-2 border-muted-foreground/30" />
                    )}
                    <span className="text-xs text-foreground">{doc.label}</span>
                    {doc.required && (
                      <Badge variant="outline" className="ml-auto border-amber-200 bg-amber-50 text-[9px] text-amber-700">
                        Obrigatorio
                      </Badge>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Button
                className="flex-1 bg-lime font-semibold text-navy hover:bg-lime-light"
                disabled={ndaFiles.length < 1}
                onClick={handleFinalize}
              >
                <FileCheck className="mr-2 size-4" />
                Concluir e Iniciar Projeto
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setFlowStep("podium")
                  setApprovedId(null)
                  setRejectedIds([])
                  setNdaFiles([])
                }}
              >
                Voltar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Concluido step
  if (flowStep === "concluido" && approvedMatch) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-navy">Aprovar Matches</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Top 3 Matches Sugeridos para o desafio.
          </p>
        </div>
        <Card className="border-lime/40 bg-lime/5 shadow-sm">
          <CardContent className="flex flex-col items-center gap-4 py-10">
            <div className="flex size-20 items-center justify-center rounded-full bg-lime/15">
              <CheckCircle2 className="size-10 text-lime" />
            </div>
            <p className="text-xl font-bold text-navy">Projeto Iniciado!</p>
            <p className="max-w-md text-center text-sm text-muted-foreground">
              O match entre <strong className="text-navy">{approvedMatch.industria}</strong> e{" "}
              <strong className="text-navy">{approvedMatch.labNome} ({approvedMatch.labICT})</strong>{" "}
              foi aprovado e os documentos foram enviados. O projeto esta pronto para iniciar os sprints.
            </p>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-lime/40 bg-lime/10 text-xs text-navy">
                NDA Assinado
              </Badge>
              <Badge variant="outline" className="border-lime/40 bg-lime/10 text-xs text-navy">
                Contrato Enviado
              </Badge>
              <Badge variant="outline" className="border-lime/40 bg-lime/10 text-xs text-navy">
                {ndaFiles.length} documento{ndaFiles.length !== 1 ? "s" : ""}
              </Badge>
            </div>
            <Button
              variant="outline"
              className="mt-2"
              onClick={() => {
                setFlowStep("podium")
                setApprovedId(null)
                setRejectedIds([])
                setNdaFiles([])
              }}
            >
              Voltar ao Podio
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Podium view (default)
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Aprovar Matches</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Top 3 Matches Sugeridos para o desafio selecionado. Escolha o melhor laboratorio.
          </p>
        </div>
        <Badge variant="outline" className="border-navy/20 bg-navy/5 font-mono text-xs text-navy">
          DSF-2026-047
        </Badge>
      </div>

      {/* Desafio context */}
      <Card className="border-border shadow-sm">
        <CardContent className="py-4">
          <div className="flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-navy/5">
              <Factory className="size-5 text-navy" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-navy">
                Estabilizacao de Composto Bioativo por Nanoencapsulacao
              </p>
              <p className="text-xs text-muted-foreground">
                FarmaCorp S.A. - Orcamento: R$ 250.000,00
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg bg-lime/10 px-3 py-1.5">
              <EyeOff className="size-3.5 text-lime" />
              <span className="text-[11px] font-medium text-navy">Identidade Oculta</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Podium - Top 3 */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Trophy className="size-5 text-amber-500" />
          <h2 className="text-lg font-bold text-navy">Top 3 Matches Sugeridos</h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Classificados por score de compatibilidade. Apenas os 3 melhores laboratorios sao exibidos.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {topMatches.map((match) => {
          const config = rankingConfig[match.ranking]
          const RankIcon = config.icon
          const isApproved = approvedId === match.id
          const isRejected = rejectedIds.includes(match.id)
          const isDisabled = (approvedId !== null && !isApproved) || isRejected

          return (
            <Card
              key={match.id}
              className={`relative overflow-hidden border-2 shadow-sm transition-all ${
                isApproved
                  ? "border-lime/60 bg-lime/5 ring-2 ring-lime/20"
                  : isRejected || isDisabled
                  ? "border-border opacity-50"
                  : `${config.border} ${config.bg} ring-2 ${config.ring}`
              }`}
            >
              {/* Ranking banner */}
              <div className={`flex items-center gap-2 px-4 py-2.5 ${config.headerBg}`}>
                <RankIcon className="size-5 text-white" />
                <span className="text-sm font-bold text-white">{config.label}</span>
                <span className="ml-auto font-mono text-xs text-white/80">{match.id}</span>
              </div>

              <CardContent className="flex flex-col items-center gap-4 pt-5">
                {/* Score */}
                <ScoreCircle score={match.score} size="lg" />
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Compatibilidade
                </p>

                {/* Lab info */}
                <div className="flex w-full flex-col items-center gap-1 rounded-lg border border-lime/20 bg-lime/5 p-3">
                  <FlaskConical className="size-5 text-navy" />
                  <p className="text-sm font-bold text-navy">{match.labNome}</p>
                  <p className="text-xs text-muted-foreground">{match.labICT}</p>
                  <Badge
                    variant="outline"
                    className="mt-1 border-lime/40 bg-lime/10 text-[10px] font-bold text-navy"
                  >
                    TRL {match.labTRL}
                  </Badge>
                </div>

                {/* Tags */}
                <div className="flex w-full flex-col gap-2">
                  <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    <Star className="size-3" /> Expertise
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {match.expertiseMatch.map((exp) => (
                      <Badge key={exp} variant="outline" className="border-lime/30 bg-lime/5 text-[10px] text-navy">
                        {exp}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex w-full flex-col gap-2">
                  <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    <Award className="size-3" /> Equipamentos
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {match.equipamentosMatch.map((eq) => (
                      <Badge key={eq} variant="secondary" className="text-[10px]">
                        {eq}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex w-full flex-col gap-2 pt-2">
                  {isApproved ? (
                    <div className="flex items-center justify-center gap-2 rounded-lg bg-lime/15 py-2">
                      <CheckCircle2 className="size-4 text-lime" />
                      <span className="text-xs font-semibold text-navy">Match Aprovado</span>
                    </div>
                  ) : isRejected ? (
                    <div className="flex items-center justify-center gap-2 rounded-lg bg-destructive/10 py-2">
                      <XCircle className="size-4 text-destructive" />
                      <span className="text-xs font-medium text-destructive">Rejeitado</span>
                    </div>
                  ) : (
                    <>
                      <Button
                        className="w-full gap-1.5 bg-lime font-semibold text-navy hover:bg-lime-light"
                        onClick={() => handleApprove(match.id)}
                        disabled={approvedId !== null}
                      >
                        <ShieldCheck className="size-4" />
                        Aprovar e Ocultar Industria
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full gap-1.5 border-destructive/30 text-xs text-destructive hover:bg-destructive/5"
                        onClick={() => handleReject(match.id)}
                        disabled={approvedId !== null}
                      >
                        <XCircle className="size-4" />
                        Rejeitar
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
