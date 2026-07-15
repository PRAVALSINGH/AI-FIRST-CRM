const Navbar = () => {

    return (

        <nav className="bg-white border-b px-8 py-4 flex justify-between items-center">

            <div>
                <h1 className="text-xl font-bold text-gray-800">
                    AI-First CRM
                </h1>

                <p className="text-sm text-gray-500">
                    HCP Interaction Management
                </p>
            </div>


            <div className="flex items-center gap-3">

                <div className="text-right">

                    <p className="font-medium">
                        Field Representative
                    </p>

                    <p className="text-sm text-gray-500">
                        Life Science Division
                    </p>

                </div>


                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">

                    FR

                </div>


            </div>


        </nav>

    )

}


export default Navbar;