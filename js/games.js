// import { Details } from "./detailes.js";
// import { Ui } from "./ui.js";

// export class Games {
//   constructor() {
//     this.getGames("mmorpg");

//     document.querySelectorAll(".menu a").forEach((link) => {
//       link.addEventListener("click", (e) => {
//         document.querySelector(".menu .active").classList.remove("active");
//         e.target.classList.add("active");
//         this.getGames(e.target.dataset.category);
//       });
//     });

//     this.ui = new Ui();
//   }

//   async getGames(category) {
//     const load = document.querySelector(".loading");
//     const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`;
//     const options = {
//       method: "GET",
//       headers: {
//         "x-rapidapi-key": "3e0bfeff61mshcffef8918fb8186p185707jsn35eca8ae99c9",
//         "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
//       },
//     };

//     const api = await fetch(url, options);
//     const response = await api.json();
//     this.ui.displayDataGames(response);
//     this.start();
//     load.classList.add("d-none");

//     // try {
//     //   const response = await fetch(url, options);
//     //   const result = await response.json();
//     //   console.log(result);
//     // } catch (error) {
//     //   console.error(error);
//     // }
//   }

//   start() {
//     document.querySelectorAll(".card").forEach((item) => {
//       item.addEventListener("click", () => {
//         const id = item.dataset.id;
//         this.showDetails(id);
//       });
//     });
//   }


//   showDetails(idGame){
//     const details = new Details(idGame);
//     document.querySelector(".games").classList.add("d-none")
//     document.querySelector(".details").classList.remove("d-none")
//   }
// }


import { Details } from "./detailes.js";
import { Ui } from "./ui.js";

export class Games {
  constructor() {

    this.getGames("mmorpg");

    document.querySelectorAll(".menu a").forEach((link) => {
      link.addEventListener("click", (e) => {

        document.querySelector(".menu .active").classList.remove("active");
        e.target.classList.add("active");

        this.getGames(e.target.textContent);
      });
    });

    this.ui = new Ui();
  }

  async getGames(category) {

    const load = document.querySelector(".loading");

    load.classList.remove("d-none");

    const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`;
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "3e0bfeff61mshcffef8918fb8186p185707jsn35eca8ae99c9",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    const api = await fetch(url, options);
    const response = await api.json();

    this.ui.displayDataGames(response);
    this.start();

    load.classList.add("d-none");
  }

  start() {
    document.querySelectorAll(".card").forEach((item) => {
      item.addEventListener("click", () => {
        const id = item.dataset.id;
        this.showDetails(id);
      });
    });
  }

  showDetails(idGame){
    new Details(idGame);

    document.querySelector(".games").classList.add("d-none");
    document.querySelector(".details").classList.remove("d-none");
  }
}
