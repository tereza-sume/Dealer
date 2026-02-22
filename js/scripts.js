import { reviews } from "../data/reviews.js";
console.log(reviews);

const navElement = document.querySelector('#theNav');
const btnElement = document.querySelector('#theButton');
const myReviews = document.querySelector("#cards");
const currentDate = new Date()

btnElement.addEventListener('click', () => {
    btnElement.classList.toggle('open');
    navElement.classList.toggle('open');
});

for (let x = 0; x < reviews.length; x++) {

    const mySection = document.createElement('section');


    const myName = document.createElement('h3');
    myName.textContent = reviews[x].name;


    const myReview = document.createElement('p');
    myReview.textContent = reviews[x].text;


    const myStars = document.createElement('p');
    myStars.classList.add("stars");

    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('ion-icon');

        if (i <= reviews[x].stars) {
            star.setAttribute("name", "star");
        } else {
            star.setAttribute("name", "star-outline");
        }

        myStars.appendChild(star);
    }

    mySection.appendChild(myName);
    mySection.appendChild(myStars);
    mySection.appendChild(myReview);
    myReviews.appendChild(mySection);
}
document.querySelector('#year').textContent = currentDate.getFullYear();
