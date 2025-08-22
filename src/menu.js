import React from "react";
import { Link,NavLink } from "react-router-dom";

const Menu=()=>{
    return(
        <>
            {/* <Link to='/About'>About</Link><br></br> */}
            <Link to='/Contact'>Contact</Link><br></br><br></br>

            {/* <NavLink to='/about' activeClassName='active_class'>about</NavLink> */}

            <NavLink to='/About' className={({isActive})=>(isActive ? 'active_class':'inactive_class')} >about</NavLink>

            
        </>
    )
}
export default Menu;