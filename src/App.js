import React from "react";
function App(){
  const arr=[1,2,3,4,5,6];
  let max=arr[0];
  for (let i=1;i<arr.length;i++){
    if(arr[i]>max){
      max=arr[i];
    }
  }
  return (
    <div>
      <h1>max:{max}</h1>
    </div>
  );
}
export default App;