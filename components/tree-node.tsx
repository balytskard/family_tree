"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import type { FamilyMember } from "@/lib/types"

interface TreeNodeProps {
  person: FamilyMember
  level: number
  onEdit?: (memberId: string) => void
}

function PersonCard({ person, onEdit }: { person: FamilyMember; onEdit?: (memberId: string) => void }) {
  const getInitials = (name: string) => {
    if (!name || !name.trim()) return "?"
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const fullName =
    [person.surname, person.name, person.patronymic].filter((p) => p && p.trim()).join(" ") || "Без імені"

  return (
    <Card className="w-48 p-3 hover:shadow-lg transition-shadow relative group bg-white">
      {onEdit && !person.isCurrentUser && (
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7"
          onClick={() => onEdit(person.id)}
        >
          <Pencil className="h-3 w-3" />
        </Button>
      )}
      <div className="flex flex-col items-center gap-2 text-center">
        <Avatar className="w-12 h-12">
          <AvatarImage src="/placeholder.svg" alt={fullName} />
          <AvatarFallback className="bg-primary/20 text-primary font-semibold text-sm">
            {getInitials(person.name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0 w-full">
          <p className="font-semibold text-xs truncate">{fullName}</p>
          {person.relationToUser && <p className="text-xs text-primary font-medium mt-0.5">{person.relationToUser}</p>}
          {person.birth_year && (
            <p className="text-xs text-muted-foreground mt-0.5">
              {person.birth_year}
              {person.death_year && person.death_year.trim() && ` — ${person.death_year}`}
            </p>
          )}
        </div>
      </div>
    </Card>
  )
}

export function TreeNode({ person, level, onEdit }: TreeNodeProps) {
  const hasGrandparents = person.grandparentsData && person.grandparentsData.length > 0
  const hasParents = person.parentsData && person.parentsData.length > 0
  const hasSiblings = person.siblingsData && person.siblingsData.length > 0
  const hasSpouse = person.spouseData
  const hasChildren = person.childrenData && person.childrenData.length > 0
  const hasGrandchildren = person.grandchildrenData && person.grandchildrenData.length > 0

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Generation +2: Grandparents */}
      {hasGrandparents && (
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-8 justify-center">
            {person.grandparentsData?.map((grandparent) => (
              <PersonCard key={grandparent.id} person={grandparent} onEdit={onEdit} />
            ))}
          </div>
          <div className="w-0.5 h-6 bg-border" />
        </div>
      )}

      {/* Generation +1: Parents */}
      {hasParents && (
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-4 justify-center items-start">
            {person.parentsData?.map((parent, idx) => (
              <div key={parent.id} className="flex items-center gap-2">
                <PersonCard person={parent} onEdit={onEdit} />
                {idx === 0 && person.parentsData && person.parentsData.length > 1 && (
                  <div className="w-8 h-0.5 bg-border" />
                )}
              </div>
            ))}
          </div>
          <div className="w-0.5 h-6 bg-border" />
        </div>
      )}

      {/* Generation 0: Current User + Spouse + Siblings */}
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-4 items-start justify-center">
          {/* Siblings */}
          {hasSiblings && (
            <div className="flex gap-4">
              {person.siblingsData?.map((sibling) => (
                <PersonCard key={sibling.id} person={sibling} onEdit={onEdit} />
              ))}
            </div>
          )}

          {/* Current User */}
          <div className="flex items-center gap-2">
            {hasSpouse && <PersonCard person={person.spouseData!} onEdit={onEdit} />}
            {hasSpouse && <div className="w-8 h-0.5 bg-border" />}
            <PersonCard person={person} onEdit={onEdit} />
          </div>
        </div>

        {(hasChildren || hasGrandchildren) && <div className="w-0.5 h-6 bg-border" />}
      </div>

      {/* Generation -1: Children */}
      {hasChildren && (
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-6 justify-center">
            {person.childrenData?.map((child) => (
              <PersonCard key={child.id} person={child} onEdit={onEdit} />
            ))}
          </div>
          {hasGrandchildren && <div className="w-0.5 h-6 bg-border" />}
        </div>
      )}

      {/* Generation -2: Grandchildren */}
      {hasGrandchildren && (
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-6 justify-center">
            {person.grandchildrenData?.map((grandchild) => (
              <PersonCard key={grandchild.id} person={grandchild} onEdit={onEdit} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
