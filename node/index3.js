import express from 'express';
const app = express();
app.use(express.json());

const db = {
  users: [
    { id: 1, name: "Alice", active: true },
    { id: 2, name: "Bob", active: false }
  ]
};

const baseMultiplier = 1.5;


app.get('/status/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  
  const user = db.users.find(u => u.id === userId);
  
  const score = 100; 
  if (user) {
    //cant access score in TDZ so move it to line 20 from 28
    const userScore = user.active ? score * baseMultiplier : 0; 
    res.json({ name: user.name, score: userScore });
  } else {
    res.status(404).json({ error: "User not found" });
  }
  //   const score = 100; 

});


app.get('/serials', (req, res) => {
  const reports = [];

  //var is function scope so we got key-002 for both users here i change var with let
  for (let i = 0; i < db.users.length; i++) {
    reports.push({
      user: db.users[i].name,
      generateKey: function() {
        return `KEY-00${i}`;
      }
    });
  }

  const output = reports.map(r => ({
    user: r.user,
    serial: r.generateKey()
  }));

  res.json(output);
});


const transactionManager = {
  logs: [],
  saveLog(msg) {
    this.logs.push({ time: Date.now(), msg });
  },
  processPayment(amount) {
    this.saveLog(`Payment processed: $${amount}`);
    return true;
  }
};

app.post('/pay', (req, res) => {
  const { amount } = req.body;

  const executor = transactionManager.processPayment; 

  //here the value of this become undefined so it dont point to object anymore 
//   const success = executor(amount);

  //i explicitly set the value of this to object
  const success = executor.call(transactionManager,amount); 
  
  res.json({ success, totalLogs: transactionManager.logs.length });
});

// let sharedContextId; 

app.get('/profile/:id', (req, res) => {
  let sharedContextId = req.params.id; 

  setTimeout(() => {
    const profile = db.users.find(u => u.id === parseInt(sharedContextId));
    
    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }
    
    res.json({ requestedId: sharedContextId, data: profile });
  }, 100); 
});


app.listen(3000, () => console.log("Mechanics arena running on port 3000"));
