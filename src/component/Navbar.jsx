const Navbar = () => {
  return (
    <div className="realtive">
        <nav className="bg-blue-300 text-white px-6 py-4 shadow-md fixed top-0 right-0 left-0">
      <div className="max-w-7xl mx-auto flex justify-between items-center ">
        <h1 className="text-3xl font-bold">
          Product Dashboard
        </h1>

        <span className="text-lg">
          Product Management
        </span>
      </div>
    </nav>
    </div>
    
  );
};

export default Navbar;