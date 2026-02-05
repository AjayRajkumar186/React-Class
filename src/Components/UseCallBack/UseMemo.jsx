import React, { useMemo, useState } from 'react'

const UseMemo = () => {

  const [count, setCount] = useState(0);
  const [num, setNum] = useState(1);

  const heavyResult = useMemo(() => {
    console.log("Heavy Calculation" , num);
    let sum = 0;
    for (let i=0; i < 10000000; i++){
      sum += i;
    }
    return sum + num;
  },[num]);
  return (
    <div>
      <h2>UseMemo</h2>
      <h3>Result: {heavyResult}</h3>
      <p>count {count}</p>
      <button onClick={() => setCount(count + 1)}>change Count</button>
      <button onClick={() => setNum(num + 1)}>change Num</button>
    </div>
  )
}

export default UseMemo