export const theme = {
  colors: {
   
    electricBlue: '#3A86FF',      
    neonPurple: '#8338EC',        
    futurePink: '#FF006E',        
    mintGreen: '#80ED99',         
    graphiteGray: '#1A1A1A',     
    iceWhite: '#F7F7F7',          
    white: '#FFFFFF',
    black: '#000000',
    error: '#FF006E',             
  },
  gradients: {
    primary: 'linear-gradient(135deg, #3A86FF 0%, #8338EC 100%)',
    secondary: 'linear-gradient(135deg, #8338EC 0%, #FF006E 100%)',
    neon: 'linear-gradient(135deg, #3A86FF 0%, #8338EC 50%, #FF006E 100%)',
  },
  shadows: {
    neon: '0 0 20px rgba(58, 134, 255, 0.3)',
    neonPurple: '0 0 20px rgba(131, 56, 236, 0.3)',
    neonPink: '0 0 20px rgba(255, 0, 110, 0.3)',
    card: '0 4px 12px rgba(0, 0, 0, 0.15)',
  },
};

export type Theme = typeof theme;

