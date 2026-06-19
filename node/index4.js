import express from 'express';

const app = express();
app.use(express.json());

let users = [
  { id: 1, name: "Charlie", balance: "100", active: true },
  { id: 2, name: "Daisy", balance: "250", active: true }
];


app.get('/deposit/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  //user.balance return string so change it to number
  const updatedBalance = Number(user.balance) + 50;

  res.json({ name: user.name, newBalance: updatedBalance });
});

// const databaseRecords = users; 
let databaseRecords = users;

app.delete('/users/purge', (req, res) => {
  //reassignment to const variable
  databaseRecords = []; 
  
  res.json({ message: "All users purged!", count: databaseRecords.length });
});


const saveTagToDb = (tag) => {
  return new Promise(resolve => setTimeout(() => resolve(`PROCESSED_${tag}`), 100));
};

app.post('/tags/process', async (req, res) => {
  const { tags } = req.body; 
  const processedTags = [];

  if (!Array.isArray(tags)) {
    return res.status(400).json({ error: "Tags must be an array" });
  }

  //forEach does not wait for async/await
//   tags.forEach(async (tag) => {
//     const saved = await saveTagToDb(tag);
//     processedTags.push(saved);
//   });

    for(let i = 0; i < tags.length; i++){
        const saved = await saveTagToDb(tags[i]);
        processedTags.push(saved); 
    }

  res.json({ message: "Processing complete!", data: processedTags });
});

app.listen(3000, () => console.log("Medium arena running on port 3000"));