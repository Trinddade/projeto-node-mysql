const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'loja'
});

connection.connect((err) => {
    if (err) return;

    const nomeNovo = 'Teclado Gamer';
    const valorNovo = 150.00;

    if (valorNovo < 0) {
        connection.end();
        return;
    }

    const sqlInsert = "INSERT INTO produtos (nome, valor) VALUES (?, ?)";
    connection.query(sqlInsert, [nomeNovo, valorNovo], (err, result) => {
        if (err) throw err;
        const idInserido = result.insertId;

        const sqlUpdate = "UPDATE produtos SET valor = ? WHERE id = ?";
        const precoAtualizado = 135.50;

        connection.query(sqlUpdate, [precoAtualizado, idInserido], (err) => {
            if (err) throw err;

            connection.query('SELECT * FROM produtos', (err, results) => {
                if (err) throw err;
                console.log(results);
                connection.end();
            });
        });
    });
});