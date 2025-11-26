"use client"

import { UserPlus, Users, FileSearch, Download } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useState } from "react"
import { AddMemberDialog } from "@/components/add-member-dialog"
import { exportFamilyDataAsJSON } from "@/lib/family-data"

export function QuickActions() {
  const [showAddMember, setShowAddMember] = useState(false)

  const handleExportJSON = () => {
    const jsonData = exportFamilyDataAsJSON()
    const blob = new Blob([jsonData], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `rodovid-export-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setShowAddMember(true)}>
          <div className="flex flex-col items-center text-center gap-2">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">Додати родича</p>
              <p className="text-xs text-muted-foreground">Створити профіль</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex flex-col items-center text-center gap-2">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">Запросити</p>
              <p className="text-xs text-muted-foreground">Родину до дерева</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex flex-col items-center text-center gap-2">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <FileSearch className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">Пошук в архіві</p>
              <p className="text-xs text-muted-foreground">Історичні записи</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer" onClick={handleExportJSON}>
          <div className="flex flex-col items-center text-center gap-2">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Download className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">Експорт</p>
              <p className="text-xs text-muted-foreground">Завантажити JSON</p>
            </div>
          </div>
        </Card>
      </div>

      <AddMemberDialog open={showAddMember} onOpenChange={setShowAddMember} />
    </>
  )
}
