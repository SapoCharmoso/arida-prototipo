"use client"

import { useState } from "react"
import { AppSidebar, type ProfileKey } from "@/components/app-sidebar"
import { IndustriaNovoDesafio } from "@/components/views/industria-novo-desafio"
import { IndustriaMeusDesafios } from "@/components/views/industria-meus-desafios"
import { IctVitrineDesafios } from "@/components/views/ict-vitrine-desafios"
import { IctMeuLaboratorio } from "@/components/views/ict-meu-laboratorio"
import { AdminFilaTraducao } from "@/components/views/admin-fila-traducao"
import { AdminAprovarMatches } from "@/components/views/admin-aprovar-matches"
import { GestaoSprints } from "@/components/views/gestao-sprints"
import { cn } from "@/lib/utils"
import { Factory, FlaskConical, ShieldCheck } from "lucide-react"

const defaultTabByProfile: Record<ProfileKey, string> = {
  industria: "meus-desafios",
  ict: "vitrine-desafios",
  admin: "fila-traducao",
}

const profiles: { key: ProfileKey; label: string; icon: React.ElementType }[] = [
  { key: "industria", label: "Visao Industria", icon: Factory },
  { key: "ict", label: "Visao ICT/Lab", icon: FlaskConical },
  { key: "admin", label: "Visao Admin", icon: ShieldCheck },
]

export default function Home() {
  const [activeProfile, setActiveProfile] = useState<ProfileKey>("industria")
  const [activeTab, setActiveTab] = useState("meus-desafios")
  const [collapsed, setCollapsed] = useState(false)

  const handleProfileChange = (profile: ProfileKey) => {
    setActiveProfile(profile)
    setActiveTab(defaultTabByProfile[profile])
  }

  function renderContent() {
    // Industria views
    if (activeProfile === "industria") {
      if (activeTab === "meus-desafios") return <IndustriaMeusDesafios />
      if (activeTab === "novo-desafio") return <IndustriaNovoDesafio />
      if (activeTab === "meus-projetos") return <GestaoSprints />
    }

    // ICT/Lab views
    if (activeProfile === "ict") {
      if (activeTab === "meu-laboratorio") return <IctMeuLaboratorio />
      if (activeTab === "vitrine-desafios") return <IctVitrineDesafios />
      if (activeTab === "meus-projetos") return <GestaoSprints />
    }

    // Admin views
    if (activeProfile === "admin") {
      if (activeTab === "fila-traducao") return <AdminFilaTraducao />
      if (activeTab === "aprovar-matches") return <AdminAprovarMatches />
      if (activeTab === "meus-projetos") return <GestaoSprints />
    }

    return null
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar
        profile={activeProfile}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
      />
      <div
        className={cn(
          "flex flex-1 flex-col transition-all duration-300",
          collapsed ? "ml-[72px]" : "ml-[260px]"
        )}
      >
        {/* Header with Profile Selector */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-card px-6 shadow-xs">
          <div className="flex items-center gap-2">
            {profiles.map((p) => {
              const Icon = p.icon
              const isActive = activeProfile === p.key
              return (
                <button
                  key={p.key}
                  onClick={() => handleProfileChange(p.key)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-navy text-white"
                      : "text-muted-foreground hover:bg-secondary hover:text-navy"
                  )}
                >
                  <Icon className="size-4" />
                  {p.label}
                </button>
              )
            })}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              Seletor de Perfil
            </span>
            <div className="size-2 rounded-full bg-lime" />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-6 py-6 lg:px-8">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}
