function Guessgame(){
    const num = Math.floor(Math.random()*80)+1

        while(true){
        let n = Number(prompt("Adivina el numero correcto del 1 al 80"))
        if (n == num){
            alert("Felicidades, ganaste");
            break;
        }
        
        if (Math.abs(num - n) <= 10){
            alert("CALIENTE");
        }else{
            alert("FRIO")
        }
    }
}
Guessgame();
