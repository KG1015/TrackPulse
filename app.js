const express = require("express");
const app = express();
const path = require("path");

const http = require("http"); //socketio ko chalane ke litye hame http ka server chahiye hoga, and http node me preinstalled aata hai


const socketio = require("socket.io");
const server = http.createServer(app);
const io = socketio(server); //socket io ko call kra hai

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", function (socket) {  //ye connection event tab trigger hoga jb bhi koi naya client connect hoga, ye script.js me io() call krne pr hoga, Aso jo ham chatting app create karte hai vo bhi isse hi krte hai
    console.log("connected");
    socket.on("send-location", function (data) { //hamare pass jo send-location event aayega script.js se usko yha receive kr rhe hai, yaani socket se hamare pass location aayegi backend pr (yaani yha), now whi location ham frontend pr de rhe hai
        io.emit("receive-location", {id: socket.id, ...data}); //jo bhi location aayegi, vo saare connected bando ko chale jayegi, receive-location naam se, also socket ki unique id hoti hai and usme bhi "id" bhej rhe hai jo bhi banda hai uski, also jo bhi data aaya tha use bhi bhe rhe hai, ...data ke naam se, (kuch nhi spred operator hai)
    }) //now ye receive-location yaani hamara data frontend pr jayega jaha ham usko map pr plot krenge, same receive-location naam se!!, script.js me dekhna

    socket.on("disconnect", function () {
      io.emit("user-disconnected", socket.id);
    });


});

app.get("/", function (req, res) {
    res.render("index");
})

server.listen(3000);