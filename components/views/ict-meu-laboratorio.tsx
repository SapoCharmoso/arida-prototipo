"use client"

import { useState, useRef, useCallback } from "react"
import {
  Plus,
  X,
  Save,
  FlaskConical,
  Cpu,
  Beaker,
  Award,
  CheckCircle2,
  Hash,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const SUGGESTED_EQUIPMENT_TAGS = [
  "HPLC", "Biorreator 50L", "Cromatografo Gasoso", "Espectrofotometro UV-Vis",
  "MEV", "DLS", "Liofilizador", "FTIR", "PCR Real-Time", "Sequenciador NGS",
  "Reator Continuo", "Centrifuga Refrigerada", "Espectrofotometro de Massa",
]

const SUGGESTED_EXPERTISE_TAGS = [
  "Biotecnologia Industrial", "Fermentacao Submersa", "Quimica Analitica",
  "Nanoencapsulacao", "Polimeros", "Bioquimica", "Enzimologia",
  "Microbiologia", "Quimica Verde", "Proteomica", "Bioprocessos",
  "Cromatografia", "Farmacotecnica", "Biocatalise",
]

const SUGGESTED_AREA_TAGS = [
  "Biocombustiveis", "Cosmeticos", "Farmaceutico", "Alimentos",
  "Agroindustria", "Diagnostico", "Biomateriais", "Nutricao Animal",
  "Quimica Fina", "Saude",
]

function TagInput({
  tags,
  onAdd,
  onRemove,
  suggestions,
  placeholder,
  variant = "default",
}: {
  tags: string[]
  onAdd: (tag: string) => void
  onRemove: (tag: string) => void
  suggestions: string[]
  placeholder: string
  variant?: "default" | "lime"
}) {
  const [inputValue, setInputValue] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const filteredSuggestions = suggestions.filter(
    (s) =>
      !tags.includes(s) &&
      s.toLowerCase().includes(inputValue.toLowerCase())
  )

  const handleAdd = useCallback(
    (tag: string) => {
      const cleaned = tag.replace(/^#/, "").trim()
      if (cleaned && !tags.includes(cleaned)) {
        onAdd(cleaned)
      }
      setInputValue("")
      setShowSuggestions(false)
      inputRef.current?.focus()
    },
    [tags, onAdd]
  )

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault()
      if (inputValue.trim()) {
        handleAdd(inputValue)
      }
    }
    if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      onRemove(tags[tags.length - 1])
    }
  }

  const tagBgClass = variant === "lime"
    ? "border-lime/30 bg-lime/10 text-navy"
    : "bg-secondary text-secondary-foreground"

  return (
    <div className="flex flex-col gap-2">
      {/* Tags display */}
      <div className="flex min-h-10 flex-wrap items-center gap-1.5 rounded-lg border border-input bg-card px-3 py-2">
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant={variant === "lime" ? "outline" : "secondary"}
            className={`gap-1 pr-1 text-xs ${tagBgClass}`}
          >
            <Hash className="size-3 opacity-50" />
            {tag}
            <button
              onClick={() => onRemove(tag)}
              className="ml-0.5 rounded-full p-0.5 hover:bg-navy/10"
              aria-label={`Remover tag ${tag}`}
            >
              <X className="size-3" />
            </button>
          </Badge>
        ))}
        <Input
          ref={inputRef}
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value)
            setShowSuggestions(true)
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length === 0 ? placeholder : "Adicionar..."}
          className="h-7 min-w-32 flex-1 border-none bg-transparent p-0 shadow-none focus-visible:ring-0"
        />
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5 rounded-lg border border-border bg-card p-2 shadow-sm">
          <span className="w-full text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Sugestoes
          </span>
          {filteredSuggestions.slice(0, 8).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault()
                handleAdd(suggestion)
              }}
              className="flex items-center gap-1 rounded-md border border-dashed border-border px-2 py-1 text-xs text-muted-foreground transition-colors hover:border-lime hover:bg-lime/5 hover:text-navy"
            >
              <Plus className="size-3" />
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function IctMeuLaboratorio() {
  const [equipamentos, setEquipamentos] = useState([
    "HPLC", "Biorreator 50L", "Cromatografo Gasoso", "Espectrofotometro UV-Vis",
  ])
  const [expertises, setExpertises] = useState([
    "Biotecnologia Industrial", "Fermentacao Submersa", "Quimica Analitica",
  ])
  const [areas, setAreas] = useState([
    "Biocombustiveis", "Farmaceutico",
  ])
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Meu Laboratorio</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Cadastre as capacidades do seu laboratorio para ser encontrado por demandas compativeis.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Informacoes basicas */}
        <Card className="border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-navy">
              <FlaskConical className="size-5" />
              Informacoes do Laboratorio
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-navy">Nome do Laboratorio</Label>
              <Input defaultValue="Laboratorio de Bioprocessos e Biotecnologia" className="h-10" />
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-navy">Instituicao (ICT)</Label>
              <Input defaultValue="UNICAMP - Universidade Estadual de Campinas" className="h-10" />
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-navy">Descricao</Label>
              <Textarea
                defaultValue="Laboratorio especializado em bioprocessos industriais com foco em fermentacao, enzimologia e scale-up de processos biotecnologicos."
                className="min-h-24"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label className="text-sm font-medium text-navy">Nivel TRL Maximo</Label>
                <Input defaultValue="6" className="h-10" />
              </div>
              <div className="flex flex-col gap-2">
                <Label className="text-sm font-medium text-navy">Pesquisadores</Label>
                <Input defaultValue="12" className="h-10" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Certificacoes */}
        <Card className="border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-navy">
              <Award className="size-5" />
              Certificacoes e Diferenciais
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-navy">Certificacoes</Label>
              <Textarea
                defaultValue="ISO 17025:2017 - Laboratorios de Ensaio e Calibracao&#10;Certificacao ANVISA para P&D"
                className="min-h-20"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-navy">Areas de Atuacao</Label>
              <TagInput
                tags={areas}
                onAdd={(tag) => setAreas((prev) => [...prev, tag])}
                onRemove={(tag) => setAreas((prev) => prev.filter((t) => t !== tag))}
                suggestions={SUGGESTED_AREA_TAGS}
                placeholder="Digite ou selecione areas... ex: #Farmaceutico"
                variant="lime"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-navy">Publicacoes Relevantes</Label>
              <Input defaultValue="45 artigos em periodicos de alto impacto" className="h-10" />
            </div>
          </CardContent>
        </Card>

        {/* Equipamentos - Tags */}
        <Card className="border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-navy">
              <Cpu className="size-5" />
              Equipamentos
              <Badge variant="secondary" className="ml-auto text-[10px]">
                {equipamentos.length} cadastrados
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <TagInput
              tags={equipamentos}
              onAdd={(tag) => setEquipamentos((prev) => [...prev, tag])}
              onRemove={(tag) => setEquipamentos((prev) => prev.filter((t) => t !== tag))}
              suggestions={SUGGESTED_EQUIPMENT_TAGS}
              placeholder="Digite ou selecione equipamentos... ex: #HPLC"
            />
            <p className="text-[10px] text-muted-foreground">
              Pressione Enter ou virgula para adicionar. Clique nas sugestoes para adicionar rapidamente.
            </p>
          </CardContent>
        </Card>

        {/* Expertises - Tags */}
        <Card className="border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-navy">
              <Beaker className="size-5" />
              Expertise
              <Badge variant="outline" className="ml-auto border-lime/30 bg-lime/5 text-[10px] text-navy">
                {expertises.length} cadastradas
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <TagInput
              tags={expertises}
              onAdd={(tag) => setExpertises((prev) => [...prev, tag])}
              onRemove={(tag) => setExpertises((prev) => prev.filter((t) => t !== tag))}
              suggestions={SUGGESTED_EXPERTISE_TAGS}
              placeholder="Digite ou selecione expertises... ex: #Polimeros"
              variant="lime"
            />
            <p className="text-[10px] text-muted-foreground">
              Pressione Enter ou virgula para adicionar. Clique nas sugestoes para adicionar rapidamente.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Save */}
      <div className="flex items-center gap-3">
        <Button
          className="bg-lime font-semibold text-navy hover:bg-lime-light"
          onClick={handleSave}
        >
          <Save className="mr-2 size-4" />
          Salvar Perfil
        </Button>
        {saved && (
          <div className="flex items-center gap-2 rounded-lg bg-lime/10 px-3 py-2">
            <CheckCircle2 className="size-4 text-lime" />
            <span className="text-xs font-medium text-navy">Perfil salvo com sucesso!</span>
          </div>
        )}
      </div>
    </div>
  )
}
