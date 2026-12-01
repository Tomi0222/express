var express = require('express');
var router = express.Router();



// 接続情報を設定
const { MongoClient } = require("mongodb");
const uri = "mongodb+srv://2401100028dk_db_user:kByJ2qWUy0YmJWTc@cluster0.7bwxmnk.mongodb.net/";
const client = new MongoClient(uri);

router.get('/', async (req, res) => {
// データベース、コレクションを指定
const database = client.db('notes');
const notes = database.collection('notes');

// idが１のドキュメントを取得
const query = { id: 1 };
const note = await notes.findOne(query);

res.json(note);
})

module.exports = router;