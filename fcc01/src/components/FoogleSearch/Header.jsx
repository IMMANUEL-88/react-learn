const Header = () => {
  return (
    <div className="flex justify-between bg-orange-200 px-8 py-4">
      <div className="flex items-center text-orange-600 space-x-8 font-semibold">
        <div>About</div>
        <div>Store</div>
      </div>
      <div className="flex items-center space-x-4 text-orange-600 font-semibold">
        <div>Preferences</div>
        <div><i className="fa-solid fa-user text-3xl"></i></div>
      </div>
    </div>
  );
};

export default Header;
