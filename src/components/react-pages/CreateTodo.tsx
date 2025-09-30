import type React from "react"

import { useState } from "react"

interface TodoFormData {
  title: string
  completed: boolean
  userId: number
}

export default function CreateTodo() {
  const [formData, setFormData] = useState<TodoFormData>({
    title: "",
    completed: false,
    userId: 1,
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title.trim()) {
      setMessage({ type: "error", text: "El título es requerido" })
      return
    }

    try {
      setLoading(true)
      setMessage(null)

      const response = await fetch("https://todoapitest.juansegaliz.com/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Error al crear el todo")
      }

      const data = await response.json()

      setMessage({
        type: "success",
        text: `Todo creado exitosamente con ID: ${data.id}`,
      })

      // Resetear formulario
      setFormData({
        title: "",
        completed: false,
        userId: 1,
      })
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error desconocido",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8 border border-[#B4CDED]">
        <h2 className="text-3xl font-bold text-[#0D1821] mb-6">Crear Nuevo Todo</h2>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === "success"
                ? "bg-[#BFCC94] text-[#0D1821]"
                : "bg-red-50 text-red-600 border border-red-200"
            }`}
          >
            <p className="font-medium">{message.text}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-[#0D1821] font-medium mb-2">
              Título del Todo *
            </label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ingresa el título del todo"
              className="w-full px-4 py-3 border-2 border-[#B4CDED] rounded-lg focus:outline-none focus:border-[#344966] transition-colors"
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="userId" className="block text-[#0D1821] font-medium mb-2">
              ID de Usuario
            </label>
            <input
              type="number"
              id="userId"
              value={formData.userId}
              onChange={(e) => setFormData({ ...formData, userId: Number.parseInt(e.target.value) || 1 })}
              min="1"
              className="w-full px-4 py-3 border-2 border-[#B4CDED] rounded-lg focus:outline-none focus:border-[#344966] transition-colors"
              disabled={loading}
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="completed"
              checked={formData.completed}
              onChange={(e) => setFormData({ ...formData, completed: e.target.checked })}
              className="w-5 h-5 accent-[#BFCC94] cursor-pointer"
              disabled={loading}
            />
            <label htmlFor="completed" className="text-[#0D1821] font-medium cursor-pointer">
              Marcar como completado
            </label>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-[#344966] text-[#F0F4EF] rounded-lg hover:bg-[#0D1821] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creando..." : "Crear Todo"}
            </button>
            <button
              type="button"
              onClick={() => {
                setFormData({ title: "", completed: false, userId: 1 })
                setMessage(null)
              }}
              disabled={loading}
              className="px-6 py-3 bg-[#B4CDED] text-[#344966] rounded-lg hover:bg-[#a3b9d9] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Limpiar
            </button>
          </div>
        </form>

        <div className="mt-6 pt-6 border-t border-[#B4CDED]">
          <a href="/" className="inline-block text-[#344966] hover:text-[#0D1821] font-medium transition-colors">
            ← Volver a la lista
          </a>
        </div>
      </div>
    </div>
  )
}