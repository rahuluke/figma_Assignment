import React from 'react'
import Widgets1 from './Widgets1'
import Widgets2 from './Widgets2'
const Widgets = () => {
  return (
    <div className="bg-black w-full min-h-screen p-7">
      {/* container: column on small, two columns on md+ (>=768px) */}
      <div className="bg-[#22252a] w-full h-full rounded-4xl border-4 overflow-hidden flex flex-col md:flex-row">
        {/* left side: optional content, hidden on small screens to save space */}
        <div className="w-full md:w-1/2 p-6 hidden md:flex items-center justify-center text-white">
          <div className="max-w-sm text-center text-gray-300">
          </div>
        </div>

        {/* right side: widgets column — full width on small, half width on md+ */}
        <div className="w-full md:w-1/2 p-8 flex flex-col items-center">
          <div className="w-full">
            <Widgets1 />
          </div>
          <div className="w-full max-w-180">
            <Widgets2 />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Widgets