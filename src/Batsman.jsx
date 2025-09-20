import { useState } from "react"

export default function Batsman() {

    const [runs, setRuns] = useState(0)

    // Koyta six marlam eita dekahr jonno --> 
    const [sixes, setSixes] = useState(0);

    const handleSingle = () =>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns)
    }
    
    const handleFour = () =>{
        const updatedRuns = runs + 4;
        setRuns(updatedRuns)
    }

    const handleSix = () =>{
        const updatedRuns = runs + 6;
        setRuns(updatedRuns)

        const updateSixes = sixes + 1;
        setSixes(updateSixes)
    }
    
    return (
        <div>
            <h3>Player: Bangla Batsman </h3>
            <p><small>Six: {sixes}</small></p>

            {/* score 50 er beshi hoile ei massege dekhabe */}
            {
                runs > 50 && <p>Congratulation..!, Your Score Is: 50</p>
            }

            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}
