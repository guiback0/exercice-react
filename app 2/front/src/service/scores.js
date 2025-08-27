import axios from 'axios';

const apiUrl = 'http://localhost'
const apiPort = 8000

export const getScores = async () => {
    const scores = await axios.get(`${apiUrl}:${apiPort}/scores`)
    return scores?.data
}

export const postScore = async (winner, looser, turnWin) => {
    await axios.post(`${apiUrl}:${apiPort}/scores`, { winner, looser, turnWin })
}