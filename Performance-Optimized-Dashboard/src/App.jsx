import WithLogger from './withLogger'
import Dashboard from './Dashboard'
import Analytics from './Analytics'

import React, { Suspense, lazy, useState } from 'react'
import './App.css'

const Reports = lazy(()=>import('./Reports'))

const DashboardWithLogger =WithLogger(Dashboard)
const AnalyticsWithLogger =WithLogger(Analytics)
const ReportsWithLogger =WithLogger(Reports)

export default function App(){
  const [page, setPage]= useState('dashboard')

  return(
    <div>
      <h1>Performance Optimized Dashboard</h1>

      <nav>
        <button onClick={()=> setPage('dashboard')}>Dashboard</button>
        <button onClick={()=> setPage('analytics')}>Analytics</button>
        <button onClick={()=> setPage('reports')}>Reports</button>
      </nav>

      <Suspense fallback={<p>Loading the page...</p>}>
      {page==="dashboard" && <DashboardWithLogger/>}
      {page==="analytics" && <AnalyticsWithLogger/>}
      {page==="reports" && <ReportsWithLogger/>}
      </Suspense>
    </div>
  )
}