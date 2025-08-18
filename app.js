const express= require("express");
const https= require("https");
const bodypar=require("body-parser")

const app= express();


app.use(express.static("public")) // so the local css or image is shown

app.use(bodypar.urlencoded({extended : true}));

app.get("/",function(req,res){
    res.sendFile(__dirname+ "/signup.html");
})

app.post("/", function (req, res) {
    const f = req.body.f;
    const l = req.body.l;
    const e = req.body.e;

    const data = {
        email_address: e,
        status: "subscribed",
        merge_fields: {
            FNAME: f,
            LNAME: l
        }
    };

    const JSONdata = JSON.stringify(data);
    const url = 'https://us8.api.mailchimp.com/3.0/lists/c888e28a64/members';

    const options = {
        method: "POST",
        auth: "saanvi:d63d1e4e8aee7786f9996654d7d8f4cd-us8",
        headers: {
            "Content-Type": "application/json",
            "Content-Length": JSONdata.length
        }
    };

    const request = https.request(url, options, function (resp) {
        if (resp.statusCode === 200 || resp.statusCode === 201) {
            res.sendFile(__dirname+"/success.html");
        } else {
            res.sendFile(__dirname+"/failure.html");
        }

        resp.on("data", function (data) {
            console.log(JSON.parse(data));
        });
    });

    request.write(JSONdata);
    request.end();
});

app.post("/failure",function(req,res){
    res.redirect("/")
})

app.post("/success",function(req,res){
    res.redirect("/")
})

app.listen(process.env.PORT|| 3000);//takes random port from hiroku

//c888e28a64
//7b3c2b4b129b149eb798317c882ce4bb-us8

// git add . to add the changes
// git commit to save the changes
// git push heroku master update the website
