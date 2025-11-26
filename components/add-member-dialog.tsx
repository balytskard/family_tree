"use client"

import type React from "react"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useEffect } from "react"
import { addFamilyMember, updateFamilyMember, getFamilyMember } from "@/lib/family-data"

interface AddMemberDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  editMemberId?: string
}

export function AddMemberDialog({ open, onOpenChange, editMemberId }: AddMemberDialogProps) {
  const [formData, setFormData] = useState({
    surname: "",
    name: "",
    patronymic: "",
    birth_year: "",
    death_year: "",
    birth_place: "",
    mother: "",
    father: "",
    children: "",
    context: "",
    previous_surname: "",
    relationToUser: "",
  })

  useEffect(() => {
    if (editMemberId) {
      const member = getFamilyMember(editMemberId)
      if (member) {
        setFormData({
          surname: member.surname || "",
          name: member.name || "",
          patronymic: member.patronymic || "",
          birth_year: member.birth_year || "",
          death_year: member.death_year || "",
          birth_place: member.birth_place || "",
          mother: member.mother || "",
          father: member.father || "",
          children: member.children.join(", ") || "",
          context: member.context || "",
          previous_surname: member.previous_surname || "",
          relationToUser: member.relationToUser || "",
        })
      }
    } else {
      setFormData({
        surname: "",
        name: "",
        patronymic: "",
        birth_year: "",
        death_year: "",
        birth_place: "",
        mother: "",
        father: "",
        children: "",
        context: "",
        previous_surname: "",
        relationToUser: "",
      })
    }
  }, [editMemberId, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const childrenArray = formData.children
      .split(",")
      .map((c) => c.trim())
      .filter((c) => c)

    if (editMemberId) {
      updateFamilyMember(editMemberId, {
        ...formData,
        children: childrenArray,
      })
    } else {
      addFamilyMember({
        ...formData,
        children: childrenArray,
        isCurrentUser: false,
      })
    }

    window.dispatchEvent(new Event("familyDataChanged"))

    setFormData({
      surname: "",
      name: "",
      patronymic: "",
      birth_year: "",
      death_year: "",
      birth_place: "",
      mother: "",
      father: "",
      children: "",
      context: "",
      previous_surname: "",
      relationToUser: "",
    })

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editMemberId ? "Редагувати Члена Родини" : "Додати Члена Родини"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="relationToUser">
              Зв'язок зі мною <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.relationToUser}
              onValueChange={(value) => setFormData({ ...formData, relationToUser: value })}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Оберіть зв'язок" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="батько">Батько</SelectItem>
                <SelectItem value="мати">Мати</SelectItem>
                <SelectItem value="дідусь">Дідусь</SelectItem>
                <SelectItem value="бабуся">Бабуся</SelectItem>
                <SelectItem value="прадідусь">Прадідусь</SelectItem>
                <SelectItem value="прабабуся">Прабабуся</SelectItem>
                <SelectItem value="син">Син</SelectItem>
                <SelectItem value="донька">Донька</SelectItem>
                <SelectItem value="внук">Внук</SelectItem>
                <SelectItem value="внучка">Внучка</SelectItem>
                <SelectItem value="брат">Брат</SelectItem>
                <SelectItem value="сестра">Сестра</SelectItem>
                <SelectItem value="дядько">Дядько</SelectItem>
                <SelectItem value="тітка">Тітка</SelectItem>
                <SelectItem value="племінник">Племінник</SelectItem>
                <SelectItem value="племінниця">Племінниця</SelectItem>
                <SelectItem value="чоловік">Чоловік</SelectItem>
                <SelectItem value="дружина">Дружина</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="surname">Прізвище</Label>
              <Input
                id="surname"
                value={formData.surname}
                onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
                placeholder="Франко"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">
                Ім'я <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Іван"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="patronymic">По батькові</Label>
            <Input
              id="patronymic"
              value={formData.patronymic}
              onChange={(e) => setFormData({ ...formData, patronymic: e.target.value })}
              placeholder="Якович"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="birth_year">Рік народження</Label>
              <Input
                id="birth_year"
                value={formData.birth_year}
                onChange={(e) => setFormData({ ...formData, birth_year: e.target.value })}
                placeholder="1856 (27.08)"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="death_year">Рік смерті</Label>
              <Input
                id="death_year"
                value={formData.death_year}
                onChange={(e) => setFormData({ ...formData, death_year: e.target.value })}
                placeholder="1916 (28.05)"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="birth_place">Місце народження</Label>
            <Input
              id="birth_place"
              value={formData.birth_place}
              onChange={(e) => setFormData({ ...formData, birth_place: e.target.value })}
              placeholder="Нагуєвичі"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="mother">Мати (повне ім'я)</Label>
              <Input
                id="mother"
                value={formData.mother}
                onChange={(e) => setFormData({ ...formData, mother: e.target.value })}
                placeholder="Марія Кульчицька"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="father">Батько (повне ім'я)</Label>
              <Input
                id="father"
                value={formData.father}
                onChange={(e) => setFormData({ ...formData, father: e.target.value })}
                placeholder="Яків Франко"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="children">Діти (через кому)</Label>
            <Input
              id="children"
              value={formData.children}
              onChange={(e) => setFormData({ ...formData, children: e.target.value })}
              placeholder="Андрій, Тарас, Петро, Анна"
            />
            <p className="text-xs text-muted-foreground">Введіть імена дітей через кому</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="previous_surname">Попереднє прізвище</Label>
            <Input
              id="previous_surname"
              value={formData.previous_surname}
              onChange={(e) => setFormData({ ...formData, previous_surname: e.target.value })}
              placeholder="Якщо змінювалось (наприклад, до шлюбу)"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="context">Додаткова інформація</Label>
            <Textarea
              id="context"
              value={formData.context}
              onChange={(e) => setFormData({ ...formData, context: e.target.value })}
              placeholder="Видатний український письменник, вчений, громадський діяч..."
              rows={3}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground">Біографічні відомості, посади, досягнення</p>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Скасувати
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              {editMemberId ? "Зберегти зміни" : "Додати родича"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
