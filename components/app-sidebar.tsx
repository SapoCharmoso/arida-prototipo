"use client"

import { cn } from "@/lib/utils"
import {
  Leaf,
  ChevronLeft,
  ChevronRight,
  User,
  Settings,
  Bell,
  PlusCircle,
  ListChecks,
  FlaskConical,
  Store,
  FolderKanban,
  FileSearch,
  GitCompareArrows,
  KanbanSquare,
} from "lucide-react"

export type ProfileKey = "industria" | "ict" | "admin"

export interface MenuItemDef {
  key: string
  label: string
  icon: React.ElementType
}

const menusByProfile: Record<ProfileKey, MenuItemDef[]> = {
  industria: [
    { key: "meus-desafios", label: "Meus Desafios", icon: ListChecks },
    { key: "novo-desafio", label: "Novo Desafio", icon: PlusCircle },
    { key: "meus-projetos", label: "Meus Projetos", icon: KanbanSquare },
  ],
  ict: [
    { key: "meu-laboratorio", label: "Meu Laboratorio", icon: FlaskConical },
    { key: "vitrine-desafios", label: "Vitrine de Desafios", icon: Store },
    { key: "meus-projetos", label: "Meus Projetos", icon: FolderKanban },
  ],
  admin: [
    { key: "fila-traducao", label: "Fila de Traducao", icon: FileSearch },
    { key: "aprovar-matches", label: "Aprovar Matches", icon: GitCompareArrows },
    { key: "meus-projetos", label: "Projetos Ativos", icon: KanbanSquare },
  ],
}

const profileLabels: Record<ProfileKey, { name: string; email: string }> = {
  industria: { name: "FarmaCorp S.A.", email: "contato@farmacorp.com" },
  ict: { name: "Dr. Maria Silva", email: "maria@unicamp.br" },
  admin: { name: "Admin ARIDA", email: "admin@arida.bio" },
}

interface AppSidebarProps {
  profile: ProfileKey
  activeTab: string
  onTabChange: (tab: string) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

export function AppSidebar({
  profile,
  activeTab,
  onTabChange,
  collapsed,
  onToggleCollapse,
}: AppSidebarProps) {
  const items = menusByProfile[profile]
  const userInfo = profileLabels[profile]

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col bg-navy text-sidebar-foreground transition-all duration-300",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-4">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-lime">
          <Leaf className="size-5 text-navy" />
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-wide text-white">
              ARIDA
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-sidebar-foreground/60">
              {"Bioindústria RaaS"}
            </span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <span
          className={cn(
            "mb-2 block text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40",
            collapsed && "sr-only"
          )}
        >
          Menu
        </span>
        <ul className="flex flex-col gap-1" role="menu">
          {items.map((item) => {
            const isActive = activeTab === item.key
            const Icon = item.icon
            return (
              <li key={item.key} role="menuitem">
                <button
                  onClick={() => onTabChange(item.key)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-lime text-navy"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white"
                  )}
                  title={item.label}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="size-5 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom user info */}
      <div className="border-t border-sidebar-border px-3 py-3">
        <div
          className={cn(
            "flex items-center gap-3",
            collapsed ? "justify-center" : ""
          )}
        >
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-accent">
            <User className="size-4 text-sidebar-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-1 flex-col">
              <span className="text-xs font-medium text-white">{userInfo.name}</span>
              <span className="text-[10px] text-sidebar-foreground/50">
                {userInfo.email}
              </span>
            </div>
          )}
          {!collapsed && (
            <div className="flex items-center gap-1">
              <button
                className="rounded-md p-1.5 text-sidebar-foreground/50 transition-colors hover:text-white"
                aria-label="Notificacoes"
              >
                <Bell className="size-4" />
              </button>
              <button
                className="rounded-md p-1.5 text-sidebar-foreground/50 transition-colors hover:text-white"
                aria-label="Configuracoes"
              >
                <Settings className="size-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggleCollapse}
        className="absolute -right-3 top-20 flex size-6 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted"
        aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
      >
        {collapsed ? (
          <ChevronRight className="size-3.5" />
        ) : (
          <ChevronLeft className="size-3.5" />
        )}
      </button>
    </aside>
  )
}
