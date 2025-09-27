import React, {useEffect} from 'react';

function Comp2() {
    const [width, setWidth] = React.useState(window.innerWidth);
    const [height, setHeight] = React.useState(window.innerHeight);

    useEffect(()=>{
        window.addEventListener('resize',handleResize);

        return () => {
            window.removeEventListener('resize',handleResize);
        }

    },[]);
    useEffect(()=>{
        document.title = `Width: ${width} X Hieght: ${height}`;
    },[width, height]);
    function handleResize() {
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }

    return (
        <div>
            <p>Window width: {width}px</p>
            <p>Height: {height}px</p>
        </div>
    );
}

export default Comp2;