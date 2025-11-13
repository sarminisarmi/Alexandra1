// components/Header.js
import { Search, Bell, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import apiClient from "../utils/apiClient"; 
const Header = ({ onLogout }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [userData, setUserData] = useState({
   
    avatarColor: "from-purple-500 to-pink-500"
  });
 
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await apiClient.get('/notifications'); // ✅ Correct endpoint
        // Dummy user data structure – adapt as needed
        setUserData({
         
        });
      } catch (error) {
        console.error("Error fetching user data:", error);
        setError("Failed to load user data");
      }
    };
    fetchUserData();
  }, []);

  

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim() !== "") {
        handleSearch();
      } else {
        setSearchResults([]);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get(`/search?query=${searchQuery}`);
      setSearchResults(response.data);
      setShowResults(true);
    } catch (error) {
      console.error("Search error:", error);
      setError("Search failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error("Logout API failed:", error);
    } finally {
      localStorage.removeItem('token');
      if (typeof onLogout === "function") {
        onLogout();
      }
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-md relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search Here"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value === "") setShowResults(false);
              }}
              onFocus={() => searchResults.length > 0 && setShowResults(true)}
              onBlur={() => setTimeout(() => setShowResults(false), 200)}
              className="w-full pl-10 pr-4 py-2 bg-slate-700 text-white rounded-full text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {isLoading && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
              </div>
            )}
          </div>

          {showResults && searchResults.length > 0 && (
            <div className="absolute z-10 mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 max-h-80 overflow-y-auto">
              {searchResults.map((result) => (
                <div
                  key={result.id}
                  className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0"
                  onClick={() => {
                    setSearchQuery("");
                    setShowResults(false);
                  }}
                >
                  <p className="font-medium text-gray-800">{result.title}</p>
                  <p className="text-sm text-gray-500">{result.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          {error && (
            <div className="text-red-500 text-sm">{error}</div>
          )}
         

          <div className="flex items-center gap-3">
            <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${userData.avatarColor} flex items-center justify-center`}>
              <span className="text-white text-sm font-medium">{userData.initials}</span>
            </div>
            <span className="text-sm font-medium text-gray-700">{userData.name}</span>
            <button
              onClick={handleLogout}
              className="ml-2 p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
