import express from 'express';

const app = express();


const db = {
  users: [
    { id: "1", name: "Alice", role: "admin" },
    { id: "2", name: "Bob", role: "user" }
  ],
  logs: []
};

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  db.logs.push({ path: req.path, time: timestamp });
  console.log(`[LOG]: ${req.method} ${req.path}`);
  //missing next
  next()
});

app.use(express.json());

const fetchUserFromDb = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = db.users.find(u => u.id === id);
      resolve(user);
    }, 500);
  });
};

const checkAdmin = (req, res, next) => {
  if (req.headers['x-role'] !== 'admin') {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
};


app.get('/', (req, res) => {
  res.send("Debugging Arena Active.");
});

app.get('/user/admin/dashboard', checkAdmin, (req, res) => {
  res.json({ secretData: "This is top secret admin info." });
});

app.post('/user/create', (req, res) => {
  const { name, role } = req.body;

  if (!name || !role) {
    return res.status(400).json({ error: "Name and role are required" });
  }

  const newId = String(db.users.length + 1);
  const newUser = { id: newId, name, role };
  db.users.push(newUser);

  res.status(201).json(newUser);
});

app.get('/user/:id', async (req, res) => {
  const userId = req.params.id;
  
  //missing async await because fetchUserFromDb returning a promise
  const user = await fetchUserFromDb(userId); 

  if (!user) {
    //missing return 
    return res.status(404).json({ error: "User not found" });
  }
  
    res.json({ status: "success", data: user });
});

app.listen(3000, () => {
  console.log("Buggy server running on port 3000");
});
