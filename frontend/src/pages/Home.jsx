import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '60px', gap: '60px', flexWrap: 'wrap', animation: 'popIn 0.5s both' }}>
      
      <div className="hero-content" style={{ flex: '1', minWidth: '350px' }}>
        <div style={{ display: 'inline-block', background: 'var(--accent-yellow)', border: '3px solid black', padding: '8px 16px', borderRadius: '20px', fontWeight: 900, fontSize: '1.1rem', boxShadow: '4px 4px 0px black', marginBottom: '30px', transform: 'rotate(-2deg)' }}>
          ✨ VERSION 2.0 LIVE
        </div>
        <h1 style={{ fontSize: 'clamp(4rem, 8vw, 6.5rem)', fontWeight: 900, textTransform: 'uppercase', lineHeight: '0.9', margin: '0 0 30px', WebkitTextStroke: '3px black', color: 'white', textShadow: '9px 9px 0px black', letterSpacing: '-2px' }}>
          Squad<br/><span style={{ color: 'var(--accent-green)'}}>Goals.</span>
        </h1>
        <p style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '50px', color: '#111', textShadow: '1px 1px 0px rgba(255,255,255,0.5)', maxWidth: '500px', lineHeight: '1.4' }}>
          Build, manage, and scale your team operations with the most hardcore frontend dashboard ever designed.
        </p>
        
        <div className="hero-actions" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <Link to="/members" className="btn-home" style={{ background: 'var(--accent-pink)', fontSize: '1.3rem', padding: '20px 40px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            VIEW SQUAD
            <span style={{ fontSize: '1.5rem' }}>👀</span>
          </Link>
          <Link to="/add" className="btn-home" style={{ background: 'var(--card-bg)', fontSize: '1.3rem', padding: '20px 40px' }}>
            ADD MEMBER
          </Link>
        </div>
      </div>
      
      <div className="hero-graphic" style={{ flex: '1', minWidth: '350px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
        
        {/* Floating Brutalist Shapes */}
        <div style={{ position: 'absolute', bottom: '-30px', right: '10px', background: 'var(--accent-pink)', width: '100px', height: '100px', borderRadius: '20px', border: '4px solid black', boxShadow: '8px 8px 0px black', zIndex: '0', transform: 'rotate(15deg)' }}></div>
        
        <div style={{ position: 'absolute', top: '20px', right: '60px', background: 'var(--text-main)', width: '30px', height: '30px', borderRadius: '50%', border: '4px solid black', zIndex: '5', boxShadow: '4px 4px 0px white' }}></div>
        
        <div style={{ width: '380px', height: '450px', background: 'var(--accent-blue)', border: '5px solid black', borderRadius: '24px', boxShadow: '18px 18px 0px black', position: 'relative', transform: 'rotate(3deg)', zIndex: '2', display: 'flex', flexDirection: 'column' }}>
            
            <div style={{ position: 'absolute', top: '-25px', left: '-25px', background: 'var(--accent-yellow)', width: '80px', height: '80px', borderRadius: '50%', border: '4px solid black', boxShadow: '6px 6px 0px black', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', transform: 'rotate(-15deg)' }}>
              ⚡
            </div>

            {/* Inner Dashboard Mock */}
            <div style={{ borderBottom: '5px solid black', padding: '15px 20px', display: 'flex', gap: '10px', background: 'white', borderTopLeftRadius: '19px', borderTopRightRadius: '19px' }}>
                <div style={{ width: '15px', height: '15px', borderRadius: '50%', background: '#ff7675', border: '2px solid black' }}></div>
                <div style={{ width: '15px', height: '15px', borderRadius: '50%', background: 'var(--accent-yellow)', border: '2px solid black' }}></div>
                <div style={{ width: '15px', height: '15px', borderRadius: '50%', background: 'var(--accent-green)', border: '2px solid black' }}></div>
            </div>

            <div style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px', flex: '1', background: 'var(--accent-blue)', borderBottomLeftRadius: '19px', borderBottomRightRadius: '19px' }}>
               <div style={{ width: '100%', height: '140px', background: 'white', border: '4px solid black', borderRadius: '16px', boxShadow: '6px 6px 0px black', overflow: 'hidden', display: 'flex' }}>
                   <div style={{ width: '40%', height: '100%', background: 'var(--card-bg)', borderRight: '4px solid black' }}></div>
                   <div style={{ width: '60%', height: '100%', background: 'var(--accent-pink)', display: 'flex', flexDirection: 'column', padding: '15px', gap: '10px' }}>
                       <div style={{ width: '80%', height: '15px', background: 'var(--text-main)', borderRadius: '10px' }}></div>
                       <div style={{ width: '50%', height: '10px', background: '#fff', borderRadius: '10px', border: '2px solid black' }}></div>
                   </div>
               </div>
               
               <div style={{ width: '85%', height: '50px', background: 'var(--accent-green)', border: '4px solid black', borderRadius: '12px', boxShadow: '6px 6px 0px black', display: 'flex', alignItems: 'center', padding: '0 15px' }}>
                  <div style={{ width: '40%', height: '12px', background: 'var(--text-main)', borderRadius: '10px' }}></div>
               </div>
               <div style={{ width: '95%', height: '50px', background: 'var(--card-bg)', border: '4px solid black', borderRadius: '12px', boxShadow: '6px 6px 0px black', display: 'flex', alignItems: 'center', padding: '0 15px' }}>
                   <div style={{ width: '60%', height: '12px', background: 'var(--text-main)', borderRadius: '10px' }}></div>
               </div>
            </div>

        </div>
      </div>

    </div>
  );
}

export default Home;
