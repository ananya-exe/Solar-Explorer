function openPopup(planet) {
    const planetDetails = document.querySelectorAll('.planet-details');
    planetDetails.forEach(detail =>detail.classList.add('hidden'));
    document.getElementById(`${planet}-info`).classList.remove('hidden');
    document.getElementById("popup").classList.remove("hidden");
}
function closePopup(){
    document.getElementById("popup").classList.add("hidden");
}
for(i=0;i<=50;i++){
    let star=document.createElement('div')
    star.classList.add('star')
    star.style.top=Math.random()*100+'vh'
    star.style.left=Math.random()*100+'vw'
    document.body.appendChild(star)
}
for(i=0;i<=40;i++){
    let star=document.createElement('div')
    star.classList.add('star_big')
    star.style.top=Math.random()*100+'vh'
    star.style.left=Math.random()*100+'vw'
    document.body.appendChild(star)
}