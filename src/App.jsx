
import { useState } from 'react'

import RoleSelection from './pages/RoleSelection/RoleSelection'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import Dashboard from './pages/Dashboard/Dashboard'
import Appointments from './pages/Appointments/Appointments'
import LabResults from './pages/LabResults/LabResults'
import Medications from './pages/Medications/Medications'
import Profile from './pages/Profile/Profile'
import PatientLayout from './layouts/PatientLayout'

import './App.css'

function App() {
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('patientLoggedIn') === 'true'
      ? 'patient'
      : null
  })

  const [currentPage, setCurrentPage] = useState(() => {
    return localStorage.getItem('patientLoggedIn') === 'true'
      ? 'dashboard'
      : 'role'
  })

  const [language, setLanguage] = useState('ar')
  const [isLoading, setIsLoading] = useState(false)
  const [animationKey, setAnimationKey] = useState(0)

  // Change language
  const handleLanguageChange = () => {
    setIsLoading(true)

    setTimeout(() => {
      setLanguage((previous) => previous === 'ar' ? 'en' : 'ar')
      setAnimationKey((previous) => previous + 1)
      setIsLoading(false)
    }, 800)
  }

  // Select user role
  const handleRoleSelection = (role) => {
    setUserRole(role)

    if (role === 'patient') {
      setCurrentPage('login')
    } else {
      setCurrentPage('doctorComingSoon')
    }
  }

  // Login success
  const handleLoginSuccess = () => {
    localStorage.setItem('patientLoggedIn', 'true')
    setUserRole('patient')
    setCurrentPage('dashboard')
  }

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('patientLoggedIn')
    setUserRole(null)
    setCurrentPage('role')
  }

  // Render pages
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard key={animationKey} language={language} />

      case 'appointments':
        return <Appointments language={language} />

      case 'labResults':
        return <LabResults language={language} />

      case 'medications':
        return <Medications language={language} />

      case 'profile':
        return <Profile language={language} />

      default:
        return null
    }
  }

  // Role selection page
  if (currentPage === 'role') {
    return (
      <RoleSelection
        onSelectRole={handleRoleSelection}
        language={language}
        onLanguageChange={handleLanguageChange}
        isLoading={isLoading}
      />
    )
  }

  // Doctor coming soon page
  if (currentPage === 'doctorComingSoon') {
    return (
      <div
        className="doctor-coming-soon"
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <h1>
          {language === 'ar'
            ? 'بوابة الطبيب قريباً'
            : 'Doctor Portal Coming Soon'}
        </h1>

        <p>
          {language === 'ar'
            ? 'نعمل حالياً على تجهيز بوابة الطبيب'
            : 'We are currently preparing the doctor portal'}
        </p>

        <button onClick={() => setCurrentPage('role')}>
          {language === 'ar' ? 'العودة' : 'Go Back'}
        </button>
      </div>
    )
  }

  // Login page
  if (currentPage === 'login') {
    return (
      <Login
        language={language}
        onRegisterClick={() => setCurrentPage('register')}
        onLoginSuccess={handleLoginSuccess}
        onLanguageChange={handleLanguageChange}
        isLoading={isLoading}
      />
    )
  }

  // Register page
  if (currentPage === 'register') {
    return (
      <Register
        language={language}
        onLoginClick={() => setCurrentPage('login')}
        onLanguageChange={handleLanguageChange}
        isLoading={isLoading}
      />
    )
  }

  // Patient portal
  return (
    <PatientLayout
      language={language}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      onLanguageChange={handleLanguageChange}
      onLogout={handleLogout}
      isLoading={isLoading}
    >
      {renderPage()}
    </PatientLayout>
  )
}

export default App
