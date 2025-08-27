import express from 'express';
import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
import cors from 'cors';

const app = express()

app.use(express.json())

const port = 8000

app.use(cors({
  origin: 'http://localhost:3000'
}));

mongoose.connect('mongodb://mongo:27017/tictactoe_db');

const Score = mongoose.model('Score', {
  id: String,
  player1: String,
  player2: String,
  wins: Number,
  looses: Number, 
  shortestWin: Number,
  shortestLoose: Number
});

app.get('/scores', async (req, res) => {
  const scores = await Score.find()
  res.send(scores);
})

app.post('/scores', async (req, res) => {
  const { winner, looser, turnWin } = req.body;

  if(!(winner || looser || turnWin)) {
    res.sendStatus(500);
    return;
  }
  const match = await Score.findOne({ $or: [{ player1: winner, player2: looser }, {player1: looser, player2: winner }] });

  if(!match) {
    const score = new Score({ id: uuidv4(), player1: winner, player2: looser, wins: 1, looses: 0, shortestWin: turnWin, shortestLoose: 9 });
    await score.save();
  } else {
    if(winner === match.player1) {
        await Score.updateOne({ _id: match._id }, { $inc: { wins: 1 }, $min: { shortestWin: turnWin }})
      } else {
        await Score.updateOne({ _id: match._id }, { $inc: { looses: 1 }, $min: { shortestLoose: turnWin }})
    }
  }
  res.sendStatus(200);
})

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})