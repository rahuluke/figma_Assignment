import React, { useRef, useState } from "react";

const defaultImages = [
  "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=800&q=60&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&q=60&auto=format&fit=crop",
  "https://plus.unsplash.com/premium_photo-1761233776870-05c1623d780b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
];

const Widgets2 = () => {
  const [images, setImages] = useState(defaultImages);
  const [index, setIndex] = useState(0);
  const fileInputRef = useRef(null);

  // Add new image (to end)
  const handleAddClick = () => fileInputRef.current?.click();
  const addImageFromFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setImages((prev) => [...prev, e.target.result]);
    reader.readAsDataURL(file);
  };

  // Slide controls — move 1 image at a time
  const next = () => {
    if (index < images.length - 3) setIndex(index + 1);
  };
  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  // Flash effect for arrow buttons
  const handleFlash = (e) => {
    const flash = document.createElement("span");
    flash.style.position = "absolute";
    flash.style.top = 0;
    flash.style.left = 0;
    flash.style.width = "100%";
    flash.style.height = "100%";
    flash.style.background = "rgba(135,206,250,0.4)"; // matte sky-blue flash
    flash.style.borderRadius = "50%";
    flash.style.pointerEvents = "none";
    e.currentTarget.appendChild(flash);
    setTimeout(() => {
      flash.remove();
    }, 200);
  };

  return (
    <>
  <div className="relative w-full max-w-180 pt-3 mt-4 bg-[#353c44] text-white rounded-xl backdrop-blur-md shadow-xl/30 flex flex-col gap-6 overflow-hidden md:h-[360px]">
  
      <div className="absolute top-4 left-2 w-8 h-8 bg-gray-800/60 text-[#afb2b5] flex items-center justify-center border border-[#afb2b5] rounded-full text-lg font-bold cursor-pointer shadow-2xl">
        ?
      </div>


      <div className="flex items-center justify-between w-[98%]">
        <div className="bg-black text-white ml-13 px-12 py-4 rounded-3xl font-semibold text-xl">
          Gallery
        </div>

        <div className="flex items-center gap-3 mr-9">
          <button
            onClick={handleAddClick}
            className="bg-[#353c44] border border-white/30 px-4 shadow-xl/50 py-2 rounded-3xl text-md font-medium transition mr-6"
            style={{
              boxShadow: `
              0 -4px 8px rgba(135, 206, 250, 0.5),   /* top glow */
              0 4px 10px rgba(34, 34, 39)             /* bottom shadow */
              `
            }}
          >
            + ADD IMAGE
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => addImageFromFile(e.target.files?.[0])}
          />


          <button
            onClick={(e) => { prev(); handleFlash(e); }}
            disabled={index === 0}
            className={`w-12 h-12 flex items-center justify-center text-white text-3xl rounded-full transition-all duration-150 ${
              index === 0 ? "bg-black/20 cursor-not-allowed" : "bg-black/40 hover:bg-black/60"
            }`}
            style={{ position: "relative", overflow: "hidden" }}
          >
            ‹
          </button>
          <button
            onClick={(e) => { next(); handleFlash(e); }}
            disabled={index >= images.length - 3}
            className={`w-12 h-10 flex items-center justify-center text-white text-3xl rounded-full transition-all duration-150 ${
              index >= images.length - 3 ? "bg-black/20 cursor-not-allowed" : "bg-black/40 hover:bg-black/60"
            }`}
            style={{ position: "relative", overflow: "hidden" }}
          >
            ›
          </button>
        </div>
      </div>


      <div className="flex items-center justify-center">
          <div className="relative w-[80%] overflow-hidden py-4 md:py-6">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${index * (100 / 3)}%)`,
            }}
          >
            {images.map((img, idx) => (
              <div key={idx} className="w-1/3 flex-shrink-0 p-[10px]">
                <img
                  src={img}
                  alt={`gallery-${idx}`}
                  className="w-full h-48 md:h-48 object-cover rounded-3xl 
                             transition-transform duration-300 ease-out
                             hover:-translate-y-1 hover:scale-110 hover:rotate-[-5deg] hover:shadow-xl/30"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
         <div className="bg-[#3c3f44] inset-shadow-sm w-[80%] ml-[10%] h-1 mt-4"></div>
    </>
  );
};

export default Widgets2;
