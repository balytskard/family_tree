"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, FileText, Calendar, MapPin } from "lucide-react"
import { useState } from "react"
import { archiveRecords } from "@/lib/sample-data"

export function ArchiveSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [results, setResults] = useState(archiveRecords)

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setResults(archiveRecords)
      return
    }

    const filtered = archiveRecords.filter(
      (record) =>
        record.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.location.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    setResults(filtered)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Пошук в Архівних Записах</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Введіть прізвище, ім'я або місце..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1"
          />
          <Button onClick={handleSearch} className="bg-primary hover:bg-primary/90">
            <Search className="w-4 h-4 mr-2" />
            Шукати
          </Button>
        </div>

        <div className="space-y-3">
          {results.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Записів не знайдено</p>
            </div>
          ) : (
            results.map((record) => (
              <Card key={record.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-primary" />
                      <h3 className="font-semibold">{record.name}</h3>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        <span>{record.year} рік</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        <span>{record.location}</span>
                      </div>
                      <p className="mt-2">{record.description}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Переглянути
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
