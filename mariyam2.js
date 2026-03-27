function showAbout() {
    document.getElementById("title").innerHTML = "Представьте, что это я"
    document.getElementById("info").innerHTML =  "Меня зовут Марьям, мне 13, учусь в 7 классе. Люблю музыку, физру с химией и мороженое. Обожаю редкие прогулки с подругами, после которых появляются истории, которые и внукам не грех передать."
    document.getElementById("photo").src = "фото1.jpg"

            }

function showHobby() {
    document.getElementById("title").innerHTML = "Сделайте вид, что это довольная я"
    document.getElementById("info").innerHTML = "Я умею играть на гитаре (по крайней мере, умела), изучаю программирование. Подруга заставила скачать Бравл, думаю, это тоже можно считать (Научите играть на Гасе, это ужас)"
    document.getElementById("photo").src = "фото7.jpg"

            }

function showDream() {
    document.getElementById("title").innerHTML = "A это мечтательная я"
    document.getElementById("info").innerHTML = "Мечтаю об отмене школы в четверг (физика мне даже шанса не даёт) и научиться играть в «Сапёра»"
    document.getElementById("photo").src = "фото5.jpg"
            }

function changeStyle() {
    document.body.style.backgroundColor = "#212529";
    document.body.style.color = "rgb(0, 0, 0)"
    document.getElementById("title").innerHTML = "Темная ночь.."
    document.getElementById("info").innerHTML = "Вы изменили тему"
    document.getElementById("photo").src = "фото6.jpg"
            }

function changeStyle() {
  document.getElementById("card").classList.toggle("dark-card");
  document.body.classList.toggle("dark-body");
}