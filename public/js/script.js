const socket = io(); //hamne io jo function banaya tha app.js me usko call kra hai, iski wajah se simply ek connection request backend pr jayegi

if (navigator.geolocation) {
  //navigator hamari window object me pehle se hi installed hota hai, inbilt hota hai browser me, navigator naam ka object hai, which consist different stuffs jo hamara browser kr sakta hai!!
  navigator.geolocation.watchPosition(
    (position) => {
      //iska matlab ye hai ki hamara banda agar move kre toh uski position ko watch kro, agar banda move hota hai toh hame nayi position milti rahegi
      const { latitude, longitude } = position.coords; //ye position object me coords naam ka object hota hai jisme latitude and longitude hota hai
      socket.emit("send-location", { latitude, longitude }); //ab hame ye coordinates socket ke through bhejne hai backend pr, hence socket.emit ka use kr ke send-location ke naam se backend pr lati and longi bheje hai
    },
    (error) => {
      console.error(error);
    },
    {
      //watchposition ki settings ham log yha de rhe hai
      enableHighAccuracy: true,
      maximumAge: 0, //isse hamne ye bola hai ki cache use na kre banda jisse hoga ye ki hamesha nayi position milegi
      timeout: 5000, //har 5 second baad location milte rahegi
    }
  );
}

const map = L.map("map").setView([0, 0], 16); //isme L leaflet ka object hai jisse hamne map create krna hai, isme hamne map ka id diya hai jo ki html me hoga, and setView me hamne initial coordinates diye hai jaha map center hoga, and zoom level bhi de sakte the third argument me

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { //isme hamne tile layer di hai jisse map ki appearance set hoti hai, yha hamne openstreetmap ka tile layer use kiya hai
  attribution: "OpenStreetMap - Project Tracker",
}).addTo(map); //isme hamne tile layer ko map pr add kr diya hai 

const markers = {};

socket.on("receive-location", (data) => {
    const { id, latitude, longitude } = data;
    map.setView([latitude, longitude]);
    if (markers[id]) { //yaani pehle se hi koi id hai toh uski position update krdo
        markers[id].setLatLng([latitude, longitude]);
    }
    else { //yaani pehle se koi id nahi hai toh naya marker bna do
        markers[id] = L.marker([latitude, longitude]).addTo(map);
    }
})

socket.on("user-disconnected", (id) => {
    if (markers[id]) {
        map.removeLayer(markers[id]);
        delete markers[id];
  }
});
