import React, { useState, useRef } from 'react';

const HUNGARIAN_ALPHABET = [
    "a", "á", "b", "c", "cs", "d", "dz", "dzs", "e", "é", 
    "f", "g", "gy", "h", "i", "í", "j", "k", "l", "ly", 
    "m", "n", "ny", "o", "ó", "ö", "ő", "p", "q", "r", 
    "s", "sz", "t", "ty", "u", "ú", "ü", "ű", "v", "w", 
    "x", "y", "z", "zs"
];

const ALPHABET_LENGTH = HUNGARIAN_ALPHABET.length;
const DEG_PER_LETTER = 360 / ALPHABET_LENGTH;

interface CipherWheelProps {
    shiftAmount: number;
    onChange: (shift: number) => void;
}

export default function CipherWheel({ shiftAmount, onChange }: CipherWheelProps) {
    const wheelRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState(shiftAmount * DEG_PER_LETTER);
    const [isDragging, setIsDragging] = useState(false);
    const dragData = useRef({ startAngle: 0, initialRotation: 0 });


    const getMouseAngle = (clientX: number, clientY: number) => {
        if (!wheelRef.current) return 0;
        const rect = wheelRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        return Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
    };

    const handlePointerDown = (e: React.PointerEvent) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return; 
        const angle = getMouseAngle(e.clientX, e.clientY);
        dragData.current = { startAngle: angle, initialRotation: rotation };
        setIsDragging(true);
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent) => {
        if (!isDragging) return;
        const currentAngle = getMouseAngle(e.clientX, e.clientY);
        let angleDiff = currentAngle - dragData.current.startAngle;
        if (angleDiff > 180) angleDiff -= 360;
        if (angleDiff < -180) angleDiff += 360;
        setRotation(dragData.current.initialRotation + angleDiff);
    };

    const handlePointerUp = (e: React.PointerEvent) => {
        if (!isDragging) return;
        setIsDragging(false);
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);

        const snappedRotation = Math.round(rotation / DEG_PER_LETTER) * DEG_PER_LETTER;
        setRotation(snappedRotation);

        let newShift = Math.round(snappedRotation / DEG_PER_LETTER) % ALPHABET_LENGTH;
        if (newShift < 0) newShift += ALPHABET_LENGTH;
        
        onChange(newShift);
    };

    const renderLetters = (radius: number, isInner: boolean) => (
        HUNGARIAN_ALPHABET.map((letter, index) => {
            const angle = index * DEG_PER_LETTER;
            const letterText = letter.toUpperCase();
            
            let horizontalScale = 'scaleX(1)';
            if (letterText.length === 3) horizontalScale = 'scaleX(0.55)';
            else if (letterText.length === 2) horizontalScale = 'scaleX(0.75)';

            return (
                <div 
                    key={`letter-${letter}`}
                    style={{
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px)`,
                        transformOrigin: 'center center',
                        width: '24px', 
                        display: 'flex',
                        justifyContent: 'center',
                        userSelect: 'none'
                    }}
                >
                    <span style={{
                        fontWeight: 'bold',
                        fontSize: isInner ? '15px' : '18px',
                        // Burnt/Carved wood color
                        color: '#1a0d05', 
                        // Creates the engraved illusion: a dark letter with a slight light edge below it
                        textShadow: '0px 1px 1px rgba(255, 255, 255, 0.15)',
                        fontFamily: "'Arial Narrow', 'Helvetica Condensed', sans-serif",
                        display: 'inline-block',
                        transform: horizontalScale,
                        letterSpacing: letterText.length > 1 ? '-0.5px' : '0px'
                    }}>
                        {letterText}
                    </span>
                </div>
            );
        })
    );

    const renderSpokes = (radius: number, color: string) => (
        Array.from({ length: ALPHABET_LENGTH }).map((_, index) => {
            const angle = (index * DEG_PER_LETTER) + (DEG_PER_LETTER / 2);
            return (
                <div 
                    key={`spoke-${index}`}
                    style={{
                        position: 'absolute',
                        top: '50%', left: '50%',
                        width: '1px',
                        height: `${radius}px`,
                        backgroundColor: color,
                        transformOrigin: 'top center',
                        transform: `translate(-50%, 0) rotate(${angle}deg)`
                    }}
                />
            );
        })
    );

    // Using a reliable seamless wood texture from transparenttextures.com
    const woodTexture = 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")';

    return (
        <div style={{ position: 'relative', width: '500px', height: '500px' }}> 
            
            {/* Outer Static Wooden Wheel */}
            <div style={{
                position: 'absolute', inset: 0,
                borderRadius: '50%',
                backgroundColor: '#4e342e', // Rich dark brown wood base
                backgroundImage: woodTexture,
                border: '10px solid #271c19', // Very dark outer wooden rim
                boxShadow: '0 15px 35px rgba(0,0,0,0.8), inset 0 0 30px rgba(0,0,0,0.6)'
            }}>
                {/* Deep carved grooves for the spokes */}
                {renderSpokes(240, 'rgba(26, 13, 5, 0.6)')}
                {renderLetters(215, false)}
            </div>

            {/* Inner Draggable Wooden Wheel */}
            <div 
                ref={wheelRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{
                    position: 'absolute',
                    top: '60px', left: '60px', right: '60px', bottom: '60px',
                    borderRadius: '50%',
                    backgroundColor: '#6d4c41', // Slightly lighter wood so it stands out from the outer ring
                    backgroundImage: woodTexture,
                    border: '4px solid #3e2723', // Dark divider ring
                    cursor: isDragging ? 'grabbing' : 'grab',
                    transform: `rotate(${rotation}deg)`,
                    transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    touchAction: 'none',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.9), inset 0 0 20px rgba(0,0,0,0.4)'
                }}
            >
                {renderSpokes(185, 'rgba(26, 13, 5, 0.5)')}
                {renderLetters(155, true)}
                
                {/* Center Pivot Point (Dark Forged Iron Nail) */}
                <div style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '36px', height: '36px',
                    borderRadius: '50%',
                    backgroundColor: '#2c2c2c',
                    backgroundImage: 'radial-gradient(circle at 30% 30%, #555 0%, #111 100%)',
                    border: '2px solid #111',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.9)'
                }} />
            </div>

            {/* Selection Arrow (Forged Iron Pointer) */}
            <div style={{
                position: 'absolute', top: '-20px', left: '50%',
                transform: 'translateX(-50%)',
                width: 0, height: 0,
                borderLeft: '18px solid transparent',
                borderRight: '18px solid transparent',
                borderTop: '26px solid #2c2c2c',
                zIndex: 10,
                filter: 'drop-shadow(0px 6px 4px rgba(0,0,0,0.9))'
            }} />
            {/* Overlay a small dark triangle on the arrow to give it the iron gradient look */}
            <div style={{
                position: 'absolute', top: '-20px', left: '50%',
                transform: 'translateX(-50%)',
                width: 0, height: 0,
                borderLeft: '16px solid transparent',
                borderRight: '16px solid transparent',
                borderTop: '24px solid #1a1a1a',
                zIndex: 11,
            }} />
        </div>
    );
}