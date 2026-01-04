let loadLesson = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => {
      lessonBtn(data.data);
    });
};

let removeActive = () => {
  let lessonBtn = document.querySelectorAll(".lesson-btn");
  lessonBtn.forEach((btn) => {
    btn.classList.remove("active");
  });
};

const loadWordDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayData(details.data);
};

const displayData = (word) => {
  console.log(word);
  const detailsContainer = document.getElementById("details-container");
  const createDiv = document.createElement("div");
  createDiv.innerHTML = `hello`;
};

let loadLevelWord = (id) => {
  let url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      let clickBtn = document.getElementById(`lesson-btn-${id}`);

      clickBtn.classList.add("active");
      loadingWords(data.data);
    });
};

let loadingWords = (words) => {
  let wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (words.length == 0) {
    wordContainer.innerHTML = `
            <div class="defuld-text col-span-full py-10 space-y-5 ">
            <img class="m-auto mb-5" src="./images/alert-error.png" alt="">
            <p class="text-[#79716B] font-[400] text-sm mb-5 bangla-font">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="text-4xl font-bold">নেক্সট <span>Lesson</span> এ যান</h2>
            </div>
            `;
  }

  words.forEach((word) => {
    let wordBox = document.createElement("div");
    wordBox.innerHTML = `
        
         <div class="card-box bg-white p-8 space-y-7 rounded-2xl">
            <h2 class="font-bold text-3xl">${word.word}</h2>
            <p class="font-semibold">meaning / pronunciation</p>
            <p class="font-bold font-bangla text-2xl">${
              word.meaning ? word.meaning : "খালি"
            } /  ${word.pronunciation ? word.pronunciation : "খালি"}</p>
            <div class="duble-btn flex justify-between">
                <button onclick="loadWordDetails(${
                  word.id
                })" class="btn bg-[#1a91ff1a] hover:bg-[#1a91ff80]"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-[#1a91ff1a] hover:bg-[#1a91ff80]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>

        `;
    wordContainer.appendChild(wordBox);
  });
};

const lessonBtn = (btns) => {
  let btnContainer = document.getElementById("btn-boxes");
  btnContainer.innerHTML = "";
  for (let btn of btns) {
    let creatBtn = document.createElement("div");
    creatBtn.innerHTML = `
    <button id="lesson-btn-${btn.level_no}" class="btn btn-outline btn-primary lesson-btn" onclick="loadLevelWord(${btn.level_no})"><i class="fa-solid fa-book-open-reader"></i>Learn - ${btn.level_no}</button>
    `;
    btnContainer.appendChild(creatBtn);
  }
};

loadLesson();
