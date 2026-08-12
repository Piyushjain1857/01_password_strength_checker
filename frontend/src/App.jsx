import { useState } from 'react';
import { Shield, Lock, Briefcase, User, Eye, EyeOff, ShieldCheck, Info } from 'lucide-react';
import './index.css';

function App() {
  const [appName, setAppName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [strengthText, setStrengthText] = useState('--');
  const [strengthColor, setStrengthColor] = useState('#1e2532');
  const [score, setScore] = useState(0);

  const checkStrength = async () => {
    if (!password) return;

    try {
      const res = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, app_name: appName, username }),
      });
      const data = await res.json();
      
      let color = '#ef4444'; // Red
      let strengthLabel = 'Weak';
      
      if (data.score >= 4) {
        color = '#10b981'; // Green
        strengthLabel = 'Strong';
      } else if (data.score >= 3) {
        color = '#f59e0b'; // Yellow
        strengthLabel = 'Moderate';
      } else if (data.score >= 2) {
        color = '#f59e0b'; // Yellow
        strengthLabel = 'Fair';
      }
      
      setScore(data.score);
      setStrengthText(strengthLabel.toUpperCase());
      setStrengthColor(color);
    } catch (err) {
      console.error(err);
    }
  };

  const bars = [1, 2, 3, 4].map((i) => {
    let backgroundColor = '#1e2532';
    let barsToFill = 1;
    if (score >= 4) barsToFill = 4;
    else if (score >= 3) barsToFill = 3;
    else if (score >= 2) barsToFill = 2;
    
    if (i <= barsToFill && score > 0) {
      backgroundColor = strengthColor;
    }
    
    return (
      <div 
        key={i} 
        className="bar" 
        style={{ background: backgroundColor }} 
      />
    );
  });

  return (
    <div className="app-container">
      <div className="header">
        <div className="logo-container">
          <div className="logo-shield" style={{ position: 'relative', display: 'inline-flex', justifyContent: 'center', alignItems: 'center' }}>
             <Shield className="logo-icon" size={64} style={{ color: '#06b6d4' }} />
             <Lock style={{ position: 'absolute', color: '#fff' }} size={24} />
          </div>
        </div>
        <h1>Pass<span>Guard</span></h1>
        <p>Password Strength Checker</p>
        <div className="header-divider"></div>
      </div>

      <div className="input-section">
        <div className="input-row row-1">
          <div className="icon-box">
            <Briefcase />
          </div>
          <div className="input-col">
            <div className="label-wrap">
              <Briefcase />
              <label>Application Name</label>
            </div>
            <div className="input-wrapper">
              <input 
                type="text" 
                value={appName} 
                onChange={(e) => setAppName(e.target.value)} 
                placeholder="Enter application name" 
              />
              <Briefcase className="input-icon-right" />
            </div>
          </div>
        </div>

        <div className="input-row row-2">
          <div className="icon-box">
            <User />
          </div>
          <div className="input-col">
            <div className="label-wrap">
              <User />
              <label>Username</label>
            </div>
            <div className="input-wrapper">
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                placeholder="Enter your username" 
              />
              <User className="input-icon-right" />
            </div>
          </div>
        </div>

        <div className="input-row row-3">
          <div className="icon-box">
            <Lock />
          </div>
          <div className="input-col">
            <div className="label-wrap">
              <Lock />
              <label>Password</label>
            </div>
            <div className="input-wrapper">
              <input 
                type={showPassword ? 'text' : 'password'} 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Enter your password" 
              />
              {showPassword ? (
                 <EyeOff 
                   className="input-icon-right" 
                   id="toggle-password" 
                   onClick={() => setShowPassword(false)}
                   style={{ cursor: 'pointer', color: '#fff' }}
                 />
              ) : (
                 <Eye 
                   className="input-icon-right" 
                   id="toggle-password" 
                   onClick={() => setShowPassword(true)}
                   style={{ cursor: 'pointer' }}
                 />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="strength-section">
        <div className="strength-header">
          <span>Password Strength</span>
          <span id="strength-text" style={{ color: score > 0 ? strengthColor : 'inherit' }}>
            {score > 0 ? strengthText : '--'}
          </span>
        </div>
        <div className="bars">
          {bars}
        </div>
      </div>

      <button onClick={checkStrength} className="btn-check">
        <ShieldCheck /> Check Strength
      </button>

      <div className="info-box">
        <Info />
        <p>Use a mix of uppercase, lowercase, numbers and special characters for a strong and secure password.</p>
      </div>
    </div>
  );
}

export default App;
