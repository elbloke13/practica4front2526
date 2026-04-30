'use client';

import { usePathname } from "next/navigation";
import Cabecera from "./Cabecera";

const Layout = ({children}: {children: React.ReactNode}) => {

    const pahtname = usePathname();

    return(
        <>
        {pahtname !== "/login" && <Cabecera/>}
        {children}
        
        </>
    );
}


export default Layout;