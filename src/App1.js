// let arr=[7,8,9,10];
// arr.sort((a,b)=>b-a);
// let fourtarr=arr[3];
// console.log("fourth",fourtarr);

import React from "react";
function App1(){
    const str="guvi";
    const reversed=str.split("").reverse().join("");
    return(
        <div>
            <p>reverse:{reversed}</p>
        </div>
    );
}
export default App1;