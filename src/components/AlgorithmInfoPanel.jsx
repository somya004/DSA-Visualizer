import React from 'react'

const AlgorithmInfoPanel = ({ algorithmInfo, algorithmType }) => {
  if (!algorithmInfo) {
    return (
      <div className="bg-white dark:bg-dark-100 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-200 p-6 animate-slide-up">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 bg-gray-100 dark:bg-dark-200 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-6 h-6 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Algorithm Information</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Select an algorithm to view details</p>
        </div>
      </div>
    )
  }

  const isSorting = algorithmType === 'sorting'

  return (
    <div className="bg-white dark:bg-dark-100 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-200 p-6 animate-slide-up">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
          {isSorting ? (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          ) : (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          )}
        </div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{algorithmInfo.name}</h3>
      </div>
      
      <div className="space-y-6">
        <div className="bg-gray-50 dark:bg-dark-200 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider mb-4 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            Complexity Analysis
          </h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-2 bg-white dark:bg-dark-100 rounded-lg">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Time:</span>
              <span className="text-sm font-mono font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-lg">
                {algorithmInfo.timeComplexity}
              </span>
            </div>
            <div className="flex justify-between items-center p-2 bg-white dark:bg-dark-100 rounded-lg">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Space:</span>
              <span className="text-sm font-mono font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-3 py-1 rounded-lg">
                {algorithmInfo.spaceComplexity}
              </span>
            </div>
            {isSorting && (
              <>
                <div className="flex justify-between items-center p-2 bg-white dark:bg-dark-100 rounded-lg">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Best:</span>
                  <span className="text-sm font-mono font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-3 py-1 rounded-lg">
                    {algorithmInfo.bestCase}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white dark:bg-dark-100 rounded-lg">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Average:</span>
                  <span className="text-sm font-mono font-semibold text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/30 px-3 py-1 rounded-lg">
                    {algorithmInfo.averageCase}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white dark:bg-dark-100 rounded-lg">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Worst:</span>
                  <span className="text-sm font-mono font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30 px-3 py-1 rounded-lg">
                    {algorithmInfo.worstCase}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white dark:bg-dark-100 rounded-lg">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Stable:</span>
                  <span className={`text-sm font-semibold px-3 py-1 rounded-lg ${
                    algorithmInfo.stable === 'Yes' 
                      ? 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30' 
                      : 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30'
                  }`}>
                    {algorithmInfo.stable}
                  </span>
                </div>
              </>
            )}
            {!isSorting && algorithmInfo.useCase && (
              <div className="flex justify-between items-center p-2 bg-white dark:bg-dark-100 rounded-lg">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Use Case:</span>
                <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 px-3 py-1 rounded-lg">
                  {algorithmInfo.useCase}
                </span>
              </div>
            )}
          </div>
        </div>
        
        <div>
          <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider mb-3 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            How It Works
          </h4>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-100 dark:border-blue-800/30">
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              {algorithmInfo.explanation}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlgorithmInfoPanel
