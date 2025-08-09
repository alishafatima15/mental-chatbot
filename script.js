// Frontend: posts to /api/chat which is a serverless function (Vercel)
// No API key in frontend — key stays in Vercel environment variables.
const chat = document.getElementById('chat');
const input = document.getElementById('input');
const form = document.getElementById('form');
const sendBtn = document.getElementById('send');

function addMessage(text, who){
  const el = document.createElement('div');
  el.className = 'message ' + (who==='bot' ? 'bot' : 'user');
  el.innerHTML = text;
  const ts = document.createElement('div');
  ts.className = 'timestamp';
  ts.textContent = new Date().toLocaleTimeString();
  el.appendChild(ts);
  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
}

function setTyping(on){
  if(on){
    const t = document.createElement('div');
    t.className = 'message bot typing';
    t.id = 'typingIndicator';
    t.innerHTML = 'Dr. MindCare is typing...';
    chat.appendChild(t);
    chat.scrollTop = chat.scrollHeight;
  } else {
    const t = document.getElementById('typingIndicator');
    if(t) t.remove();
  }
}

async function sendMessage(){
  const text = input.value.trim();
  if(!text) return;
  addMessage(text, 'user');
  input.value = '';
  setTyping(true);
  try{
    const res = await fetch('/api/chat', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ message: text })
    });
    const data = await res.json();
    setTyping(false);
    if(data && data.reply) addMessage(data.reply, 'bot');
    else addMessage("I'm here — could you tell me more?", 'bot');
  }catch(err){
    setTyping(false);
    addMessage("Sorry — I couldn't reach the AI. Try again later.", 'bot');
    console.error(err);
  }
}

form.addEventListener('submit', (e)=>{ e.preventDefault(); sendMessage(); });
input.addEventListener('keydown', (e)=>{ if(e.key==='Enter') sendMessage(); });

// starter message
addMessage("Hello — I'm Dr. MindCare, your compassionate AI psychiatrist. How can I support you today?", 'bot');
