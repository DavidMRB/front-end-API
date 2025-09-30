import { useState, useEffect } from "react"

interface Todo {
  id: number
  title: string
  completed: boolean
  userId?: number
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch("https://todoapitest.juansegaliz.com/todos")

      if (!response.ok) {
        throw new Error("Error al cargar los todos")
      }

      const data = await response.json()
      setTodos(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
    } finally {
      setLoading(false)
    }
  }

  const filteredTodos = todos.filter((todo) => todo.title.toLowerCase().includes(searchTerm.toLowerCase()))

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#344966] border-r-transparent"></div>
          <p className="mt-4 text-[#344966] font-medium">Cargando todos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <p className="text-red-600 font-medium">Error: {error}</p>
        <button
          onClick={fetchTodos}
          className="mt-4 px-6 py-2 bg-[#344966] text-[#F0F4EF] rounded-lg hover:bg-[#0D1821] transition-colors"
        >
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6 border border-[#B4CDED]">
        <h2 className="text-3xl font-bold text-[#0D1821] mb-6">Lista de Todos</h2>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Buscar todos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#B4CDED] rounded-lg focus:outline-none focus:border-[#344966] transition-colors"
          />
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="text-[#344966] font-medium">
            Total: {filteredTodos.length} {filteredTodos.length === 1 ? "todo" : "todos"}
          </p>
          <button
            onClick={fetchTodos}
            className="px-4 py-2 bg-[#BFCC94] text-[#0D1821] rounded-lg hover:bg-[#a8b582] transition-colors font-medium"
          >
            Actualizar Lista
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredTodos.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center border border-[#B4CDED]">
            <p className="text-[#344966] text-lg">No se encontraron todos</p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 hover:shadow-lg transition-shadow"
              style={{
                borderLeftColor: todo.completed ? "#BFCC94" : "#B4CDED",
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-[#0D1821] text-[#F0F4EF] rounded-full text-sm font-medium">
                      ID: {todo.id}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        todo.completed ? "bg-[#BFCC94] text-[#0D1821]" : "bg-[#B4CDED] text-[#344966]"
                      }`}
                    >
                      {todo.completed ? "Completado" : "Pendiente"}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#0D1821] leading-relaxed">{todo.title}</h3>
                  {todo.userId && <p className="text-sm text-[#344966] mt-2">Usuario ID: {todo.userId}</p>}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}