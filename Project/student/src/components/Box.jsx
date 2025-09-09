import React from 'react'

function Box({students}) {
  return (
         <table className=' tabl w-[50%] border-1 border-solid border-[#000] '>
            <thead>
                <tr>
                    <th>SL.No</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Course</th>
                </tr>
            </thead>
            <tbody>
                {students.map((s,index)=>(
                    <tr key={index}>
                        <td>{index+1}</td>
                        <td>{s.name}</td>
                        <td>{s.age}</td>
                        <td>{s.course}</td>
                    </tr>
                ))}
            </tbody>
        </table>
  )
}

export default Box