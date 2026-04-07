import Link from "next/link";


const NavBar = () => {


    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
                <div className="flex-shrink-0">
                    <a className="text-2xl mx-10 ont-bold text-gray-800" href="#">Blog Page</a>
                </div>
                <div className="flex-1 flex items-center justify-between">
                    <ul className="flex space-x-6">
                        <li>
                            <Link href="/">
                                <span className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer">Home</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="/quotes">
                                <span className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer">Quotes</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="/profile">
                                <span className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer">Profile</span>
                            </Link>
                        </li>
                    </ul>
                    <form className="flex ml-6" role="search">
                        <input className="form-input px-3 py-1 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="search" placeholder="Search" aria-label="Search" />
                        <button className="px-4 py-1 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 transition-colors" type="submit">Search</button>
                    </form>
                </div>
            </div>
        </nav>
    )
}

export default NavBar
