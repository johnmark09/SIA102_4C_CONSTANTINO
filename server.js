const express = require('express');
const app = express();
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send(`
    <!DOCTYPE html>
        <html lang="en">
        <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=\, initial-scale=1.0">
        <title>Document</title>
        <style>
            * {
                margin: 0;
                padding: 0
            }

            body {
                background-color: rgba(255, 255, 255, 0.925);
                height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
            }

            .container {
                background-color: rgb(114, 125, 189);
                text-align: center;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: column;
                width: auto;
                height: auto;
                padding: 60px 40px; 
                border-radius: 20px;
            }

            .header {
                color: red;
                font-weight: 400;
                margin-bottom: 10px;
                font-size: 2rem;
            }

            p {
                color: black;
                font-size: 1.5rem;
            }
        </style>
        
    </head>
    <body>
        <div class="container">
            <h1 class="header">Server Under Maintenance</h1>
            <p>We are currently performing schedule maintenance. Please <br>clock later. Thank you for your patience.</p>
        </div>

    </body>
    </html>
        `
        
        
        
    )

});

app.listen(PORT, () => {
    console.log('Server is running on http://localhost:${PORT}');

});

 