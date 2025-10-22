const nodeMailer = require('nodemailer');

const html = `
<h1>Hello world </h1>
<p> Isn't NodeMailer useful </p>

`;
 async function main() {

  const trasporter =  nodeMailer.createTransport({
        host : "sandbox.smtp.mailtrap.io",
        port : 465,
        secure : true,
        auth: {
            user : "sandbox.smtp.mailtrap.io",
            pass : "nodeMailer1234"
        }

    })
    const info = await trasporter.sendMail({
        from : "sandbox.smtp.mailtrap.io <sandbox.smtp.mailtrap.io>",
        to : "test2@gmail.com",
        subject : "ali reza taha ",
        html : html
    })
    console.log("message send : " + info.messageId);
}
main()
.catch (e => console.log(e))