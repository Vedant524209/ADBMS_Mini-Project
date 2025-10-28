// Utility function for generating random words
export const generateRandomWords = (count = 25) => {
  const wordList = [
    'apple', 'banana', 'cherry', 'dragon', 'elephant', 'forest', 'guitar', 'happiness', 'island', 'jungle',
    'kangaroo', 'lighthouse', 'mountain', 'ocean', 'penguin', 'rainbow', 'sunshine', 'tiger', 'umbrella', 'volcano',
    'waterfall', 'xylophone', 'yellow', 'zebra', 'adventure', 'butterfly', 'crystal', 'diamond', 'eagle', 'firefly',
    'garden', 'harmony', 'inspire', 'journey', 'kingdom', 'liberty', 'magic', 'nature', 'oasis', 'peace',
    'quest', 'river', 'sparkle', 'treasure', 'universe', 'victory', 'wisdom', 'youth', 'zenith', 'bliss',
    'champion', 'discover', 'explore', 'fantasy', 'genius', 'hero', 'imagine', 'journey', 'knowledge', 'legend',
    'mystery', 'noble', 'optimistic', 'passion', 'quality', 'remarkable', 'success', 'triumph', 'unique', 'vibrant',
    'wonderful', 'excellent', 'brilliant', 'amazing', 'incredible', 'fantastic', 'outstanding', 'spectacular', 'magnificent', 'extraordinary'
  ]

  // Shuffle the array and select the requested number of words
  const shuffled = [...wordList].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, Math.min(count, wordList.length))
}

// Calculate WPM (Words Per Minute)
export const calculateWPM = (wordsTyped, timeInMinutes) => {
  return timeInMinutes > 0 ? Math.round(wordsTyped / timeInMinutes) : 0
}

// Calculate accuracy percentage
export const calculateAccuracy = (correctChars, totalChars) => {
  return totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100
}
