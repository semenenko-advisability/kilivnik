require('dotenv').config()
const conf = require('./config')

const fs = require('fs')
const pug = require('pug')
const express = require('express')
// const jsdom = require("jsdom")
const mailer = require('./nodemailer')
const bodyParser = require('body-parser')


const blogFile = fs.readFileSync('./data/blog/blog.json', 'utf8');
const newsFile = fs.readFileSync('./data/news/news.json', 'utf8');
const blogData = JSON.parse(blogFile).post.filter(obj => { return obj.isPublished === true });
const newsData = JSON.parse(newsFile);

const newsLimit = conf.newsLimit;

const app = express()

app.set('view engine', 'pug')
app.set('views', __dirname + '/layout/pages')
app.use(express.static(__dirname))

app.get('/', (req, res) => {
    let data = {blogData, newsData}
    res.render('index', { title: conf.siteTitle, blogData, newsData, conf })
})

app.get('/about', (req, res) => {
    res.render('about', { title: 'Обо мне', blogData, newsData, conf })
})

app.get('/blog', (req, res) => {
    res.render('blog', { title: 'Блог', blogData, newsData, conf })
})

// app.get('/news', (req, res) => {
//     res.render('news', req.body)
// })

app.get('/news', (req, res) => {
    res.render('news', { title: 'Новости', newsLimit, blogData, newsData, conf })
})

// app.get('/news/:id', (req, res) => {
//     let params = req.params
//     res.render('news-publication', { title: newsData.news[params.id - 1].title, params, newsData, conf})
// })

app.get('/news/:slug', (req, res) => {
    let post = newsData.news.find(x => x.slug == req.params.slug)
    // res.json({params: result})
    res.render('news-publication', { title: post.title, post, blogData, newsData, conf })
})

// app.get('/blog/:id', (req, res) => {
//     let params = req.params
//     res.render('blog-publication', { title: blogData.post[params.id - 1].title, params, blogData, conf })
// })

app.get('/blog/:slug', (req, res) => {
    let post = blogData.find(x => x.slug == req.params.slug)
    let referrer = req.headers.referer
    res.render('blog-publication', { title: post.title, post, blogData, newsData, referrer, conf })
})

// Редирект для постов
// app.use("/blog/:id",function (req, res) {
//     let params = req.params
//     requestedPost = blogData.post[params.id-1];
//     if (requestedPost.url && requestedPost.token) {
//         redirectUrl = requestedPost.url + "?erid=" + requestedPost.token;
//         res.redirect( redirectUrl )
//     } else {
//         res.render('blog-publication', { params, blogData })
//     }
// });

app.get('/news/page/:id', (req, res) => {
    let params = req.params
    res.render('news-pagination', { title: 'Новости', params, newsLimit, blogData, newsData, conf })
})

// Обработка ошибок на сайте
app.use(function(err, req, res, next) {
    if (err) {
        console.log('Ошибка. Запрошена несуществующая страница:', req.protocol + '://' + req.get('host') + req.originalUrl);
        res.redirect('/');
        // console.log(err.stack)
    }
});

app.use(function(req, res, next) {
    res.status(404).redirect('/');
    // console.log('Страница не найдена:', req.protocol + '://' + req.get('host') + req.originalUrl);
});

const PORT = process.env.PORT || 3018
// let user = undefined
const site = conf.siteName

app.use(bodyParser.urlencoded({ extended: false }))
app.post('/about', (req,res) => {
    if(!req.body.name || !req.body.email || !req.body.message) return res.sendStatus(400)   
    // console.log(req.body) 
    const mail = {        
        to: conf.adminEmail,
        subject: `Сообщение с формы обратной связи ${site}`,
        text: `Здравствуйте! Пользователь заполнил форму обратной связи на сайте ${site}
        
        Имя: ${req.body.name}
        Почта: ${req.body.email}

        Сообщение: 
        ${req.body.message}`
    }
    mailer(mail) 
    // user = req.body 
    res.redirect('/about')
})

// app.get('/mailer', (req, res) => { 
//     if(typeof user !== 'object') return res.redirect('/about')  
//     res.send(`Регистрация прошла успешно! Данные учетной записи отправлены на email: ${user.email}`) 
//     user = undefined  
// })

app.listen(PORT, () => {
    console.log(`Server started: http://localhost:${PORT}`)
})


// let pugCode = 'p Мой абзац';

// let compileFunc = pug.compileFile('layout.pug');

// for (let i = 0; i < 3; i++) {

//     let data = {
//         // pContent: 'Helloooo',
//         // sum(a, b) {
//             //     return a+b;
//             // }
//             // obj: {b: 'hehe'}
//             i: i
//         };
//         // let html = pug.renderFile('layout.pug', data);
//         let html = compileFunc(data);
//         console.log(html);
//     }

// let html = pug.renderFile('layout.pug');
// fs.writeFileSync('index.html', pug.renderFile('layout/pages/layout.pug', { basedir: 'layout' }));т

// fs.writeFileSync('index.html', pug.renderFile('layout/pages/index.pug', { title: 'ИП Лагутенкова' }));
// fs.writeFileSync('about.html', pug.renderFile('layout/pages/about.pug', { title: 'Обо мне' }));
// fs.writeFileSync('blog.html', pug.renderFile('layout/pages/blog.pug', { title: 'Блог' }));
// fs.writeFileSync('news.html', pug.renderFile('layout/pages/news.pug', { title: 'Новости' }));
// fs.writeFileSync('blog-publication.html', pug.renderFile('layout/pages/blog-publication.pug', { title: 'Обзор сайта АКЦ' }));
// fs.writeFileSync('news-publication.html', pug.renderFile('layout/pages/news-publication.pug', { title: '47% бетторов ставят на победу «Сочи» над «Пари НН» в РПЛ' }));

// fs.writeFileSync('index.html', pug.renderFile('layout/pages/index.pug'));
// fs.writeFileSync('about.html', pug.renderFile('layout/pages/about.pug'));