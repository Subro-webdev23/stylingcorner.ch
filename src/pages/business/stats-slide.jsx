import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { getTKey } from "utils/language";



export default function StatsSlider() {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const sliderRef = useRef(null);
  const { i18n, t } = useTranslation()
  const tKey = getTKey('business.provenResults')

  const stats = [
    {
      id: 1,
      percentage: "26%",
      title: t(tKey('sliders.slider1.title')),
      description:
        t(tKey('sliders.slider1.description')),
    },
    {
      id: 2,
      percentage: "89%",
      title: t(tKey('sliders.slider2.title')),
      description:
        t(tKey('sliders.slider2.description')),
    },
    {
      id: 3,
      percentage: "20%",
      title: t(tKey('sliders.slider3.title')),
      description:
        t(tKey('sliders.slider3.description')),
    },
    {
      id: 4,
      percentage: "290%",
      title: t(tKey('sliders.slider4.title')),
      description:
        t(tKey('sliders.slider4.description')),
    },
  ];

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <div className="w-full bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold font-sans text-black mb-4"
            dangerouslySetInnerHTML={{
              __html: `${t(tKey('hero.headline'))}`
            }}
          >

          </h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            {t(tKey('hero.subheadline'))}
          </p>
        </div>

        {/* Stats Slider */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing pb-4"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {stats.map((stat) => (
            <div
              key={stat.id}
              className=" w-80 min-w-[380px] bg-purple-100 rounded-2xl p-8 select-none transform transition-transform duration-300 ease-in-out hover:ring-purple-700 hover:ring mt-2 mx-2"
            >
              <div className="mb-4">
                <h2 className="text-5xl font-bold text-black mb-2">
                  {stat.percentage}
                </h2>
                <h3 className="text-xl font-semibold text-black leading-tight">
                  {stat.title}
                </h3>
              </div>
              <p className="text-gray-700 text-base leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
