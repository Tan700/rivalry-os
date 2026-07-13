import Navbar from "./Navbar";

function Applayout({children}){
    return(
        <>
            <Navbar/>
            <main>
                {children}
            </main>
        </>
    )
}

export default Applayout;