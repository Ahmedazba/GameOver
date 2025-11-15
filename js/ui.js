// export class Ui {
//   displayDataGames(data) {
//     let cardGames = ``;
//     for (let i = 0; i < data.length; i++) {
//       cardGames = `<div class="col-md-4 col-lg-3 col-sm-6">
//               <div class="card p-2 bg-transparent text-white">
//                 <img src="${
//                   data[i].thumbnail
//                 }" class="card-img-top" alt='${data[i].short_description.split()}'>

//                 <div class="card-body">
//                   <div class="hstack justify-content-between">
//                     <h6>${data[i].title}</h6>
//                     <span class="badge text-bg-primary p-2">Free</span>
//                   </div>

//                   <p class="card-text small text-center opacity-50">${
//                     data[i].short_description
//                   }</p>

//                 </div>
//                 <div class="card-footer hstack justify-content-between">
//                   <span class="badge badge-color">${data[i].genre}</span>
//                   <span class="badge badge-color">${data[i].platform}</span>
//                 </div>
//               </div>
//             </div>`;
//     }
//     document.getElementById("gameData").innerHTML = cardGames;
//   }
// }

export class Ui {
  displayDataGames(data) {
    let cardGames = ``;

    for (let i = 0; i < data.length; i++) {
      cardGames += `
      <div class="col-md-4 col-lg-3 col-sm-6">
        <div class="card p-2 bg-transparent text-white" data-id="${data[i].id}">
          <img src="${data[i].thumbnail}" class="card-img-top" alt="${data[i].title}">
          <div class="card-body">
            <div class="hstack justify-content-between">
              <h6>${data[i].title}</h6>
              <span class="badge text-bg-primary p-2">Free</span>
            </div>
            <p class="card-text small text-center opacity-50">
              ${data[i].short_description}
            </p>
          </div>
          <div class="card-footer hstack justify-content-between">
            <span class="badge badge-color">${data[i].genre}</span>
            <span class="badge badge-color">${data[i].platform}</span>
          </div>
        </div>
      </div>`;
    }

    document.getElementById("gameData").innerHTML = cardGames;
  }

  displayDetails(data) {
    const Content = ` <div class="col-md-4">
            <img src="${data.thumbnail}" class="w-100" alt="image details" />
          </div>
          <div class="col-md-8">
            <h3>Title: ${data.title}</h3>
            <p>Category: <span class="badge text-bg-info"> ${data.genre}</span> </p>
            <p>Platform: <span class="badge text-bg-info"> ${data.platform}</span> </p>
            <p>Status: <span class="badge text-bg-info"> ${data.status}</span> </p>
            <p class="small">${data.description}</p>
            <a class="btn btn-outline-warning" target="_blank" href="${data.game_url}">Show Game</a>
          </div>`;

    document.getElementById("detailsContent").innerHTML = Content;
  }
}
