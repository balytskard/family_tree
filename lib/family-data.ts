"use client"

import type { FamilyMember, FamilyTreeData } from "./types"

// This file contains all family tree data and operations

// Initial data - only current user (You)
const initialUserData: FamilyMember = {
  id: "user-1",
  surname: "",
  name: "",
  patronymic: "",
  birth_year: "",
  death_year: "",
  birth_place: "",
  mother: "",
  father: "",
  children: [],
  context: "",
  previous_surname: "",
  isCurrentUser: true,
  relationToUser: "",
}

// Store family members in memory (in production, this would be in a database or localStorage)
let familyMembers: FamilyMember[] = [initialUserData]

export function getFamilyTreeData(): FamilyTreeData {
  const currentUser = familyMembers.find((m) => m.isCurrentUser) || initialUserData

  console.log("[v0] Building tree data, total members:", familyMembers.length)
  console.log(
    "[v0] All members:",
    familyMembers.map((m) => ({ name: m.name, relation: m.relationToUser })),
  )

  const relations = {
    // Generation +2 (grandparents)
    grandparents: familyMembers.filter((m) =>
      ["дідусь", "бабуся", "дідусь по батькові", "бабуся по батькові", "дідусь по матері", "бабуся по матері"].includes(
        m.relationToUser?.toLowerCase() || "",
      ),
    ),
    // Generation +1 (parents)
    parents: familyMembers.filter((m) => ["батько", "мати"].includes(m.relationToUser?.toLowerCase() || "")),
    // Generation 0 (siblings and spouse)
    siblings: familyMembers.filter((m) => ["брат", "сестра"].includes(m.relationToUser?.toLowerCase() || "")),
    spouse: familyMembers.filter((m) => ["чоловік", "дружина"].includes(m.relationToUser?.toLowerCase() || "")),
    // Generation -1 (children)
    children: familyMembers.filter((m) => ["син", "дочка"].includes(m.relationToUser?.toLowerCase() || "")),
    // Generation -2 (grandchildren)
    grandchildren: familyMembers.filter((m) => ["онук", "онучка"].includes(m.relationToUser?.toLowerCase() || "")),
  }

  console.log("[v0] Relations grouped:", {
    grandparents: relations.grandparents.length,
    parents: relations.parents.length,
    siblings: relations.siblings.length,
    spouse: relations.spouse.length,
    children: relations.children.length,
    grandchildren: relations.grandchildren.length,
  })

  // Build tree with multiple generations
  const treeWithGenerations = {
    ...currentUser,
    grandparentsData: relations.grandparents.length > 0 ? relations.grandparents : undefined,
    parentsData: relations.parents.length > 0 ? relations.parents : undefined,
    siblingsData: relations.siblings.length > 0 ? relations.siblings : undefined,
    spouseData: relations.spouse.length > 0 ? relations.spouse[0] : undefined,
    childrenData: relations.children.length > 0 ? relations.children : undefined,
    grandchildrenData: relations.grandchildren.length > 0 ? relations.grandchildren : undefined,
  }

  return {
    root: treeWithGenerations,
    totalMembers: familyMembers.length,
  }
}

// Add new family member
export function addFamilyMember(member: Omit<FamilyMember, "id">): FamilyMember {
  const newMember: FamilyMember = {
    ...member,
    id: `member-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
  }

  console.log("[v0] Adding new family member:", newMember)
  familyMembers.push(newMember)
  console.log("[v0] Total family members:", familyMembers.length)

  return newMember
}

// Update existing family member
export function updateFamilyMember(id: string, updates: Partial<FamilyMember>): boolean {
  const index = familyMembers.findIndex((m) => m.id === id)
  if (index === -1) return false

  familyMembers[index] = { ...familyMembers[index], ...updates }
  return true
}

// Get member by ID
export function getFamilyMember(id: string): FamilyMember | undefined {
  return familyMembers.find((m) => m.id === id)
}

// Get all family members as JSON (for export)
export function exportFamilyDataAsJSON(): string {
  return JSON.stringify(familyMembers, null, 2)
}

// Import family data from JSON
export function importFamilyDataFromJSON(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString)
    if (Array.isArray(data)) {
      familyMembers = data
      return true
    }
    return false
  } catch {
    return false
  }
}

// Reset to initial state
export function resetFamilyData(): void {
  familyMembers = [initialUserData]
}

// Get all family members as flat list
export function getAllFamilyMembers(): FamilyMember[] {
  return familyMembers
}

// Delete existing family member
export function deleteFamilyMember(id: string): boolean {
  const member = familyMembers.find((m) => m.id === id)
  if (!member || member.isCurrentUser) return false // Can't delete current user

  familyMembers = familyMembers.filter((m) => m.id !== id)
  return true
}
