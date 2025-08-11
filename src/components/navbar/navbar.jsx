import './navbar.css';
export const Navbar = ({ title, links })=>{

    return(
        <nav className='navbar'>
            <div className='navbar-brand'>{title}</div>
            <ul className='navbar-links'>
                {links.map((link, index)=>(
                    <li key={index}>
                        <a href={link.href}></a> </li>
                    ))}
            </ul>
        </nav>
    )
}