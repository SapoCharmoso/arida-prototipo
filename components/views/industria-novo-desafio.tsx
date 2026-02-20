"use client"

import { useState, useRef, useCallback } from "react"
import {
  ShieldCheck,
  Send,
  CheckCircle2,
  Hash,
  Plus,
  X,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const SUGGESTED_AREA_TAGS = [
  "Biocombustiveis", "Cosmeticos", "Farmaceutico", "Alimentos",
  "Agroindustria", "Diagnostico", "Biomateriais", "Nutricao Animal",
  "Quimica Fina", "Saude", "Embalagens", "Polimeros",
]

const SUGGESTED_KEYWORD_TAGS = [
  "Nanoencapsulacao", "Fermentacao", "Enzimas", "Estabilidade",
  "Scale-up", "Bioprocesso", "Extracao", "Formulacao",
  "Polimeros", "HPLC", "Cromatografia", "Biorreator",
  "Residuos", "Sustentabilidade", "Probioticos", "Biomassa",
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

export function IndustriaNovoDesafio() {
  const [submitted, setSubmitted] = useState(false)
  const [titulo, setTitulo] = useState("")
  const [descricao, setDescricao] = useState("")
  const [orcamento, setOrcamento] = useState("")
  const [areaTags, setAreaTags] = useState<string[]>([])
  const [keywordTags, setKeywordTags] = useState<string[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (titulo && descricao && orcamento) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setTitulo("")
        setDescricao("")
        setOrcamento("")
        setAreaTags([])
        setKeywordTags([])
      }, 3000)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Novo Desafio</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Submeta uma demanda de P&D. Nossa equipe traduzira em marcos cientificos e encontrara o laboratorio ideal.
        </p>
      </div>

      <div className="mx-auto w-full max-w-2xl">
        <Card className="border-border shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-semibold text-navy">
              <Send className="size-5" />
              Submeter Problema
            </CardTitle>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <div className="flex flex-col items-center gap-3 py-8">
                <div className="flex size-16 items-center justify-center rounded-full bg-lime/15">
                  <CheckCircle2 className="size-8 text-lime" />
                </div>
                <p className="text-lg font-semibold text-navy">
                  Desafio Submetido!
                </p>
                <p className="text-center text-sm text-muted-foreground">
                  Sua demanda foi recebida e sera traduzida pela equipe ARIDA.
                </p>
                {(areaTags.length > 0 || keywordTags.length > 0) && (
                  <div className="flex flex-wrap justify-center gap-1">
                    {areaTags.map((t) => (
                      <Badge key={t} variant="outline" className="border-lime/30 bg-lime/10 text-[10px] text-navy">
                        <Hash className="mr-0.5 size-2.5" />{t}
                      </Badge>
                    ))}
                    {keywordTags.map((t) => (
                      <Badge key={t} variant="secondary" className="text-[10px]">
                        <Hash className="mr-0.5 size-2.5" />{t}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="titulo" className="text-sm font-medium text-navy">
                    Titulo do Problema
                  </Label>
                  <Input
                    id="titulo"
                    placeholder="Ex: Estabilizacao de composto bioativo para cosmeticos"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    className="h-11"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="descricao" className="text-sm font-medium text-navy">
                    Descricao Comercial
                  </Label>
                  <Textarea
                    id="descricao"
                    placeholder="Descreva o problema que sua empresa enfrenta, o resultado desejado e quaisquer restricoes relevantes..."
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    className="min-h-32"
                    required
                  />
                </div>

                {/* Area tags */}
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-medium text-navy">
                    Setor / Area de Aplicacao
                  </Label>
                  <TagInput
                    tags={areaTags}
                    onAdd={(tag) => setAreaTags((prev) => [...prev, tag])}
                    onRemove={(tag) => setAreaTags((prev) => prev.filter((t) => t !== tag))}
                    suggestions={SUGGESTED_AREA_TAGS}
                    placeholder="Selecione ou digite areas... ex: #Cosmeticos"
                    variant="lime"
                  />
                </div>

                {/* Keyword tags */}
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-medium text-navy">
                    Palavras-chave Tecnicas
                  </Label>
                  <TagInput
                    tags={keywordTags}
                    onAdd={(tag) => setKeywordTags((prev) => [...prev, tag])}
                    onRemove={(tag) => setKeywordTags((prev) => prev.filter((t) => t !== tag))}
                    suggestions={SUGGESTED_KEYWORD_TAGS}
                    placeholder="Adicione termos tecnicos... ex: #Polimeros, #HPLC"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="orcamento" className="text-sm font-medium text-navy">
                    Orcamento Estimado (R$)
                  </Label>
                  <Input
                    id="orcamento"
                    placeholder="Ex: R$ 250.000,00"
                    value={orcamento}
                    onChange={(e) => setOrcamento(e.target.value)}
                    className="h-11"
                    required
                  />
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-lime/30 bg-lime/5 p-3">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-lime" />
                  <div>
                    <p className="text-sm font-medium text-navy">
                      Sua identidade sera mantida em sigilo
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Os laboratorios nao terao acesso ao nome da sua empresa durante o processo de matchmaking.
                    </p>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="h-11 w-full bg-lime font-semibold text-navy hover:bg-lime-light"
                >
                  <Send className="mr-2 size-4" />
                  Submeter Desafio
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
