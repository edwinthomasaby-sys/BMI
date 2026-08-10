function calc(){
    let wei=document.getElementById("weight").value
    let hei=document.getElementById("height").value

    hei=hei/100

    bmi= wei/hei**2

    document.getElementById("bmiValue").textContent=bmi

    if(bmi<=18.5){
        document.getElementById("bmiStatus").textContent="Underweight";
        
    }
    else if(bmi>18.5 && bmi<24.9){
        document.getElementById("bmiStatus").textContent="Normal";
    }

    else if(bmi>25 && bmi<29.9){
        document.getElementById("bmiStatus").textContent="Overweight";
    }
    else{
        document.getElementById("bmiStatus").textContent="Obese";
    }

   


}

function res(){
    document.getElementById("weight").value=""
    document.getElementById("height").value=""
    document.getElementById("age").value=""
   
    document.getElementById("bmiValue").textContent=""
    document.getElementById("bmiStatus").textContent="__"
    
}
