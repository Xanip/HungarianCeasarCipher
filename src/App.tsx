import { useState, useMemo } from 'react';
import Scroll from './Scroll';
import CipherWheel from './CipherWheel';

const HUNGARIAN_ALPHABET = [
    "a", "á", "b", "c", "cs", "d", "dz", "dzs", "e", "é", 
    "f", "g", "gy", "h", "i", "í", "j", "k", "l", "ly", 
    "m", "n", "ny", "o", "ó", "ö", "ő", "p", "q", "r", 
    "s", "sz", "t", "ty", "u", "ú", "ü", "ű", "v", "w", 
    "x", "y", "z", "zs"
];

function hungarianCaesarCipher(text: string, shift: number, isDecoding: boolean = false): string {
    const alphabetLength = HUNGARIAN_ALPHABET.length;
    let actualShift = shift % alphabetLength;
    if (actualShift < 0) actualShift += alphabetLength;
    if (isDecoding) actualShift = (alphabetLength - actualShift) % alphabetLength;

    const tokenizerRegex = /dzs|cs|dz|gy|ly|ny|sz|ty|zs|[a-záéíóöőúüű]|[^a-záéíóöőúüű]+/gi;
    const tokens = text.match(tokenizerRegex);
    if (!tokens) return "";

    return tokens.map(token => {
        const lowerToken = token.toLowerCase();
        const index = HUNGARIAN_ALPHABET.indexOf(lowerToken);
        if (index === -1) return token;

        const newLetter = HUNGARIAN_ALPHABET[(index + actualShift) % alphabetLength];

        if (token === token.toUpperCase()) return newLetter.toUpperCase();
        if (token[0] === token[0].toUpperCase()) return newLetter.charAt(0).toUpperCase() + newLetter.slice(1);
        return newLetter;
    }).join('');
}

export default function App() {
    const [inputText, setInputText] = useState('');
    const [shiftAmount, setShiftAmount] = useState<number>(5);
    const [isDecoding, setIsDecoding] = useState(false);

    const outputText = useMemo(() => {
        return hungarianCaesarCipher(inputText, shiftAmount, isDecoding);
    }, [inputText, shiftAmount, isDecoding]);

    return (
        <div style={{
            minHeight: '100vh',
            width: '100vw',
            backgroundColor: '#1a110a',
            backgroundImage: 'radial-gradient(circle at 50% 50%, #2a1b10 0%, #0d0804 100%)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center', 
            padding: '20px',
            boxSizing: 'border-box',
            gap: '20px', 
            
            // THE FIX: Allow wrapping on smaller displays, prevent overflow
            flexWrap: 'wrap', 
            overflowX: 'hidden' 
        }}>
            
            {/* LEFT SIDE: The Parchment Handout */}
            <div style={{ flex: '1 1 500px', maxWidth: '700px', minWidth: '320px', display: 'flex', justifyContent: 'center' }}>
                <Scroll 
                    inputText={inputText}
                    setInputText={setInputText}
                    outputText={outputText}
                    isDecoding={isDecoding}
                    setIsDecoding={setIsDecoding}
                />
            </div>

            {/* RIGHT SIDE: The Mechanical Wheel */}
            <div style={{ 
                flex: '1 1 350px',
                maxWidth: '450px',
                minWidth: '300px',
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                gap: '15px',
                marginLeft: '0px', // Removed heavy negative margin so it doesn't force a blowout
                zIndex: 10 
            }}>
                <h2 style={{ color: '#e8c974', fontFamily: 'serif', margin: 0, textShadow: '2px 2px 4px rgba(0,0,0,0.8)', fontSize: '1.8rem', opacity: 0.9 }}>
                    Titkosító Kerék
                </h2>
                <CipherWheel shiftAmount={shiftAmount} onChange={setShiftAmount} />
            </div>

        </div>
    );
}