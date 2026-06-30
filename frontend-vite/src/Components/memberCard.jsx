// MemberCard.jsx
import React, { useRef } from 'react';

const MemberCard = ({
  children,
  className = "",
  width = "w-96",
  height = "h-96"
}) => {
  const cardRef = useRef(null);
  const glossRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const gloss = glossRef.current;
    if (!card || !gloss) return;

    const pointerX = e.clientX;
    const pointerY = e.clientY;
    const cardRect = card.getBoundingClientRect();
    const halfWidth = cardRect.width / 2;
    const halfHeight = cardRect.height / 2;
    const cardCenterX = cardRect.left + halfWidth;
    const cardCenterY = cardRect.top + halfHeight;
    const deltaX = pointerX - cardCenterX;
    const deltaY = pointerY - cardCenterY;
    const distanceToCenter = Math.hypot(deltaX, deltaY);
    const maxDistance = Math.max(halfWidth, halfHeight);
    const degree = (distanceToCenter * 10) / maxDistance;
    const rx = deltaY / halfHeight;
    const ry = deltaX / halfWidth;

    card.style.transform = `perspective(400px) rotate3d(${-rx}, ${ry}, 0, ${degree}deg)`;
    gloss.style.transform = `translate(${-ry * 100}%, ${-rx * 100}%) scale(2.4)`;
    gloss.style.opacity = (distanceToCenter * 0.6) / maxDistance;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const gloss = glossRef.current;
    if (!card || !gloss) return;

    card.style.transform = null;
    gloss.style.opacity = 0;
  };

  return (
    <div className="flex justify-center items-center">
      <div
        ref={cardRef}
        className={` bg-white/20 backdrop-blur-sm border border-white/30  rounded-2xl cursor-pointer transition-all duration-200 ease-in-out relative overflow-hidden shadow-2xl ${className}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={glossRef}
          className="opacity-0 w-full h-full absolute left-0 top-0 rounded-full transition-opacity duration-200 ease-out pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0) 100%)"
          }}
        />
        {children}
      </div>
    </div>
  );
};

export default MemberCard;
