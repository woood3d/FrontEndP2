import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Register() {
  const { register, loading } = useAuth()
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmarPassword: '',
    rol: 'cliente',
  })
  const [errors, setErrors] = useState({})

  const validar = () => {
    const errs = {}
    if (!form.nombre.trim()) errs.nombre = 'El nombre es obligatorio'
    if (!form.email.trim()) errs.email = 'El correo es obligatorio'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Correo inválido'
    if (!form.password) errs.password = 'La contraseña es obligatoria'
    else if (form.password.length < 6) errs.password = 'Mínimo 6 caracteres'
    if (form.password !== form.confirmarPassword) errs.confirmarPassword = 'Las contraseñas no coinciden'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validar()) {
      const { confirmarPassword, ...datos } = form
      register(datos)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">Crear Cuenta</h1>

        <label className="mb-1 block text-sm font-medium text-gray-600">Nombre</label>
        <input
          type="text"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          className="mb-1 w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        {errors.nombre && <p className="mb-2 text-sm text-red-500">{errors.nombre}</p>}

        <label className="mb-1 block text-sm font-medium text-gray-600">Correo electrónico</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="mb-1 w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        {errors.email && <p className="mb-2 text-sm text-red-500">{errors.email}</p>}

        <label className="mb-1 block text-sm font-medium text-gray-600">Contraseña</label>
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="mb-1 w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        {errors.password && <p className="mb-2 text-sm text-red-500">{errors.password}</p>}

        <label className="mb-1 block text-sm font-medium text-gray-600">Confirmar contraseña</label>
        <input
          type="password"
          value={form.confirmarPassword}
          onChange={(e) => setForm({ ...form, confirmarPassword: e.target.value })}
          className="mb-1 w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        {errors.confirmarPassword && <p className="mb-4 text-sm text-red-500">{errors.confirmarPassword}</p>}

        <label className="mb-1 block text-sm font-medium text-gray-600">Rol</label>
        <select
          value={form.rol}
          onChange={(e) => setForm({ ...form, rol: e.target.value })}
          className="mb-4 w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="cliente">Cliente</option>
          <option value="especialista">Especialista</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-green-600 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>

        <p className="mt-4 text-center text-sm text-gray-500">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">Inicia sesión</Link>
        </p>
      </form>
    </div>
  )
}
