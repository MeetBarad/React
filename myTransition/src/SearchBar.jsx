import { useState,useTransition } from "react";
function SearchBar()
{
    const [text,setText]=useState('');
    const [results,setResult]=useState('');
    const [isPending,startTranstion]=useTransition();

    const handleChange=(e)=>
    {
        setText(e.target.value);
        startTranstion(()=>
        {
            setResult(e.target.value);
        });
    };
    return(
        <div>
            <input value={text} onChange={handleChange}/>
            {isPending?(<p>Loading...</p>):(<p>Search Result For: {results}</p>)}

        </div>
    )
}
export default SearchBar;