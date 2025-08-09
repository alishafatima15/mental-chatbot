const fetch = require('node-fetch');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send({ error: 'Only POST allowed' });
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: 'Message required' });

  const HF_KEY = process.env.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;
  if (!HF_KEY) return res.status(500).json({ error: 'HUGGINGFACE_API_KEY not set in environment' });

  try {
    const resp = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${HF_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs: message })
    });
    const data = await resp.json();

    // Many HF models return an object or array; try to extract generated_text or string
    let reply = null;
    if (Array.isArray(data) && data[0] && data[0].generated_text) reply = data[0].generated_text;
    else if (typeof data === 'object' && data.generated_text) reply = data.generated_text;
    else if (typeof data === 'string') reply = data;
    else if (Array.isArray(data) && data[0] && data[0].id) {
      // some inference endpoints return an id; make a second call to /generated-text endpoint (not always available)
      reply = "Thanks — thinking... please try again in a moment.";
    } else {
      reply = "I'm sorry, I couldn't generate a response right now.";
    }

    return res.status(200).json({ reply });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error', details: err.message });
  }
};
