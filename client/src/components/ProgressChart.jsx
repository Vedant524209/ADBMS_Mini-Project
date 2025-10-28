import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const ProgressChart = ({ history }) => {
  if (!history || history.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress Over Time</h3>
        <div className="flex items-center justify-center h-64 text-gray-500">
          <p>No data available for chart</p>
        </div>
      </div>
    )
  }

  // Prepare data for the chart
  const sortedHistory = [...history].sort((a, b) => new Date(a.testDate) - new Date(b.testDate))
  
  const labels = sortedHistory.map((test, index) => `Test ${index + 1}`)
  const wpmData = sortedHistory.map(test => test.wpm)
  const accuracyData = sortedHistory.map(test => test.accuracy)

  const data = {
    labels,
    datasets: [
      {
        label: 'WPM',
        data: wpmData,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.1,
        yAxisID: 'y',
      },
      {
        label: 'Accuracy (%)',
        data: accuracyData,
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.1,
        yAxisID: 'y1',
      },
    ],
  }

  const options = {
    responsive: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      title: {
        display: true,
        text: 'Typing Progress Over Time',
      },
      legend: {
        position: 'top',
      },
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Test Number',
        },
      },
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: 'WPM',
        },
        min: 0,
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        title: {
          display: true,
          text: 'Accuracy (%)',
        },
        min: 0,
        max: 100,
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress Over Time</h3>
      <div className="h-64">
        <Line data={data} options={options} />
      </div>
    </div>
  )
}

export default ProgressChart
