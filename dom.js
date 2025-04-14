document.getElementById("one").style.backgroundColor = "hsl(206, 94%, 87%)";
document.getElementById("back-button").style.visibility = "hidden";

document.getElementById("personal-info").style.display = "block";
document.getElementById("plan-selection").style.display = "none";
document.getElementById("add-ons").style.display = "none";
document.getElementById("finishing").style.display = "none";
document.getElementById("thank-you").style.display = "none";
let array = ["", "personal-info", "plan-selection", "add-ons", "finishing", "thank-you"];
let num_array = ["", "one", "two", "three", "four", "four"];
var step = 1;

// Moving Forward
document.getElementById("next-button").addEventListener('click', nextStepProceeder);
function nextStepProceeder(){
    if(step==2){
        let a = document.getElementsByClassName("benifit");
        console.log(a);
        let month = ["$1/mo", "$2/mo", "$2/mo"];
        let year = ["$10/mo", "$20/mo", "$20/mo"];
        console.log(data.plan.period);
        for(let i=0 ; i<a.length ; i++){
            if(data.plan.period=="Yearly"){
                a[i].innerText = year[i];
                console.log(a[i].innerText);
            }
            else{
                a[i].innerText = month[i];
                console.log(a[i].innerText);
            }
        }
    }
    if(step==3){
        let month = ["$1/mo", "$2/mo", "$2/mo"];
        let year = ["$10/mo", "$20/mo", "$20/mo"];
        let totalAmount = 0;
        for(let i=1 ; i<=3 ; i++){
            let checker = document.getElementById(`checkbox-${i}`);
            //let listOfCheckers = [];
            let linee = document.getElementById(`ben-${i}`);

            if(checker.checked){
                //listOfCheckers.push(checker.parentElement.parentElement);
                linee.style.display = "flex";
                // console.log(data.plan.period);
                if(data.plan.period=="Monthly"){
                    linee.querySelector(".price").innerText = month[i-1]
                    totalAmount += Number(month[i-1].substring(1, month[i-1].length-3));
                }
                else{
                    linee.querySelector(".price").innerText = year[i-1];
                    totalAmount += Number(year[i-1].substring(1, year[i-1].length-3));
                }
            }
            else{
                linee.style.display = "none";
            }
        }
        console.log(document.getElementById('total-amount'));
        document.getElementById('total-amount').innerText = `\$${totalAmount}/mo`;
        console.log(totalAmount);

        let a = document.getElementById('selected-plan');
        a.innerText = `${data.plan.type} (${data.plan.period})`;

        let b = document.getElementById('selected-amount');
        b.innerText = `${data.plan.amount}`;
    }

    document.getElementById(array[step]).style.display = "none";
    document.getElementById(num_array[step]).style.backgroundColor = "transparent";
    // console.log(document.getElementById(num_array[step]));
    step++;
    document.getElementById(array[step]).style.display = "block";
    document.getElementById(num_array[step]).style.backgroundColor = "hsl(206, 94%, 87%)";
    // console.log(document.getElementById(num_array[step]));
    
    if(step==4){
        document.getElementById("for-bot").innerText = "Confirm";
        document.getElementById("for-bot").style.backgroundColor = "hsl(243, 100%, 62%)";
    }
    else{
        document.getElementById("for-bot").innerText = "Next Step";
        document.getElementById("for-bot").style.backgroundColor = "hsl(213, 96%, 18%)";
    }
    if(step==5){
        document.getElementById("footer").style.display = "none";
    }
    if(step!=1){
        document.getElementById("back-button").style.visibility = "visible";
    }
}

//Moving Backward
document.getElementById("back-button").addEventListener('click', backStepProceeder);
function backStepProceeder(){
    document.getElementById(array[step]).style.display = "none";
    document.getElementById(num_array[step]).style.backgroundColor = "transparent";
    step--;
    document.getElementById(array[step]).style.display = "block";
    document.getElementById(num_array[step]).style.backgroundColor = "hsl(206, 94%, 87%)";
    if(step!=1){
        document.getElementById("back-button").style.visibility = "visible";
    }
    if(step==1){
        document.getElementById("back-button").style.visibility = "hidden";
    }

    if(step==4){
        document.getElementById("for-bot").innerText = "Confirm";
        document.getElementById("for-bot").style.backgroundColor = "hsl(243, 100%, 62%)";
    }
    else{
        document.getElementById("for-bot").innerText = "Next Step";
        document.getElementById("for-bot").style.backgroundColor = "hsl(213, 96%, 18%)";
    }
}

//Selection Process in Add-ons page
document.querySelectorAll('.c-box').forEach((checkbox) => {
    checkbox.addEventListener('change', function () {
      const box = this.closest('.box');
      if (this.checked) {
        box.classList.add('border-[hsl(243_100%_62%)]', 'bg-[hsl(217_100%_97%)]');
      } else {
        box.classList.remove('border-[hsl(243_100%_62%)]', 'bg-[hsl(217_100%_97%)]');
      }
    });
  });

// Toggle Switch Functionality

const toggleSwitch = document.querySelector('.plan-changer input[type="checkbox"]');

toggleSwitch.addEventListener('change', toggleFunctionality);

var period = "Monthly";
function toggleFunctionality(){

    let checking = document.getElementsByClassName("box");
    for(let i=0 ; i<checking.length ; i++){
        checking[i].classList.remove('border-[hsl(243_100%_62%)]', 'bg-[hsl(217_100%_97%)]');
        data.plan.type = "";
        data.plan.period = "";
        data.plan.amount = "";
    }

    let arr = ["arcade-amount", "advanced-amount", "pro-amount"];
    if(this.checked){
        let filling = ["$90/yr", "$120/yr", "$150/yr"];
        for(let i=0 ; i<arr.length ; i++){
            let content = document.getElementById(arr[i]);
            content.innerText = filling[i];
            let createLine = document.createElement("div");
            createLine.id = `line-created-${i}`;
            createLine.innerText = "2 months free";
            let a = document.getElementById(`plan-${i}`);
            a.style.fontWeight = "bold";
            a.style.color = "hsl(213, 96%, 18%)";
            a.style.fontSize = "12px";
            a.appendChild(createLine);
        }
        period = "Yearly";
        data.plan.period = period;
    } 
    else{
        let filling = ["$9/mo", "$12/mo", "$15/mo"];
        for(let i=0 ; i<arr.length ; i++){
            let content = document.getElementById(arr[i]);
            content.innerText = filling[i];
            let createLine = document.getElementById(`line-created-${i}`);
            let a = document.getElementById(`plan-${i}`);
            a.removeChild(createLine);
        }
        period = "Monthly";
        data.plan.period = period;
    }
}

// Plan Selection Thing
const planBoxes = document.querySelectorAll('.box');
let planAmount = ["arcade-amount", "advanced-amount", "pro-amount"];

for(let i=0 ; i<planBoxes.length ; i++){
    let box = planBoxes[i];
    box.addEventListener('click', ()=>{
        planBoxes.forEach(b => b.classList.remove('border-[hsl(243_100%_62%)]', 'bg-[hsl(217_100%_97%)]'));
        box.classList.add('border-[hsl(243_100%_62%)]', 'bg-[hsl(217_100%_97%)]');

        let amount = document.getElementById(planAmount[i]).innerText;
        console.log(amount);
        data.plan.amount = amount;
        let planType = document.getElementsByClassName("plan-type")[i].innerText;
        console.log(planType);
        data.plan.type = planType;
        console.log(data);
        if(period=="Monthly"){
            data.plan.period = "Monthly";
        }
        else{
            data.plan.period = "Yearly";
        }
    })
}



// Storing Data
var data = {
    name: document.getElementsByName("name")[0],
    email: "",
    phno: "",
    plan: {
        type: "",
        period: "",
        amount: ""
    },
    addons: ""
};
document.getElementById("for-bot")
    .addEventListener('click', fun);

function fun(){
    data.name = document.getElementsByName("name")[0].value;
    data.email = document.getElementsByName("email")[0].value;
    data.phno = document.getElementsByName("phonenumber")[0].value;
    console.log(data);  
}

document.getElementById('plan-change').addEventListener('click', ()=>{
    console.log("Hai");
    step = 1;
    data.plan.amount = "";
    data.plan.period = "";
    data.plan.amount = "";
    document.getElementById('finishing').style.display = "none";
    nextStepProceeder();
    console.log(data);
});