function makeToaster(config){

    return function(message){

        let div = document.createElement("div");
        div.textContent = message;
        div.className =  `bg-gray-800 text-white p-5 rounded-lg inline-block`;
        document.querySelector('.parent').appendChild(div);

        setTimeout(()=>{
            document.querySelector('.parent').removeChild(div);
        }, config.duration * 1000);


        // Implementation for displaying toast message
    }

}


let toasterMessage = makeToaster(
    {
        positionX: "right",
        positionY : "left",
        duration : 3,
        theme : 'light'
    }
);

toasterMessage("welcome to the programming world!");
setTimeout(()=>{
    toasterMessage("You Are Connected!");
}, 2000);