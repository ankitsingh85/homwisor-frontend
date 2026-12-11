import { useEffect, useRef, useState } from "react";

import s1 from "../images/s1.webp";
import s2 from "../images/s2.webp";
import s3 from "../images/s3.webp";
import BannerLink from "./BannerLink";

export default function PremiumAutoSlider({ banners = [], loading = false }) {

  const fallbackSlides = [
    {
      image: s1,
    },
    {
      image: s2,
    },
    {
      image: s3,
    },
  ];

  const slides = banners.length ? banners : loading ? [] : fallbackSlides;

  const [active, setActive] = useState(0);

  // download only the visible slide and the next one
  const seen = useRef(new Set());
  if (slides.length) {
    seen.current.add(active % slides.length);
    seen.current.add((active + 1) % slides.length);
  }
  // Phones: 2:1 mobile images (Admin → Banners → Image slider → Mobile image) once EVERY
  // slide has one; until then the strip stays hidden on phones (too thin). CSS in imageFrames.css.
  const mobileBanners = banners.length > 0 && banners.every((b) => b.mobileImage);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className={`hw-image-slider${mobileBanners ? " hw-slider-m-banner" : ""}`}>

      <div className="hw-image-slider-track">

        {!slides.length && <div className="hw-img-loading" aria-hidden="true" />}

        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hw-image-slide ${
              index === active ? "is-active" : ""
            }`}
          >
            <BannerLink link={slide.link} label={slide.title} className="hw-image-slide-link">
              {seen.current.has(index) && (
                <picture>
                  {mobileBanners && <source media="(max-width: 768px)" srcSet={slide.mobileImage} />}
                  <img
                    src={slide.image}
                    alt={slide.title || "Property Banner"}
                  />
                </picture>
              )}
            </BannerLink>
          </div>
        ))}

      </div>

      {/* phones: slide dots (mobile banner mode only — CSS shows them under 769px) */}
      {mobileBanners && slides.length > 1 && (
        <div className="hw-m-dots">
          {slides.map((_, i) => <button key={i} type="button" className={i === active ? "on" : ""} onClick={() => setActive(i)} aria-label={`Slide ${i + 1}`} />)}
        </div>
      )}

      <style>{`

        .hw-image-slider {
          width: 100%;
          max-width: 850px;
          height: 160px;
          margin: 0 auto;
          padding: 0;
          margin-top:120px;
          position: relative;
          overflow: hidden;
          background: #fff;
          border-radius:10px;
        }

        .hw-image-slider-track {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .hw-image-slide {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;

          opacity: 0;
          visibility: hidden;

          transform: scale(1.02);

          transition:
            opacity 0.8s ease,
            transform 5s ease,
            visibility 0.8s ease;
        }

        .hw-image-slide.is-active {
          opacity: 1;
          visibility: visible;
          transform: scale(1);
        }

        .hw-image-slide-link {
          display: block;
          width: 100%;
          height: 100%;
          cursor: pointer;
        }

        .hw-image-slide img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        @media (max-width: 1000px) {
          .hw-image-slider {
            max-width: 94%;
            height: 170px;
          }
        }

        @media (max-width: 768px) {
          .hw-image-slider {
            width: 100%;
            max-width: 100%;
            height: 150px;
            display:none;
          }

          .hw-image-slider-track,
          .hw-image-slide,
          .hw-image-slide img {
            height: 150px;
          }
        }

        @media (max-width: 480px) {
          .hw-image-slider {
            height: 125px;
            display:none;
          }

          .hw-image-slider-track,
          .hw-image-slide,
          .hw-image-slide img {
            height: 125px;
          }
        }

      `}</style>

    </section>
  );
}