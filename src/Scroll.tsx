import React from 'react';
import scrollBg from './assets/psd_old_paper_scroll_ancient_papyrus_isolated_on_background.png';

interface ScrollProps {
    inputText: string;
    setInputText: (text: string) => void;
    outputText: string;
    isDecoding: boolean;
    setIsDecoding: (decoding: boolean) => void;
}

const inkStyle: React.CSSProperties = {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#2b1a0b',
    fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, serif",
    fontSize: '1.3rem', 
    width: '100%',
    padding: '5px',
    outline: 'none',
    resize: 'none',
    overflowY: 'auto'
};

// --- CUSTOM MEDIEVAL SCROLLBAR STYLES ---
const scrollbarStyles = `
    textarea::-webkit-scrollbar {
        width: 8px; /* Slimmer profile */
    }
    textarea::-webkit-scrollbar-track {
        background: rgba(40, 25, 15, 0.15); /* Recessed dark trench */
        border-radius: 4px;
    }
    textarea::-webkit-scrollbar-thumb {
        background: #6d4c41; /* Weathered wood/brass tone */
        border-radius: 4px;
        border: 1px solid #3e2723;
    }
    textarea::-webkit-scrollbar-thumb:hover {
        background: #5d4037;
    }
`;

export default function Scroll({ inputText, setInputText, outputText, isDecoding, setIsDecoding }: ScrollProps) {
    return (
        <div style={{
            backgroundImage: `url(${scrollBg})`, 
            backgroundSize: '100% 100%', 
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            position: 'relative', 
            width: '100%',
            maxWidth: '750px', 
            minWidth: '600px', 
            aspectRatio: '3 / 4', 
            filter: 'drop-shadow(15px 25px 20px rgba(0,0,0,0.7))'
        }}>
            
            {/* Injecting the custom scrollbar CSS rule into the component */}
            <style>{scrollbarStyles}</style>

            <div style={{
                position: 'absolute',
                top: '20%',    
                left: '16%',   
                right: '16%',  
                bottom: '12%', 
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
            }}>
                
                {/* IMMERSIVE WOODEN LEVER TOGGLE */}
                <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    gap: '20px'
                }}>
                    
                    <span style={{ 
                        fontFamily: "'Georgia', serif", 
                        color: !isDecoding ? '#7b1113' : '#4a2e15', 
                        fontWeight: !isDecoding ? 'bold' : 'normal',
                        fontSize: '1.2rem',
                        transition: 'all 0.3s'
                    }}>
                        Titkosítás (Encode)
                    </span>

                    <div 
                        onClick={() => setIsDecoding(!isDecoding)}
                        style={{
                            width: '80px', height: '28px',
                            backgroundColor: '#14100b',
                            backgroundImage: 'radial-gradient(circle at 50% 50%, #241d15 0%, #0d0a07 100%)',
                            borderRadius: '4px',
                            position: 'relative',
                            cursor: 'pointer',
                            boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.9), 0 1px 1px rgba(255,255,255,0.1)',
                            border: '2px solid #2c241b'
                        }}
                    >
                        <div style={{
                            width: '32px', height: '34px',
                            backgroundColor: isDecoding ? '#3e2723' : '#5d4037',
                            backgroundImage: 'linear-gradient(to bottom, #6d4c41 0%, #3e2723 100%)',
                            borderRadius: '3px',
                            position: 'absolute',
                            top: '-5px',
                            left: isDecoding ? '44px' : '4px', 
                            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.2)',
                            border: '1px solid #1a0f08',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <div style={{
                                width: '4px', height: '16px',
                                backgroundColor: '#1a0f08',
                                borderRadius: '2px',
                                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)'
                            }} />
                        </div>
                    </div>

                    <span style={{ 
                        fontFamily: "'Georgia', serif", 
                        color: isDecoding ? '#4a2e15' : 'rgba(74, 46, 21, 0.6)', 
                        fontWeight: isDecoding ? 'bold' : 'normal',
                        fontSize: '1.2rem',
                        transition: 'all 0.3s'
                    }}>
                        Visszafejtés (Decode)
                    </span>
                </div>

                {/* Input Area */}
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <label style={{ fontFamily: "Georgia, serif", color: '#4a2e15', fontSize: '1.4rem', fontStyle: 'italic', marginBottom: '8px' }}>
                        Üzenet (Message)
                    </label>
                    <textarea 
                        style={{...inkStyle, flex: 1}} 
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Írd ide a szöveget..."
                    />
                </div>

                {/* Output Area */}
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <label style={{ fontFamily: "Georgia, serif", color: '#4a2e15', fontSize: '1.4rem', fontStyle: 'italic', marginBottom: '8px' }}>
                        Eredmény (Result)
                    </label>
                    <textarea 
                        style={{ ...inkStyle, flex: 1, backgroundColor: 'rgba(60, 40, 20, 0.03)' }} 
                        value={outputText}
                        readOnly
                    />
                </div>

            </div>
        </div>
    );
}