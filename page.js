'use client'

import { useState, useEffect } from 'react'
import Header from './components/Header'
import Home from './components/Home'
import Menu from './components/Menu'
import About from './components/About'
import Contact from './components/Contact'
import FreeWall from './components/FreeWall'
import AuthModal from './components/AuthModal'

export default function MainPage() {
  const [currentSection, setCurrentSection] = useState('home')
  const [user, setUser] = useState(null)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const response = await fetch('/api/auth?action=check')
      const data = await response.json()

      if (data.authenticated) {
        setUser(data.user)
      }
    } catch (err) {
      console.error('Auth check failed:', err)
    }
  }

  const handleAuthSuccess = (userData) => {
    setUser(userData)
    setShowLoginModal(false)
    setShowRegisterModal(false)
  }

  const handleLogout = async () => {
    try {
      const formData = new FormData()
      formData.append('action', 'logout')

      await fetch('/api/auth', {
        method: 'POST',
        body: formData
      })

      setUser(null)
    } catch (err) {
      console.error('Logout failed:', err)
    }
  }

  const showSection = (sectionId) => {
    setCurrentSection(sectionId)
  }

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home':
        return <Home />
      case 'menu':
        return <Menu />
      case 'about':
        return <About />
      case 'contact':
        return <Contact />
      case 'freewall':
        return <FreeWall />
      default:
        return <Home />
    }
  }

  return (
    <div>
      <Header 
        currentSection={currentSection}
        onSectionChange={showSection}
        user={user}
        onLoginClick={() => setShowLoginModal(true)}
        onRegisterClick={() => setShowRegisterModal(true)}
        onLogout={handleLogout}
      />
      
      {renderCurrentSection()}

      <AuthModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        mode="login"
        onAuthSuccess={handleAuthSuccess}
      />

      <AuthModal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        mode="register"
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  )
}
