import AboutMeWidget from "./components/AboutMeWidget";
import GalleryWidget from "./components/GalleryWidget";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-8">
      <div className="w-[70%] max-w-6xl max-h-[90vh] overflow-y-auto">
        <div className="flex flex-col gap-8">
          <AboutMeWidget />

          <div className="relative h-[4px] w-full">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#282828] to-transparent rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>
          </div>

          <GalleryWidget />

          <div className="relative h-[4px] w-full">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#282828] to-transparent rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
