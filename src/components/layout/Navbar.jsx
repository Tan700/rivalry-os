import {Bell,User} from "lucide-react";

function Navbar(){
    return(
        <nav className="flex items-center justify-between px-8 h-16 bg-gray-900 text-white border-b border-zinc-800">
            <div className="font-bold text-3xl italic tracking-wide ">
                <h1>RivalryOS</h1>
            </div>
            <div className="flex items-center gap-6">
                <button className="text-sm hover:text-blue-400 transition-colors">Dashboard</button>
                <button className="text-sm hover:text-blue-400 transition-colors">Leagues</button>
                <button className="text-sm hover:text-blue-400 transition-colors">Arena</button>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-72">
                    <input type="text" placeholder="Search teams, matches..." className="w-full rounded-md bg-gray-700 px-5 h-10 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
                <button className="px-3 py-1 rounded-full bg-red-600 text-xs font-semibold uppercase m-5  hover:bg-red-700 text-red-200">Live</button>
                <button className="w-9 h-9 rounded-full border border-gray-600 hover:border-blue-400 transition-colors flex items-center justify-center"><Bell size={16}/></button>
                <button className="w-10 h-10 rounded-full border-2 border-blue-500 hover:border-blue-400 transition-colors flex items-center justify-center"><User size={18}/></button>
            </div>
        </nav>
    )
}

export default Navbar;