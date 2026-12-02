"use client";

import { useEffect, useState } from "react";

export function AnimatedHero() {
  const [role, setRole] = useState("Freelancer");

  useEffect(() => {
    const animateRole = () => {
      setRole("Web Designer");
      const freelancerTimer = window.setTimeout(() => setRole("Freelancer"), 1500);
      const developerTimer = window.setTimeout(() => setRole("Web Developer"), 2500);
      return [freelancerTimer, developerTimer];
    };

    let timers = animateRole();
    const interval = window.setInterval(() => {
      timers.forEach(window.clearTimeout);
      timers = animateRole();
    }, 4000);

    return () => {
      window.clearInterval(interval);
      timers.forEach(window.clearTimeout);
    };
  }, []);

  return (
    <header>
      <div className="container">
        <div className="text-over">
          <p className="s1">Hello!</p>
          <p>I&apos;m Jerry Nawerth</p>
          <p id="textAnimate" className="s2 text-animate">
            {role}
          </p>
        </div>
      </div>
    </header>
  );
}
