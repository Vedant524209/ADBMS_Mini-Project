// Utility functions for dashboard calculations and formatting

export const calculateStatistics = (historyData) => {
  if (!historyData || historyData.length === 0) {
    return {
      averageWpm: 0,
      averageAccuracy: 0,
      totalTests: 0,
      improvement: 0,
      bestWpm: 0,
      bestAccuracy: 0
    }
  }

  const wpmValues = historyData.map(test => test.wpm)
  const accuracyValues = historyData.map(test => test.accuracy)
  
  const averageWpm = Math.round(wpmValues.reduce((sum, wpm) => sum + wpm, 0) / wpmValues.length)
  const averageAccuracy = Math.round(accuracyValues.reduce((sum, acc) => sum + acc, 0) / accuracyValues.length)
  const bestWpm = Math.max(...wpmValues)
  const bestAccuracy = Math.max(...accuracyValues)
  
  // Calculate improvement (compare first 5 tests with last 5 tests)
  let improvement = 0
  if (historyData.length >= 10) {
    const firstFive = wpmValues.slice(0, 5)
    const lastFive = wpmValues.slice(-5)
    const firstAvg = firstFive.reduce((sum, wpm) => sum + wpm, 0) / firstFive.length
    const lastAvg = lastFive.reduce((sum, wpm) => sum + wpm, 0) / lastFive.length
    improvement = Math.round(lastAvg - firstAvg)
  }

  return {
    averageWpm,
    averageAccuracy,
    totalTests: historyData.length,
    improvement,
    bestWpm,
    bestAccuracy
  }
}

export const getPerformanceColor = (value, type) => {
  if (type === 'wpm') {
    if (value >= 60) return 'text-green-600'
    if (value >= 40) return 'text-yellow-600'
    return 'text-red-600'
  }
  
  if (type === 'accuracy') {
    if (value >= 95) return 'text-green-600'
    if (value >= 85) return 'text-yellow-600'
    return 'text-red-600'
  }
  
  return 'text-gray-600'
}

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const getPerformanceLevel = (wpm) => {
  if (wpm >= 80) return { level: 'Expert', color: 'text-green-600' }
  if (wpm >= 60) return { level: 'Advanced', color: 'text-blue-600' }
  if (wpm >= 40) return { level: 'Intermediate', color: 'text-yellow-600' }
  if (wpm >= 20) return { level: 'Beginner', color: 'text-orange-600' }
  return { level: 'Novice', color: 'text-red-600' }
}
