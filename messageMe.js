



const cfg = {
    TOKEN: process.env.TOKEN,
    URL: process.env.URL,
    BASE_URL: process.env.BASE_URL,
    CHATID: process.env.CHATID
};




const messageMe = async (req, res) => {
    try {
        console.log("Received request body:", req.body);
        let { message } = req.body;
        // Process the message here

        message = JSON.stringify(message);

        const response = await fetch(`${cfg.BASE_URL}/bot${cfg.TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: cfg.CHATID,
                text: message
                // parse_mode: 'HTML'
            })
        });

        await response.json();




        console.log("Message received!");
        res.send("Message received!");
    } catch (error) {
        console.error("Error processing message:", error.message);
        res.status(500).send("Error processing message");
    }
};

export default messageMe;