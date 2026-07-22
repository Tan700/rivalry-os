function Navbar(){
    return(
        <nav className="flex items-center justify-between px-8 h-16 bg-gray-900 text-white border-b border-zinc-800">
            <div className="font-bold text-xl tracking-wide">
                <h1>RivalryOS</h1>
            </div>
            <div className="flex-1 max-w-md">
                <input type="text" placeholder="Search teams, matches..." className="w-full rounded-md bg-gray-700 px-5 h-10 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            </div>
            <div className="flex items-center gap-5">
                <button className="text-sm text-red-400 hover:text-red-500 transition-colors">Live</button>
                <button className="text-sm hover:text-blue-400 transition-colors">Notification</button>
                <button className="text-sm hover:text-blue-400 transition-colors">Profile</button>
            </div>
        </nav>
    )
}

export default Navbar;