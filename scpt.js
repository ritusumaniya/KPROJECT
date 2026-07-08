const original=[27, 5, 41, 18, 33, 9, 24];
let data=[...original];

const cv=document.getElementById('c'),ctx=cv.getContext('2d');

function bubble(a){
    for(let i=0;i<a.length-1;i++)
        for(let j=0;j<a.length-i-1;j++)
    if(a[j]>a[j+1])[a[j],a[j+1]]=[a[j+1],a[j]];
}

function draw(arr){
     ctx.clearRect(0,0,700,400);
     ctx.beginPath();
     ctx.moveTo(40,350);
     ctx.lineTo(660,350);ctx.stroke();

for(let i=0;i<arr.length;i++){

     let x=60+i*70,h=arr[i]*3;

        ctx.fillStyle="steelblue";
        ctx.fillRect(x,350-h,40,h);
        ctx.fillStyle="black";
        ctx.fillText(arr[i],x+8,370);

}}

function loadData(){
    data=[...original];
    bubble(data);
    draw(data);
}

function resetData(){
    data=[...original];
    draw(data);
}
