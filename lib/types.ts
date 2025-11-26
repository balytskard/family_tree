export interface FamilyMember {
  id: string
  surname: string
  name: string
  patronymic: string
  birth_year: string
  death_year: string
  birth_place: string
  mother: string
  father: string
  children: string[]
  context: string
  previous_surname: string
  relationToUser?: string
  isCurrentUser?: boolean
  spouse?: FamilyMember
  childrenData?: FamilyMember[]
  grandparentsData?: FamilyMember[]
  parentsData?: FamilyMember[]
  siblingsData?: FamilyMember[]
  spouseData?: FamilyMember
  grandchildrenData?: FamilyMember[]
}

export interface ArchiveRecord {
  id: string
  name: string
  type: string
  year: number
  location: string
  description: string
  documentUrl?: string
}

export interface FamilyTreeData {
  root: FamilyMember
  totalMembers: number
}
