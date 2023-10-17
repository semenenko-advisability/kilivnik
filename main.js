const fs = require('fs')
const pug = require('pug')
const express = require('express')
// const jsdom = require("jsdom")
const mailer = require('./nodemailer')
const bodyParser = require('body-parser')


const blogFile = fs.readFileSync('./data/blog/blog.json', 'utf8');
const newsFile = fs.readFileSync('./data/news/news.json', 'utf8');
const blogData = JSON.parse(blogFile);
const newsData = JSON.parse(newsFile);

const newsLimit = 9

// https://stackoverflow.com/questions/960156/regex-in-javascript-to-remove-links

// function getCurrentDate() {
//     const today = new Date()
//     const yyyy = today.getFullYear()
//     let mm = today.getMonth() + 1; // Months start at 0!
//     let dd = today.getDate();

//     if (dd < 10) dd = '0' + dd;
//     if (mm < 10) mm = '0' + mm;

//     const formattedToday = yyyy + '-' + mm + '-' + dd;
//     return formattedToday
// }
// let currentDate = getCurrentDate()

// let request = require("request")

// // console.log(currentDate)

// let links = [
//     // { url: baseUrl + "https://russian.rt.com/listing/tag.sportsmen/prepare/all-new/15/1"},
// 	// { key: 'data__mainpage', url: "https://idownloads.ru/"},
// 	// { key: 'data__mirror', url: "https://idownloads.ru/leon-zerkalo/" },
// 	// { key: 'data__mobile', url: "https://idownloads.ru/leon-mobile/" },
// 	// { key: 'data__bonus', url: "https://idownloads.ru/bonus-leon/" },
// 	// { key: 'data__reviews', url: "https://idownloads.ru/leon-otzyvy/" }
// ]
// const baseUrl = "https://russian.rt.com"
// request("https://russian.rt.com/listing/tag.sportsmen/prepare/all-new/15/1", function (error, response, body) {

//     if (!error) {

//         const dom = new jsdom.JSDOM(body);

//         let content = dom.window.document.querySelector('.listing__rows')
//         // let elements = content.querySelectorAll('.link.link_color')
//         let elements = content.querySelectorAll('.card')

//         for (let i = 0; i<elements.length; i++ ) {
//             if (elements[i].querySelector('.link').getAttribute('href').includes('/article/')) {
//             } else {
                
//             }
//         }
    
//         // Создание или дополнение файла JSON данными новостей
//         fs.readFile(`data.json`, (err, data) => {
//             let res = {"news": []}
//             if (!err && data) {
//                 res = JSON.parse(data)
//             }
//             for ( let child of elements ){
//                 res.news.push(child.getAttribute('href'))
//                 // links.push({url: baseUrl + child.getAttribute('href')})
//             }
//             json = JSON.stringify(res)
//             fs.writeFile(`data.json`, json, (err) => {

//                 if (err) throw err;

//             })
//         })

//     }  else {
//         console.log("Произошла ошибка: " + error);
//     }
// })


const app = express()

app.set('view engine', 'pug')
app.set('views', __dirname + '/layout/pages')
app.use(express.static(__dirname))

app.get('/', (req, res) => {
    let data = {blogData, newsData}
    res.render('index', { title: 'ИП Кузнецов Дмитрий', blogData, newsData })
})

app.get('/about', (req, res) => {
    res.render('about', { title: 'Обо мне' })
})

app.get('/blog', (req, res) => {
    res.render('blog', { title: 'Блог' , blogData })
})

// app.get('/news', (req, res) => {
//     res.render('news', req.body)
// })

app.get('/news', (req, res) => {
    res.render('news', { title: 'Новости', newsLimit, newsData })
})

app.get('/news/:id', (req, res) => {
    let params = req.params
    res.render('news-publication', { title: newsData.news[params.id - 1].title, params, newsData })
})

app.get('/blog/:id', (req, res) => {
    let params = req.params
    res.render('blog-publication', { title: blogData.post[params.id - 1].title, params, blogData })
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
    res.render('news-pagination', { title: 'Новости', params, newsLimit, newsData })
})

const PORT = 3017
// let user = undefined
const site = 'dmk8778kmd.ru'
const email = 'alfaleads87@mail.ru'

app.use(bodyParser.urlencoded({ extended: false }))
app.post('/about', (req,res) => {
    if(!req.body.name || !req.body.email || !req.body.message) return res.sendStatus(400)   
    // console.log(req.body) 
    const mail = {        
        to: `${email}`,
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