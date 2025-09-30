import React, { useState } from "react";

const IMAGE_URLS = [
  "https://t3.ftcdn.net/jpg/02/36/99/22/360_F_236992283_sNOxCVQeFLd5pdqaKGh8DRGMZy7P4XKm.jpg",
  "https://img.freepik.com/free-photo/portrait-beautiful-purebred-pussycat-with-shorthair-orange-collar-neck-sitting-floor-reacting-camera-flash-scared-looking-light-indoor_8353-12551.jpg?semt=ais_hybrid&w=740&q=80",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg",
  "https://i.guim.co.uk/img/media/327aa3f0c3b8e40ab03b4ae80319064e401c6fbc/377_133_3542_2834/master/3542.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=34d32522f47e4a67286f9894fc81c863",
  "https://t4.ftcdn.net/jpg/02/66/72/41/360_F_266724172_Iy8gdKgMa7XmrhYYxLCxyhx6J7070Pr8.jpg",
];

const Carousel = () => {
  const [imgNo, setImgNo] = useState(0);
  return (
    <div className="flex h-screen flex-col justify-center items-center">
      <div className="text-orange-400 text-3xl text-center">
        Cat {imgNo + 1}
      </div>
      <div className="flex items-center">
        <button
          onClick={() => {
            imgNo > 0 && setImgNo(imgNo - 1);
          }}
          className="bg-orange-400 rounded-full w-12 h-12"
        >
          <i className="fa-solid fa-chevron-left text-xl"></i>
        </button>
        <img
          src={IMAGE_URLS[imgNo]}
          alt="Cute Dog"
          className="w-[300px] h-[400px] object-cover rounded-lg m-4"
        />
        <button
          onClick={() => {
            imgNo < IMAGE_URLS.length - 1 && setImgNo(imgNo + 1);
          }}
          className="bg-orange-400 rounded-full w-12 h-12"
        >
          <i className="fa-solid fa-chevron-right text-xl"></i>
        </button>
      </div>
    </div>
  );
};

export default Carousel;
