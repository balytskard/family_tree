"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TreeNode } from "@/components/tree-node"
import { getFamilyTreeData } from "@/lib/family-data"
import { AddMemberDialog } from "@/components/add-member-dialog"
import { useState, useEffect } from "react"

export function FamilyTreeView() {
  const [treeData, setTreeData] = useState(getFamilyTreeData())
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [editingMemberId, setEditingMemberId] = useState<string | undefined>()

  useEffect(() => {
    // Listen for custom event when family data changes
    const handleDataChange = () => {
      setTreeData(getFamilyTreeData())
    }

    window.addEventListener("familyDataChanged", handleDataChange)
    return () => window.removeEventListener("familyDataChanged", handleDataChange)
  }, [])

  const handleEdit = (memberId: string) => {
    setEditingMemberId(memberId)
    setEditDialogOpen(true)
  }

  const handleDialogClose = (open: boolean) => {
    setEditDialogOpen(open)
    if (!open) {
      setEditingMemberId(undefined)
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Моє Родинне Дерево</span>
            <span className="text-sm font-normal text-muted-foreground">
              {treeData.totalMembers} {treeData.totalMembers === 1 ? "член" : "членів"} родини
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto pb-4">
            <div className="min-w-max flex justify-center">
              <TreeNode person={treeData.root} level={0} onEdit={handleEdit} />
            </div>
          </div>
        </CardContent>
      </Card>
      <AddMemberDialog open={editDialogOpen} onOpenChange={handleDialogClose} editMemberId={editingMemberId} />
    </>
  )
}
