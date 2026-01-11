require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');
const admin = require('firebase-admin');
const express = require('express');
const cors = require('cors');
const path = require('path');
const serviceAccount = require('./firebase-config.json');

// Initialize Firebase
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

// Bot Initialization
const bot = new Telegraf(process.env.BOT_TOKEN);

// Express logic for Mini App API
const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Bot Logic
bot.start(async (ctx) => {
  const userId = ctx.from.id.toString();
  const userRef = db.collection('USERS').doc(userId);
  try {
    const doc = await userRef.get();
    if (doc.exists && doc.data().phone) {
      return ctx.reply(`Welcome back! Open the shop to start browsing.`, Markup.keyboard([
        [Markup.button.webApp('Open Shop', process.env.MINI_APP_URL)]
      ]).resize());
    }
  } catch (e) {
    console.error('Firebase error:', e);
  }

  return ctx.reply('Welcome to the Barber Shop! Please share your phone number to register.', Markup.keyboard([
    [Markup.button.contactRequest('📱 Share Phone Number')]
  ]).oneTime().resize());
});

bot.on('contact', async (ctx) => {
  const contact = ctx.message.contact;
  const userId = ctx.from.id.toString();

  try {
    await db.collection('USERS').doc(userId).set({
      id: userId,
      first_name: ctx.from.first_name,
      last_name: ctx.from.last_name || '',
      username: ctx.from.username || '',
      phone: contact.phone_number,
      registeredAt: admin.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    return ctx.reply('Registration successful! You can now open the shop.', Markup.keyboard([
      [Markup.button.webApp('Open Shop', process.env.MINI_APP_URL)]
    ]).resize());
  } catch (e) {
    console.error('Firebase save error:', e);
    return ctx.reply('Sorry, there was an error saving your info.');
  }
});

// API Routes for Mini App
app.get('/api/products', async (req, res) => {
  try {
    const snapshot = await db.collection('PRODUCTS').get();
    const products = [];
    snapshot.forEach(doc => {
      products.push({ id: doc.id, ...doc.data() });
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = req.body;
    const docRef = await db.collection('PRODUCTS').add({
      ...product,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    res.json({ id: docRef.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start Bot and Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

console.log('Launching bot...');
bot.launch()
  .then(() => console.log('✅ Bot launched and polling!'))
  .catch(err => {
    console.error('❌ Bot launch error:', err.message);
    if (err.message.includes('401')) {
      console.error('Hint: Unauthorized. check your BOT_TOKEN.');
    }
  });

// Fallback for any other request, send back the React app
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
