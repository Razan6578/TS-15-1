import promptSync from 'prompt-sync';
const prompt = promptSync();
//1
/*let price:number = Number(prompt('Введіть ціну(більше нуля): '));
let tax:number = Number(prompt('Введіть податок у відсотках(від нуля до ста): '));

let total_price:string = price > 0 && tax >= 0 && tax <= 100 ? String(price + price * (tax/100)) : 'Введені дані є некоректними';

console.log(total_price)
*/



/*if (price > 0 && tax >= 0 && tax <= 100) {
    let total_price:number = price + price * (tax/100);
    console.log(total_price);
} else {
    console.log('Введені дані є некоректними');
}*/

//2

/*let mark: number = Number(prompt('Введіть оцінку(від нуля до ста включно): '));

if (mark<0 || mark>100) {
    console.log("Ваше число не входить в діапазон оцінок");
} else if (mark < 50) {
    console.log("Ваша оцінка є 'F' ");
} else if (mark >= 50 && mark <=69) {
    console.log("Ваша оцінка є 'C' ");    
} else if (mark >= 70 && mark <=89) {
    console.log("Ваша оцінка є 'B' ");
} else {
    console.log("Ваша оцінка є 'A' ");
}*/

//3

/*let num: string = prompt('Введіть число: ');

let res: string = num.includes("3") ? "Число містить цифру 3" : "Число не містить цифру 3";

console.log(res);*/

/*if (num.includes("3")){
    console.log("Число містить цифру 3");
} else {
    console.log("Число не містить цифру 3");
}*/

//4 

/*let num: number = Number(prompt('Введіть число: '));

if (num % 3 === 0 && num % 5 === 0) {
    console.log("Число ділиться націло на 5 та 3");
} else if (num % 3 === 0) {
    console.log("Число ділиться націло на 3");
} else if (num % 5 === 0) {
    console.log("Число ділиться націло на 5");
} else {
    console.log("Число не ділиться націло ні на 5, ні на 3");
}
*/
/*let currentLogin: number = Number(prompt("Введіть логін: "));
let currentPassword : number = Number(prompt("Введіть пароль: "));
let year: number = Number(prompt("Введіть рік народження: "));

let currentYear: number = new Date().getFullYear();

let age: number = currentYear - year;

if (age<18){
    console.log("Нажаль, ви не можете зареєструватись на нашому сервісі(такі правила)");
} else if (age>=18){
    let login: number = Number(prompt("Введіть логін: "));
    let password : number = Number(prompt("Введіть пароль для підтвердження входу в акаунт: "));
    if(currentLogin == login && currentPassword == password){
        console.log("Вхід успішний")   
    } else{
        console.log("Доступ заборонено")
    }
   let res: string = currentLogin == login && currentPassword == password ? "Вхід успішний" : "Доступ заборонено"

    console.log(res)

} else{
    console.log("Щось пішло не так")
}
*/
