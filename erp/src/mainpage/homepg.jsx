import React from 'react'
import Sidebar from '../components/sidebar'
import Headhm from '../components/headhm'
import Datbox from '../components/datbox'

const homepg = () => {
  
  return (
    <div className="overflow-hidden">
     <Headhm/>
     <div className="flex  flex-row">
       < Sidebar/>
       <Datbox/>
     </div>
     
    </div>
  )
}

export default homepg