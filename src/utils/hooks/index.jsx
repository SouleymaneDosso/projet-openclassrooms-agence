import { useState, useEffect, useContext } from 'react'
import {ThemeContext} from '../context'
 

export function useFetch(url) {

const [data, setData] = useState({})

const [isLoading, setLoading] = useState(true)
const [error , setError]= useState(null)
 

useEffect(() => {

if (!url) return

async function fetchData() {
setLoading(true)

try{

const response = await fetch(url)
if(!response.ok){
    throw new Error(`erreur http ${response.status}`);
    
}

const resultat = await response.json()

setData(resultat)
}

catch(err){
    setError(err.message)
    console.log(err)
}
finally{
    setLoading(false)
}
}
fetchData()

}, [url])

 

return { isLoading, data, error}

}

export function useTheme(){
    const {theme, toggleTheme} = useContext(ThemeContext)
    return {theme, toggleTheme}
}