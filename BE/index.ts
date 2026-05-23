import express from "express";
import {tavily} from '@tavily/core'

const client = tavily({apiKey: process.env.TAVILY_API_KEY})
const app = express();

app.use(express.json())

app.post('/conversation', async (req, res) => {
    // get user data from query
    const query = req.body.query;
    // make sure user has access (token)

    // web search
    const webSearchResponse = await client.search(query, {
        searchDepth: "advanced"
    })
    
    const webSearchResult = webSearchResponse.results // give all sources
    // hit llm
    
    
    res.json({ result: webSearchResult })
});

app.listen(3000, () => {
    console.log('Listening on port 3000')
})