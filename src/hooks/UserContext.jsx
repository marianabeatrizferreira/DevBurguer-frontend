 import { createContext, useContext, useState, useEffect } from "react";

 const UserContext = createContext({});

 export const UseProvider = ({children}) => {
    const [userInfo, setUserInfo] = useState({ id: 1, name: 'Rodolfo'});
   

    const putUserData = (userInfo) => {
        setUserInfo(userInfo)

        localStorage.setItem('devburguer:userData', JSON.stringify(userInfo))
    }

    const logout = () => {
        setUserInfo({})
        localStorage.removeItem('devburguer:userData')
    }

    useEffect(() => {

        const userInfoLocalStorage =  localStorage.getItem('devburguer:userData')

        if(userInfoLocalStorage){
            setUserInfo(JSON.parse(userInfoLocalStorage))
        }

    }, [])

    return (
        <UserContext.Provider value={{ userInfo, putUserData, logout  }}>
            {children}
        </UserContext.Provider>
    )
 }

export const useUser = () => {
    const context = useContext(UserContext);

    if(!context){
        throw new Error('useUser mustbe a valid context')
    }

    return context;
 }