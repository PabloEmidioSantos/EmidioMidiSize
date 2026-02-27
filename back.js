//BACK-AND TA RODANDO NÃO MEXE
    ///Variaveis
        const bodyParser = require('body-parser');
        const express = require('express');
        const app = express();
        const { engine } = require('express-handlebars');
        const path = require('path');

//Config    
    //Template Engine
        app.engine('handlebars', engine({
          defaultLayout: 'main'
        }));
        app.set('view engine', 'handlebars');

//Body-parser
                app.use(bodyParser.urlencoded({extended: false}))
                app.use(bodyParser.json())

//Rotas
                        app.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, 'public', 'index.html'));
        });
    


app.listen(7777, () =>{
  console.log('Deu bom!')
})
