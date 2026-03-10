'use client'

import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react'
import { User } from '@/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: RegisterData) => Promise<boolean>
  logout: () => void
}

interface RegisterData {
  firstName: string
  lastName: string
  email: string
  password: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true
}

// Mock user database (in real app, this would be on a server)
let users: Array<User & { password: string }> = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'password123', // In real app, this would be hashed
    phone: '+1 (555) 123-4567'
  }
]

function authReducer(state: AuthState, action: any): AuthState {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return {
        user: action.payload,
        isAuthenticated: true,
        isLoading: false
      }
    case 'LOGIN_FAILURE':
      return {
        user: null,
        isAuthenticated: false,
        isLoading: false
      }
    case 'LOGOUT':
      return {
        user: null,
        isAuthenticated: false,
        isLoading: false
      }
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      }
    case 'INIT_SESSION':
      return {
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false
      }
    default:
      return state
  }
}

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    // Check for existing session on mount
    const savedUser = localStorage.getItem('ecentials_user')
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser)
        dispatch({ type: 'INIT_SESSION', payload: user })
      } catch (error) {
        localStorage.removeItem('ecentials_user')
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    } else {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: 'SET_LOADING', payload: true })
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const user = users.find(u => u.email === email && u.password === password)
    
    if (user) {
      const { password: _, ...userWithoutPassword } = user
      dispatch({ type: 'LOGIN_SUCCESS', payload: userWithoutPassword })
      localStorage.setItem('ecentials_user', JSON.stringify(userWithoutPassword))
      return true
    } else {
      dispatch({ type: 'LOGIN_FAILURE' })
      return false
    }
  }

  const register = async (userData: RegisterData): Promise<boolean> => {
    dispatch({ type: 'SET_LOADING', payload: true })
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Check if user already exists
    const existingUser = users.find(u => u.email === userData.email)
    if (existingUser) {
      dispatch({ type: 'LOGIN_FAILURE' })
      return false
    }
    
    // Create new user
    const newUser: User & { password: string } = {
      id: Date.now().toString(),
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      password: userData.password, // In real app, this would be hashed
      phone: ''
    }
    
    users.push(newUser)
    
    const { password: _, ...userWithoutPassword } = newUser
    dispatch({ type: 'LOGIN_SUCCESS', payload: userWithoutPassword })
    localStorage.setItem('ecentials_user', JSON.stringify(userWithoutPassword))
    return true
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
    localStorage.removeItem('ecentials_user')
  }

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
