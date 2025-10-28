import React, { useState, useEffect } from 'react'
import { resultsAPI } from '../services/api'
import ProgressChart from '../components/ProgressChart'
import { getPerformanceLevel } from '../utils/dashboardUtils'

const Dashboard = () => {
  const [history, setHistory] = useState([])
  const [bestResults, setBestResults] = useState({})
  const [statistics, setStatistics] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setError(null)
      const [historyResponse, bestResponse] = await Promise.all([
        resultsAPI.getHistory(),
        resultsAPI.getBestResults()
      ])
      
      const historyData = historyResponse.data.history || []
      setHistory(historyData)
      setBestResults(bestResponse.data)
      
      // Calculate statistics
      calculateStatistics(historyData)
    } catch (error) {
      console.error('Error fetching data:', error)
      setError('Failed to load dashboard data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const calculateStatistics = (historyData) => {
    if (historyData.length === 0) {
      setStatistics({
        averageWpm: 0,
        averageAccuracy: 0,
        totalTests: 0,
        improvement: 0
      })
      return
    }

    const wpmValues = historyData.map(test => test.wpm)
    const accuracyValues = historyData.map(test => test.accuracy)
    
    const averageWpm = Math.round(wpmValues.reduce((sum, wpm) => sum + wpm, 0) / wpmValues.length)
    const averageAccuracy = Math.round(accuracyValues.reduce((sum, acc) => sum + acc, 0) / accuracyValues.length)
    
    // Calculate improvement (compare first 5 tests with last 5 tests)
    let improvement = 0
    if (historyData.length >= 10) {
      const firstFive = wpmValues.slice(0, 5)
      const lastFive = wpmValues.slice(-5)
      const firstAvg = firstFive.reduce((sum, wpm) => sum + wpm, 0) / firstFive.length
      const lastAvg = lastFive.reduce((sum, wpm) => sum + wpm, 0) / lastFive.length
      improvement = Math.round(lastAvg - firstAvg)
    }

    setStatistics({
      averageWpm,
      averageAccuracy,
      totalTests: historyData.length,
      improvement
    })
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getWpmColor = (wpm) => {
    if (wpm >= 60) return 'text-green-600'
    if (wpm >= 40) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getAccuracyColor = (accuracy) => {
    if (accuracy >= 95) return 'text-green-600'
    if (accuracy >= 85) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">{error}</div>
          <button
            onClick={fetchData}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Your Dashboard</h1>
          {statistics.averageWpm > 0 && (
            <div className="text-right">
              <div className={`text-lg font-semibold ${getPerformanceLevel(statistics.averageWpm).color}`}>
                {getPerformanceLevel(statistics.averageWpm).level}
              </div>
              <div className="text-sm text-gray-600">Performance Level</div>
            </div>
          )}
        </div>

        {/* Statistics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Best WPM</p>
                <p className="text-2xl font-semibold text-gray-900">{bestResults.bestWpm || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Best Accuracy</p>
                <p className="text-2xl font-semibold text-gray-900">{bestResults.bestAccuracy || 0}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Average WPM</p>
                <p className="text-2xl font-semibold text-gray-900">{statistics.averageWpm || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-orange-100 text-orange-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Improvement</p>
                <p className={`text-2xl font-semibold ${statistics.improvement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {statistics.improvement >= 0 ? '+' : ''}{statistics.improvement || 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Chart */}
        {history.length > 0 && (
          <div className="mb-8">
            <ProgressChart history={history} />
          </div>
        )}

        {/* Typing History Table */}
        <div className="bg-white rounded-lg shadow-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Typing History</h2>
            <p className="text-sm text-gray-600 mt-1">
              {statistics.totalTests} tests completed • Average: {statistics.averageWpm} WPM, {statistics.averageAccuracy}% accuracy
            </p>
          </div>
          
          {history.length === 0 ? (
            <div className="p-8 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No tests yet</h3>
              <p className="mt-1 text-sm text-gray-500">Start your first typing test to see your results here.</p>
              <div className="mt-4">
                <a
                  href="/test"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                  Take Your First Test
                </a>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      WPM
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Accuracy
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Text Preview
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {history.slice().reverse().map((result, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(result.testDate)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <span className={getWpmColor(result.wpm)}>
                          {result.wpm}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={getAccuracyColor(result.accuracy)}>
                          {result.accuracy}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {result.testText.substring(0, 50)}...
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
