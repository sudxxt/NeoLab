const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

//  0740G0 AB0B8G5A:8E D09;>2 87 ?0?:8 client
app.use('/client', express.static(path.join(__dirname, '../client')));

// ;02=0O AB@0=8F0
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/index.html'));
});

// 1@01>B:0 2A5E >AB0;L=KE <0@H@CB>2
app.get('*', (req, res) => {
    const filePath = path.join(__dirname, '../client', req.path);
    res.sendFile(filePath, (err) => {
        if (err) {
            res.status(404).send('!B@0=8F0 =5 =0945=0');
        }
    });
});

app.listen(PORT, () => {
    console.log(`\n=€ !5@25@ 70?CI5=!`);
    console.log(`=Í B:@>9B5 2 1@0C75@5: http://localhost:${PORT}`);
    console.log(`\n=¡ ;O >AB0=>2:8 =06<8B5 Ctrl+C\n`);
});
