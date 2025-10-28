import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const Home = () => {
  const { user } = useAuth()
  const { isDark } = useTheme()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-light text-gray-800 dark:text-gray-200 mb-6 animate-fade-in">
            Master Your Typing Speed
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto animate-slide-up">
            Improve your typing speed and accuracy with our comprehensive typing tests. 
            Track your progress and compete with yourself to become a typing master.
          </p>
          
          {user ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link 
                to="/test"
                className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-2xl text-white bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Start Typing Test
              </Link>
              <Link 
                to="/dashboard"
                className="inline-flex items-center px-8 py-4 border-2 border-primary-600 dark:border-primary-400 text-lg font-medium rounded-2xl text-primary-600 dark:text-primary-400 bg-white/80 dark:bg-gray-800/80 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 backdrop-blur-sm"
              >
                View Dashboard
              </Link>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link 
                to="/register"
                className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-2xl text-white bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Get Started
              </Link>
              <Link 
                to="/login"
                className="inline-flex items-center px-8 py-4 border-2 border-primary-600 dark:border-primary-400 text-lg font-medium rounded-2xl text-primary-600 dark:text-primary-400 bg-white/80 dark:bg-gray-800/80 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 backdrop-blur-sm"
              >
                Login
              </Link>
            </div>
          )}
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center border border-white/30 dark:border-gray-700/30 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-20 h-20 bg-primary-100/80 dark:bg-primary-900/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-light text-gray-800 dark:text-gray-200 mb-4">Speed Testing</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Test your typing speed with various text samples and get instant feedback on your performance.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center border border-white/30 dark:border-gray-700/30 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-20 h-20 bg-primary-100/80 dark:bg-primary-900/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-light text-gray-800 dark:text-gray-200 mb-4">Progress Tracking</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Track your typing history, monitor improvements, and see your best performances over time.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center border border-white/30 dark:border-gray-700/30 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-20 h-20 bg-primary-100/80 dark:bg-primary-900/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-light text-gray-800 dark:text-gray-200 mb-4">Real-time Feedback</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Get immediate feedback on your typing accuracy and speed as you type.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
