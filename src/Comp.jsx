import React, {useEffect} from 'react';

function Comp() {
    const [count, setCount] = React.useState(0);
    const [color, setColor] = React.useState("green");


    useEffect(() =>{
        document.title = `Count: ${count} ${color}`;
    },[count, color]);
    function handleCountChange() {
        setCount((prevCount) => prevCount + 1);
    }
    function handleCountChangeSub(){
        setCount((prevCount) => prevCount - 1);
    }
    function handleColorChange(){
        setColor(prevColor => prevColor === "green" ? "red" : "green");
    }
    return (
        <div>
           <p style={{color:color}}>   count: {count}      </p>
            <button onClick={handleCountChange}>add</button>
            <button onClick={handleCountChangeSub}>Sub</button><br/>
            <button onClick={handleColorChange}>Change Color</button>
        </div>
    );
}

export default Comp;