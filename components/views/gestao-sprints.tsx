"use client"

import { useState } from "react"
import {
  Upload,
  CheckCircle2,
  Clock,
  AlertCircle,
  DollarSign,
  ArrowRight,
  FileText,
  ShieldCheck,
  CircleDot,
  GripVertical,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

type TaskStatus = "done" | "in-progress" | "todo"
type EscrowStatus = "provisionado" | "validando" | "pago"

interface Task {
  id: number
  title: string
  status: TaskStatus
  evidencia: boolean
}

interface Phase {
  id: number
  name: string
  status: "completed" | "active" | "pending"
  tasks: Task[]
}

const initialPhases: Phase[] = [
  {
    id: 1,
    name: "Fase 1 - Extracao",
    status: "completed",
    tasks: [
      {
        id: 1,
        title: "Coleta e preparo da materia-prima",
        status: "done",
        evidencia: true,
      },
      {
        id: 2,
        title: "Extracao por solvente verde",
        status: "done",
        evidencia: true,
      },
      {
        id: 3,
        title: "Caracterizacao do extrato bruto (HPLC)",
        status: "done",
        evidencia: true,
      },
    ],
  },
  {
    id: 2,
    name: "Fase 2 - Estabilidade",
    status: "active",
    tasks: [
      {
        id: 4,
        title: "Nanoencapsulacao por coacervacao",
        status: "done",
        evidencia: true,
      },
      {
        id: 5,
        title: "Otimizacao de parametros (DOE)",
        status: "in-progress",
        evidencia: false,
      },
      {
        id: 6,
        title: "Teste de estabilidade acelerada (6 meses)",
        status: "todo",
        evidencia: false,
      },
    ],
  },
  {
    id: 3,
    name: "Fase 3 - Validacao",
    status: "pending",
    tasks: [
      {
        id: 7,
        title: "Scale-up do processo (biorreator 50L)",
        status: "todo",
        evidencia: false,
      },
      {
        id: 8,
        title: "Analise de viabilidade economica",
        status: "todo",
        evidencia: false,
      },
      {
        id: 9,
        title: "Relatorio final e entrega de PI",
        status: "todo",
        evidencia: false,
      },
    ],
  },
]

const escrowSteps: { key: EscrowStatus; label: string }[] = [
  { key: "provisionado", label: "Recurso Provisionado" },
  { key: "validando", label: "Aguardando Validacao" },
  { key: "pago", label: "Pago" },
]

function getStatusIcon(status: TaskStatus) {
  switch (status) {
    case "done":
      return <CheckCircle2 className="size-4 text-lime" />
    case "in-progress":
      return <Clock className="size-4 text-amber-500" />
    case "todo":
      return <CircleDot className="size-4 text-muted-foreground/40" />
  }
}

function getStatusLabel(status: TaskStatus) {
  switch (status) {
    case "done":
      return "Concluido"
    case "in-progress":
      return "Em Andamento"
    case "todo":
      return "Pendente"
  }
}

function getPhaseColor(status: Phase["status"]) {
  switch (status) {
    case "completed":
      return "border-lime/40 bg-lime/5"
    case "active":
      return "border-amber-300 bg-amber-50/50"
    case "pending":
      return "border-border bg-muted/30"
  }
}

function getPhaseHeaderColor(status: Phase["status"]) {
  switch (status) {
    case "completed":
      return "bg-lime/10 text-navy"
    case "active":
      return "bg-amber-100/60 text-amber-900"
    case "pending":
      return "bg-muted text-muted-foreground"
  }
}

export function GestaoSprints() {
  const [phases, setPhases] = useState<Phase[]>(initialPhases)
  const [escrowStatus, setEscrowStatus] = useState<EscrowStatus>("validando")
  const [validating, setValidating] = useState(false)

  const totalTasks = phases.reduce((acc, p) => acc + p.tasks.length, 0)
  const doneTasks = phases.reduce(
    (acc, p) => acc + p.tasks.filter((t) => t.status === "done").length,
    0
  )
  const progressPercent = Math.round((doneTasks / totalTasks) * 100)

  const handleUpload = (phaseId: number, taskId: number) => {
    setPhases(
      phases.map((p) =>
        p.id === phaseId
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === taskId ? { ...t, evidencia: true } : t
              ),
            }
          : p
      )
    )
  }

  const handleValidate = () => {
    setValidating(true)
    setTimeout(() => {
      setEscrowStatus("pago")
      setValidating(false)
    }, 1500)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Gestao de Sprints</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Acompanhe o progresso do projeto, envie evidencias e gerencie pagamentos
          </p>
        </div>
        <Badge
          variant="outline"
          className="border-navy/20 bg-navy/5 text-navy text-xs font-mono"
        >
          PRJ-2026-012
        </Badge>
      </div>

      {/* Progress overview */}
      <Card className="border-border shadow-sm">
        <CardContent className="py-4">
          <div className="flex items-center justify-between gap-6">
            <div className="flex-1">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Progresso Geral do Projeto
                </span>
                <span className="text-sm font-bold text-navy">
                  {doneTasks}/{totalTasks} tarefas
                </span>
              </div>
              <Progress
                value={progressPercent}
                className="h-3 bg-secondary [&>[data-slot=progress-indicator]]:bg-lime"
              />
            </div>
            <div className="flex size-14 items-center justify-center rounded-xl bg-lime/10">
              <span className="text-lg font-bold text-navy">{progressPercent}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Escrow Widget */}
      <Card className="border-lime/30 bg-card shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <DollarSign className="size-5 text-lime" />
            <CardTitle className="text-base font-semibold text-navy">
              Status do Pagamento Escrow
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-2">
            {escrowSteps.map((step, index) => {
              const isActive = step.key === escrowStatus
              const isPast =
                escrowSteps.findIndex((s) => s.key === escrowStatus) > index
              return (
                <div key={step.key} className="flex flex-1 items-center gap-2">
                  <div className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className={`flex size-10 items-center justify-center rounded-full border-2 transition-colors ${
                        isPast
                          ? "border-lime bg-lime text-navy"
                          : isActive
                          ? "border-lime bg-lime/10 text-lime"
                          : "border-border bg-muted text-muted-foreground"
                      }`}
                    >
                      {isPast ? (
                        <CheckCircle2 className="size-5" />
                      ) : isActive ? (
                        <Clock className="size-5" />
                      ) : (
                        <CircleDot className="size-5" />
                      )}
                    </div>
                    <span
                      className={`text-center text-[11px] font-medium ${
                        isPast || isActive
                          ? "text-navy"
                          : "text-muted-foreground"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {index < escrowSteps.length - 1 && (
                    <ArrowRight
                      className={`size-4 shrink-0 ${
                        isPast ? "text-lime" : "text-border"
                      }`}
                    />
                  )}
                </div>
              )
            })}
          </div>

          {escrowStatus === "validando" && (
            <div className="mt-4 flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 p-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="size-4 text-amber-600" />
                <span className="text-xs font-medium text-amber-800">
                  A Fase 1 foi concluida e aguarda validacao da industria para liberacao do pagamento.
                </span>
              </div>
              <Button
                size="sm"
                className="bg-lime text-navy font-semibold hover:bg-lime-light"
                onClick={handleValidate}
                disabled={validating}
              >
                {validating ? (
                  <>
                    <Clock className="mr-1 size-3.5 animate-spin" />
                    Validando...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="mr-1 size-3.5" />
                    Validar Entrega
                  </>
                )}
              </Button>
            </div>
          )}

          {escrowStatus === "pago" && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-lime/40 bg-lime/10 p-3">
              <CheckCircle2 className="size-4 text-lime" />
              <span className="text-xs font-medium text-navy">
                Pagamento da Fase 1 liberado com sucesso! Valor transferido para o laboratorio.
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Kanban / Timeline */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {phases.map((phase) => (
          <div
            key={phase.id}
            className={`flex flex-col rounded-xl border ${getPhaseColor(phase.status)}`}
          >
            {/* Phase header */}
            <div
              className={`flex items-center justify-between rounded-t-xl px-4 py-3 ${getPhaseHeaderColor(phase.status)}`}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">{phase.name}</span>
              </div>
              <Badge
                variant="outline"
                className={`text-[10px] ${
                  phase.status === "completed"
                    ? "border-lime/40 bg-lime/20 text-navy"
                    : phase.status === "active"
                    ? "border-amber-300 bg-amber-100 text-amber-800"
                    : "border-border bg-muted text-muted-foreground"
                }`}
              >
                {phase.status === "completed"
                  ? "Concluida"
                  : phase.status === "active"
                  ? "Em Andamento"
                  : "Pendente"}
              </Badge>
            </div>

            {/* Tasks */}
            <div className="flex flex-1 flex-col gap-2 p-3">
              {phase.tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3 shadow-xs"
                >
                  <div className="flex items-start gap-2">
                    <GripVertical className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/30" />
                    {getStatusIcon(task.status)}
                    <div className="flex-1">
                      <p className="text-xs font-medium text-foreground">
                        {task.title}
                      </p>
                      <span
                        className={`text-[10px] ${
                          task.status === "done"
                            ? "text-lime"
                            : task.status === "in-progress"
                            ? "text-amber-600"
                            : "text-muted-foreground"
                        }`}
                      >
                        {getStatusLabel(task.status)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {task.evidencia ? (
                      <div className="flex items-center gap-1.5 rounded-md bg-lime/10 px-2 py-1">
                        <FileText className="size-3 text-lime" />
                        <span className="text-[10px] font-medium text-navy">
                          Evidencia enviada
                        </span>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 gap-1.5 border-dashed text-[10px]"
                        onClick={() => handleUpload(phase.id, task.id)}
                      >
                        <Upload className="size-3" />
                        Upload de Evidencia (PDF/Laudo)
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
