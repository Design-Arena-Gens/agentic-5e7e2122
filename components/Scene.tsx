"use client";

import { useEffect, useState } from "react";

const Scene = () => {
  const [playAnimation, setPlayAnimation] = useState(false);

  useEffect(() => {
    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduced) {
      const timeout = setTimeout(() => setPlayAnimation(true), 100);
      return () => clearTimeout(timeout);
    }

    return undefined;
  }, []);

  return (
    <section
      className={`scene ${playAnimation ? "scene--animate" : ""}`}
      aria-label="Young man enjoying a peaceful moment on a rooftop under a clear sky"
    >
      <div className="scene__sky">
        <div className="scene__sun" />
        <div className="scene__cloud scene__cloud--left" />
        <div className="scene__cloud scene__cloud--right" />
      </div>

      <div className="scene__horizon">
        <div className="scene__city" />
        <div className="scene__railing" />
      </div>

      <div className="scene__character">
        <div className="character__shadow" />
        <div className="character__body">
          <div className="character__head" />
          <div className="character__torso">
            <div className="character__shirt-fold character__shirt-fold--left" />
            <div className="character__shirt-fold character__shirt-fold--right" />
          </div>
          <div className="character__legs">
            <div className="character__leg character__leg--left" />
            <div className="character__leg character__leg--right" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Scene;
