const nodemailer = require('nodemailer')
const conf = require('./config')

const site = conf.siteName

const transporter = nodemailer.createTransport(
    // {
    //     host: 'smtp.mail.ru',
    //     port: 587,
    //     secure: true, // true for 465, false for other ports
    //     auth: {
    //         user: 'legal.websites@mail.ru',
    //         pass: 'e4+ouarES1OC'
    //     }
    // },
    {
        host: 'smtp.mail.ru',
        port: 465,
        secure: true, // true for 465, false for other ports
        auth: {
            user: 'legal.websites@mail.ru',
            pass: 'NfU1Aia0dYHhwJdPqqn3'
        }
    },
    // {
    //     host: 'smtp.gmail.com',
    //     port: 587,
    //     secure: false, // true for 465, false for other ports
    //     auth: {
    //         user: 'legal.websites.mail@gmail.com',
    //         pass: '[[bg616To,zv'
    //     }
    // },
    {
        from: `Ваш сайт ${site} <legal.websites@mail.ru>`,
    }
)

const mailer = mail => {
    transporter.sendMail(mail, (err, info) => {
        if(err) return console.log(err)
        // console.log('Email sent: ', info)
    })
}

module.exports = mailer