// import { Ui } from "./ui.js";

// export class Details {
//   constructor(id) {
//     this.ui = new Ui();

//     document.getElementById("btnClose").addEventListener("click", () => {
//       document.querySelector(".games").classList.remove("d-none");
//       document.querySelector(".details").classList.add("d-none");
//     });

//     this.getDetails(id);
//   }

//   getDetails(idGames) {
//     const load = document.querySelector(".loading");

//     const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${idGames}`;
//     const options = {
//       method: "GET",
//       headers: {
//         "x-rapidapi-key": "3e0bfeff61mshcffef8918fb8186p185707jsn35eca8ae99c9",
//         "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
//       },
//     };
//     fetch(url, options);
//     const response = api.json();

//     this.ui.getDetails(response);

//     load.classList.add("d-none");
//   }
// }


import { Ui } from "./ui.js";

export class Details {
  constructor(id) {
    this.ui = new Ui();

    document.getElementById("btnClose").addEventListener("click", () => {
      document.querySelector(".games").classList.remove("d-none");
      document.querySelector(".details").classList.add("d-none");
    });

    this.getDetails(id);
  }

  async getDetails(idGames) {
    const load = document.querySelector(".loading");
    load.classList.remove("d-none");

    const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${idGames}`;
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "3e0bfeff61mshcffef8918fb8186p185707jsn35eca8ae99c9",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    // ---- fetch with await ----
    const api = await fetch(url, options);
    const response = await api.json();

    // ---- UI function for details ----
    this.ui.displayDetails(response);

    load.classList.add("d-none");
  }
}
