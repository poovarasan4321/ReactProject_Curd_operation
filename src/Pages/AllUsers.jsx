import React, { useEffect, useState } from 'react'


const AllUsers = () => {
  let [data, setData] = useState(null);
  console.log(data);



  useEffect(() => {
    setTimeout(() => {
      async function abc() {
        let responseFromServer = await fetch("https://69a7c0822cd1d055269176d2.mockapi.io/task")
        let dataFromServer = await responseFromServer.json();

        setData(dataFromServer)
        // console.log(dataFromServer);

      }
      abc()
    }, 800)
  }, [])


  return (

    <div>
      {data ? (

        <div className="grid grid-cols-3 gap-4 m-4">
          {data.map((user) => {
            return (
              <div key={user.id} className="border p-4 rounded shadow">
                <h1 className='text-center mb-1'>NAME : {user.name}</h1>
                <img src={user.avatar} alt="" />
              </div>
            );
          })}
        </div>
      ) : (
        <div className='flex justify-center items-center p-10 mt-20'>

          <img
            src="../../public/Double Ring@1x-1.0s-200px-200px.gif" alt="" />
        </div>
      )}
    </div>

  )
}

export default AllUsers
