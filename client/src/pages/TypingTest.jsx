import React, { useState, useEffect, useRef } from 'react'
import { resultsAPI } from '../services/api'
import { generateRandomWords, calculateWPM, calculateAccuracy } from '../utils/wordGenerator'
import { useTheme } from '../context/ThemeContext'

const TypingTest = () => {
  const { isDark } = useTheme()
  const [words, setWords] = useState([])
  const [userInput, setUserInput] = useState('')
  const [startTime, setStartTime] = useState(null)
  const [isTestActive, setIsTestActive] = useState(false)
  const [testComplete, setTestComplete] = useState(false)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(0)
  const [errors, setErrors] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [testResults, setTestResults] = useState(null)
  const [keypressAnimation, setKeypressAnimation] = useState(null)
  const inputRef = useRef(null)
  const timerRef = useRef(null)


  useEffect(() => {
    generateWords()
  }, [])

  useEffect(() => {
    if (isTestActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            endTest()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(timerRef.current)
    }

    return () => clearInterval(timerRef.current)
  }, [isTestActive, timeLeft])

  useEffect(() => {
    if (isTestActive && startTime) {
      const interval = setInterval(() => {
        calculateStats()
      }, 100)

      return () => clearInterval(interval)
    }
  }, [isTestActive, startTime, userInput])

  const generateWords = () => {
    const wordCount = Math.floor(Math.random() * 11) + 20 // 20-30 words
    const selectedWords = generateRandomWords(wordCount)
    setWords(selectedWords)
  }

  const calculateStats = () => {
    if (!startTime) return

    const elapsed = (Date.now() - startTime) / 1000 / 60 // minutes
    const wordsTyped = userInput.trim().split(/\s+/).filter(word => word.length > 0).length
    const currentWpm = calculateWPM(wordsTyped, elapsed)
    setWpm(currentWpm)

    // Calculate accuracy
    const testText = words.join(' ')
    let correctChars = 0
    let totalChars = Math.min(userInput.length, testText.length)
    
    for (let i = 0; i < totalChars; i++) {
      if (userInput[i] === testText[i]) {
        correctChars++
      }
    }
    
    const currentAccuracy = calculateAccuracy(correctChars, totalChars)
    setAccuracy(currentAccuracy)
    setErrors(totalChars - correctChars)
    setCurrentIndex(userInput.length)
  }

  const triggerKeypressAnimation = () => {
    setKeypressAnimation(Date.now())
    setTimeout(() => setKeypressAnimation(null), 100)
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    
    if (!isTestActive && value.length > 0) {
      setIsTestActive(true)
      setStartTime(Date.now())
    }

    setUserInput(value)
    calculateStats()
    triggerKeypressAnimation()

    // Check if all words are completed
    const testText = words.join(' ')
    if (value === testText) {
      endTest()
    }
  }

  const endTest = async () => {
    setIsTestActive(false)
    setTestComplete(true)
    clearInterval(timerRef.current)
    
    // Calculate final stats
    const testText = words.join(' ')
    let correctChars = 0
    let totalChars = Math.min(userInput.length, testText.length)
    
    for (let i = 0; i < totalChars; i++) {
      if (userInput[i] === testText[i]) {
        correctChars++
      }
    }
    
    const finalAccuracy = calculateAccuracy(correctChars, totalChars)
    const finalErrors = totalChars - correctChars
    const wordsTyped = userInput.trim().split(/\s+/).filter(word => word.length > 0).length
    const elapsed = startTime ? (Date.now() - startTime) / 1000 / 60 : 1
    const finalWpm = calculateWPM(wordsTyped, elapsed)

    setAccuracy(finalAccuracy)
    setErrors(finalErrors)
    setWpm(finalWpm)

    const results = {
      wpm: finalWpm,
      accuracy: finalAccuracy,
      errors: finalErrors,
      wordsTyped,
      timeElapsed: 60 - timeLeft
    }

    setTestResults(results)
    await saveResult(finalWpm, finalAccuracy, testText)
  }

  const saveResult = async (wpm, accuracy, testText) => {
    try {
      await resultsAPI.saveResult({
        wpm,
        accuracy,
        testText
      })
    } catch (error) {
      console.error('Error saving result:', error)
    }
  }

  const resetTest = () => {
    generateWords()
    setUserInput('')
    setStartTime(null)
    setIsTestActive(false)
    setTestComplete(false)
    setWpm(0)
    setAccuracy(0)
    setErrors(0)
    setCurrentIndex(0)
    setTimeLeft(60)
    setTestResults(null)
    clearInterval(timerRef.current)
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  const getCharClass = (index) => {
    const testText = words.join(' ')
    if (index >= userInput.length) return 'text-gray-400 dark:text-gray-500'
    if (userInput[index] === testText[index]) return 'text-green-600 dark:text-green-400 bg-green-100/50 dark:bg-green-900/30'
    return 'text-red-600 dark:text-red-400 bg-red-100/50 dark:bg-red-900/30'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all duration-500">
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-light text-gray-800 dark:text-gray-200 mb-2">
            Typing Test
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Type the text below as fast and accurately as possible
          </p>
        </div>

        {!testComplete && (
          <div className="w-full max-w-4xl space-y-8 animate-slide-up">
            {/* Stats Bar */}
            <div className="flex justify-center space-x-8 text-center">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/20 dark:border-gray-700/20">
                <div className="text-3xl font-bold text-red-500 dark:text-red-400">{timeLeft}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">seconds</div>
              </div>
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/20 dark:border-gray-700/20">
                <div className="text-3xl font-bold text-blue-500 dark:text-blue-400">{wpm}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">WPM</div>
              </div>
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/20 dark:border-gray-700/20">
                <div className="text-3xl font-bold text-green-500 dark:text-green-400">{accuracy}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">accuracy</div>
              </div>
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/20 dark:border-gray-700/20">
                <div className="text-3xl font-bold text-orange-500 dark:text-orange-400">{errors}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">errors</div>
              </div>
            </div>

            {/* Text Display */}
            <div className="relative">
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/30 dark:border-gray-700/30">
                <div className="text-2xl md:text-3xl leading-relaxed font-mono text-gray-800 dark:text-gray-200 select-none">
                  {words.map((word, wordIndex) => (
                    <span key={wordIndex} className="inline-block mr-3 mb-2">
                      {word.split('').map((char, charIndex) => {
                        const globalIndex = words.slice(0, wordIndex).join(' ').length + 
                                         (wordIndex > 0 ? 1 : 0) + charIndex
                        return (
                          <span
                            key={`${wordIndex}-${charIndex}`}
                            className={`transition-all duration-150 ${getCharClass(globalIndex)} ${
                              keypressAnimation && globalIndex === userInput.length - 1 ? 'animate-keypress' : ''
                            }`}
                          >
                            {char}
                          </span>
                        )
                      })}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Cursor indicator */}
              <div className="absolute top-8 left-8 w-0.5 h-8 bg-primary-500 dark:bg-primary-400 animate-pulse opacity-0 pointer-events-none" 
                   style={{ 
                     transform: `translateX(${currentIndex * 18}px)`,
                     opacity: isTestActive ? 1 : 0
                   }} />
            </div>

            {/* Input Area */}
            <div className="relative">
              <textarea
                ref={inputRef}
                value={userInput}
                onChange={handleInputChange}
                className="w-full h-24 p-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border-2 border-white/40 dark:border-gray-700/40 rounded-2xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 dark:focus:border-primary-400 resize-none text-xl font-mono text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-300 shadow-lg"
                placeholder="Start typing here..."
                disabled={testComplete}
                autoFocus
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
              />
            </div>
          </div>
        )}

        {testComplete && testResults && (
          <div className="w-full max-w-4xl text-center animate-fade-in">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/30 dark:border-gray-700/30">
              <h2 className="text-4xl font-light text-green-600 dark:text-green-400 mb-8">
                Test Complete!
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-blue-50/80 dark:bg-blue-900/30 rounded-2xl p-6 border border-blue-200/50 dark:border-blue-700/50">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">{testResults.wpm}</div>
                  <div className="text-lg text-blue-800 dark:text-blue-300 font-medium">WPM</div>
                </div>
                <div className="bg-green-50/80 dark:bg-green-900/30 rounded-2xl p-6 border border-green-200/50 dark:border-green-700/50">
                  <div className="text-4xl font-bold text-green-600 dark:text-green-400">{testResults.accuracy}%</div>
                  <div className="text-lg text-green-800 dark:text-green-300 font-medium">Accuracy</div>
                </div>
                <div className="bg-orange-50/80 dark:bg-orange-900/30 rounded-2xl p-6 border border-orange-200/50 dark:border-orange-700/50">
                  <div className="text-4xl font-bold text-orange-600 dark:text-orange-400">{testResults.errors}</div>
                  <div className="text-lg text-orange-800 dark:text-orange-300 font-medium">Errors</div>
                </div>
                <div className="bg-purple-50/80 dark:bg-purple-900/30 rounded-2xl p-6 border border-purple-200/50 dark:border-purple-700/50">
                  <div className="text-4xl font-bold text-purple-600 dark:text-purple-400">{testResults.wordsTyped}</div>
                  <div className="text-lg text-purple-800 dark:text-purple-300 font-medium">Words</div>
                </div>
              </div>
              
              <div className="bg-gray-50/80 dark:bg-gray-700/50 rounded-2xl p-6 mb-8 border border-gray-200/50 dark:border-gray-600/50">
                <p className="text-gray-700 dark:text-gray-300 text-lg">
                  <span className="font-semibold">Time Elapsed:</span> {testResults.timeElapsed} seconds
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={resetTest}
                  className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 text-white px-8 py-4 rounded-2xl font-medium text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Take Another Test
                </button>
                <button
                  onClick={() => window.location.href = '/dashboard'}
                  className="bg-gray-600 hover:bg-gray-700 dark:bg-gray-500 dark:hover:bg-gray-600 text-white px-8 py-4 rounded-2xl font-medium text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  View Dashboard
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TypingTest
