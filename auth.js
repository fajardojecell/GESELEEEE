import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInAnonymously,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCCGLe7Feys124bv4o7YFmq39_zlA_LkHI",
  authDomain: "f--asessment-portal.firebaseapp.com",
  projectId: "f--asessment-portal",
  storageBucket: "f--asessment-portal.firebasestorage.app",
  messagingSenderId: "268329090779",
  appId: "1:268329090779:web:93373cfe2959b3bbeb16fe",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export function initAuthGate() {
  onAuthStateChanged(auth, (user) => {
    document.body.style.visibility = "visible";
    if (!user) {
      showLoginUI();
    } else {
      const savedName = sessionStorage.getItem("applicantName");
      if (!savedName) {
        showLoginUI();
      }
    }
  });
}

function showLoginUI() {
  document.body.innerHTML = `
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap');
 
      * { box-sizing: border-box; margin: 0; padding: 0; }
 
      body {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #011720;
        
      }
 
      .login-card {
        border: 1px solid #00c4ff91;
        border-radius: 24px;
        padding: 50px 56px;
        width: 100%;
        max-width: 460px;
        text-align: center;
        background: #0000001f;
        
      }
 
      .login-logo-wrap {
        margin-bottom: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
 
      .login-logo-wrap img {
        width: 180px;
        object-fit: contain;
      }
 
      .login-sub {
        color: #44D7E9;
        font-size: 0.7rem;
        text-transform: uppercase;
        margin-bottom: 40px;
      }
 
      
 
      .login-label {
        display: block;
        font-size: 0.90rem;
        color: #a8bdd4;
       
        margin-bottom: 10px;
        text-align: left;
       
      }
 
      .login-input {
        width: 100%;
        padding: 15px 18px;
        background: #3f404700;
        border: 1px solid #03d4f659;
        border-radius: 12px;
        color: #f8f8f8;
        font-family: 'Roboto', sans-serif;
        font-size: 1rem;
        margin-bottom: 20px;
        outline: none;
        transition: border-color 0.2s, box-shadow 0.2s;
      }
 
      .login-input:focus {
        border-color: #44D7E9;
        box-shadow: 0 0 0 3px rgba(68, 215, 233, 0.1);
      }
 
      .login-input::placeholder {
        color: #3a5060;
      }
 
      .login-btn {
        
        padding: 15px;
        background: linear-gradient(135deg, #07defff8, #07defff8);
        color: #0c0101fb;
        border: none;
        border-radius: 18px;
        font-size: 1rem;
        font-weight: 500;
        cursor: pointer;
        transition: opacity 0.2s, transform 0.1s;
        font-family: 'Roboto', sans-serif;
        
      }
 
      .login-btn:hover {
        opacity: 0.9;
        transform: translateY(-1px);
      }
 
      .login-btn:active {
        transform: translateY(0);
      }
 
      .login-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
 
      .login-err {
        color: #ef4444;
        font-size: 0.8rem;
        margin-bottom: 12px;
        display: none;
        text-align: left;
        background: rgba(239,68,68,0.08);
        border: 1px solid rgba(239,68,68,0.2);
        border-radius: 8px;
        padding: 8px 12px;
      }
 
      .login-note {
        color: #3a5060;
        font-size: 0.72rem;
        margin-top: 18px;
        line-height: 1.7;
      }
    </style>
 
    <div class="login-card">
      <div class="login-logo-wrap">
        <img src="Logo-Footer.png" alt="Upstaff"
          onerror="this.style.display='none';document.getElementById('logo-fallback').style.display='block'">
        <div id="logo-fallback" style="display:none;color:#44D7E9;font-family:'poppins',sans-serif;font-size:1rem;font-weight:500;letter-spacing:3px;">UPSTAFF</div>
      </div>
 
      <div class="login-sub">Assessment Portal</div>
      <div class="login-divider"></div>
 
      <label class="login-label">Full Name</label>
      <input
        id="auth-name"
        class="login-input"
        type="text"
        placeholder="e.g. Juan dela Cruz"
        autocomplete="name"
       onkeydown="if(event.key==='Enter') doStart()"
        oninput="
          const val = this.value.trim();
          const btn = document.getElementById('login-start-btn');
          if (val.length > 0) {
            btn.style.opacity = '1';
            btn.style.pointerEvents = 'auto';
          } else {
            btn.style.opacity = '0.3';
            btn.style.pointerEvents = 'none';
          }
        "
      />
 
      <div id="auth-err" class="login-err"></div>
 
      <button class="login-btn" id="login-start-btn" onclick="doStart()" style="opacity:0.3;pointer-events:none;transition:opacity 0.3s ease;">
        Login
      </button>
 
      
      </div>
    </div>
  `;

  setTimeout(() => {
    const input = document.getElementById("auth-name");
    if (input) input.focus();
  }, 100);

  window.doStart = async () => {
    const nameInput = document.getElementById("auth-name");
    const errEl = document.getElementById("auth-err");
    const btn = document.querySelector(".login-btn");
    const name = nameInput.value.trim();

    if (!name) {
      errEl.textContent = "Please enter your full name to continue.";
      errEl.style.display = "block";
      nameInput.focus();
      return;
    }

    if (name.length < 3) {
      errEl.textContent = "Please enter your complete full name.";
      errEl.style.display = "block";
      nameInput.focus();
      return;
    }

    errEl.style.display = "none";
    btn.textContent = "Loading...";
    btn.disabled = true;

    try {
      await signInAnonymously(auth);
      sessionStorage.setItem("applicantName", name);
      location.reload();
    } catch (e) {
      errEl.textContent = "Something went wrong. Please try again.";
      errEl.style.display = "block";
      btn.textContent = "Start Assessment →";
      btn.disabled = false;
      console.error(e);
    }
  };
}

export { auth };
