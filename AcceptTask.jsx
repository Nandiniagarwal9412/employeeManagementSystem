import React from 'react'

const AcceptTask = ({data}) => {

  return (
      <div className='h-full flex-shrink-0 w-[300px] bg-red-400 rounded-xl p-5' >
      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
        <h4 className='text-sm'>{data.taskDate}</h4>
      </div>
      <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
      <p className='text-sm mt-2 '>
       {data.taskDescription}
      </p>
      <div className='flex justify-between mt-4 gap-4'>
        <button className='bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 transition duration-200'> Mark as Completed</button>
        <button className='bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 transition duration-200'> Mark as Failed</button>
      </div>
      </div>
  )
}

export default AcceptTask
