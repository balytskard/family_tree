import { Header } from "@/components/header"
import { FamilyTreeView } from "@/components/family-tree-view"
import { QuickActions } from "@/components/quick-actions"
import { ArchiveSearch } from "@/components/archive-search"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 space-y-6 max-w-7xl">
        <QuickActions />
        <FamilyTreeView />
        <ArchiveSearch />
      </main>
    </div>
  )
}
