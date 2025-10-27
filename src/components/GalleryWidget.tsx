import { useState, useRef, useEffect } from 'react';
import { HelpCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const defaultImages = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=400&h=400&fit=crop',
];

export default function GalleryWidget() {
  const [images, setImages] = useState<string[]>(defaultImages);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleAddImage = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages([...images, reader.result as string]);
      };
      reader.readAsDataURL(file);
    }
    // Reset input value to allow adding the same file again
    event.target.value = '';
  };

  const handleScroll = (direction: 'left' | 'right') => {
    if (direction === 'left' && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else if (direction === 'right' && currentIndex < images.length - 3) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      const scrollAmount = currentIndex * (containerRef.current.offsetWidth / 3 + 16); // width + gap
      containerRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
    }
  }, [currentIndex]);

  return (
    <div className="relative bg-[#363C43] rounded-[18.89px] p-[25px] shadow-[8px_8px_24px_0px_rgba(0,0,0,0.4)]">
      {/* Help Icon */}
      <button type="button" title="Help" className="absolute top-[17px] left-[20px] w-[24px] h-[24px] flex items-center justify-center rounded-full bg-[#171717] text-[#4A4E54] hover:text-gray-400 transition-colors shadow-[4px_4px_8px_rgba(0,0,0,0.4)]">
        <HelpCircle size={16} strokeWidth={2.5} />
      </button>

      {/* Header */}
      <div className="flex items-center justify-between mb-[35px]">
        <h2 className="text-white text-[30px] font-medium ml-[35px]  px-10 py-10">Gallery</h2>
        
        <div className="flex items-center gap-[24px]">
          <button
            type="button"
            onClick={handleAddImage}
            className="px-[24px] py-[13px] bg-[#FFFFFF08] hover:bg-[#FFFFFF12] text-white text-[12px] font-extrabold rounded-[104px] transition-all duration-300 shadow-[0px_4px_10px_2px_rgba(0,0,0,0.25),inset_0px_3.26px_3.26px_0px_rgba(255,255,255,0.15)]"
          >
            + ADD IMAGE
          </button>

          <div className="flex gap-[12px]">
            <button
              type="button"
              title="Scroll left"
              onClick={() => handleScroll('left')}
              className="w-[45px] h-[45px] flex items-center justify-center bg-gradient-to-b from-[#303439] to-[#161718] hover:from-[#353a3f] hover:to-[#1a1b1e] rounded-full transition-all duration-300 shadow-[4px_5px_30px_5px_rgba(0,0,0,0.5),inset_0px_3.26px_3.26px_0px_rgba(255,255,255,0.15)]"
            >
              <ChevronLeft size={18} className="text-[#6F787C]" />
            </button>
            <button
              type="button"
              title="Scroll right"
              onClick={() => handleScroll('right')}
              className="w-[45px] h-[45px] flex items-center justify-center bg-gradient-to-b from-[#303439] to-[#161718] hover:from-[#353a3f] hover:to-[#1a1b1e] rounded-full transition-all duration-300 shadow-[4px_5px_30px_5px_rgba(0,0,0,0.5),inset_0px_3.26px_3.26px_0px_rgba(255,255,255,0.15)]"
            >
              <ChevronRight size={18} className="text-[#6F787C]" />
            </button>
          </div>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Add image file"
      />

      <div
        ref={containerRef}
        className="bg-[#363C43] flex gap-[20px] overflow-x-hidden p-[20px] -my-[20px]"
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[190px] h-[190px] rounded-[24px] overflow-hidden group cursor-pointer transition-all duration-300 ease-out hover:scale-110 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
          >
            <img
              src={image}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-out"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
