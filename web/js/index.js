class DatabaseManager {
  constructor() {
    this.database = [];
  }

  addTheme(title) {
    this.database.push({
      title: title,
      subThemes: []
    });
  }

  addSubTheme(themeIndex, title, content) {
    if (themeIndex < this.database.length) {
      this.database[themeIndex].subThemes.push({
        title: title,
        content: content
      })
    }
  }

  getThemesList() {
    let themes = [];
    this.database.forEach(elem => {
      themes.push(elem.title);
    });
    return themes;
  }

  getSubThemesList(themeIndex) {
    if (themeIndex < this.database.length) {
      let subThemes = [];
      this.database[themeIndex].subThemes.forEach(elem => {
        subThemes.push(elem.title);
      });
      return subThemes;
    }
  }

  getContent(themeIndex, subThemeIndex) {
    if (themeIndex < this.database.length) {
      if (subThemeIndex < this.database[themeIndex].subThemes.length) {
        return this.database[themeIndex].subThemes[subThemeIndex].content;
      }
    }
  }

  getThemesCount() {
    return this.database.length;
  }

  getSubThemesCount(themeIndex) {
    if (themeIndex < this.database.length) {
      return this.database[themeIndex].subThemes.length;
    }
  }
}

function updateTable(newThemeIndex = 0, newSubThemeIndex = 0) {
  themesColumn.innerHTML = '';
  subThemesColumn.innerHTML = '';

  let themesList = databaseManager.getThemesList();
  for (let i = 0; i < databaseManager.getThemesCount(); i++) {
    const currentTheme =  document.createElement('p');
    currentTheme.innerText = themesList[i];
    if (i === newThemeIndex) {
      currentTheme.classList.add('selected');
    }
    themesColumn.appendChild(currentTheme);
  };

  let subThemesList = databaseManager.getSubThemesList(newThemeIndex);
  for (let i = 0; i < databaseManager.getSubThemesCount(newThemeIndex); i++) {
    const currentSubTheme = document.createElement('p');
    currentSubTheme.innerText = subThemesList[i];
    if (i === newSubThemeIndex) {
      currentSubTheme.classList.add('selected');
    }
    subThemesColumn.appendChild(currentSubTheme);
  }

  content.innerHTML = databaseManager.getContent(newThemeIndex, newSubThemeIndex);
}

const themesColumn = document.querySelector('#themesColumn');
const subThemesColumn = document.querySelector('#subThemesColumn');
const content = document.querySelector('#content');

let themeIndex = 0;

const databaseManager = new DatabaseManager;
databaseManager.addTheme("Тема 1");
databaseManager.addSubTheme(0, "Подтема 1.1", "Lorem ipsum dolor sit amet");
databaseManager.addSubTheme(0, "Подтема 1.2", "consectetur adipiscing elit");
databaseManager.addSubTheme(0, "Подтема 1.3", "Quisque faucibus ex sapien vitae pellentesque sem placerat");

databaseManager.addTheme("Тема 2");
databaseManager.addSubTheme(1, "Подтема 2.1", "In id cursus mi pretium");
databaseManager.addSubTheme(1, "Подтема 2.2", "tellus duis convallis");
databaseManager.addSubTheme(1, "Подтема 2.3", "Tempus leo eu aenean sed diam urna tempor");

document.addEventListener('DOMContentLoaded', updateTable());
themesColumn.addEventListener('click', (e) => {
  if (e.target.tagName === 'P') {
    themeIndex = Array.from(document.querySelectorAll('#themesColumn > p')).indexOf(e.target);
    updateTable(themeIndex, 0);
  }
});
subThemesColumn.addEventListener('click', (e) => {
  if (e.target.tagName === 'P') {
    let subThemeIndex = Array.from(document.querySelectorAll('#subThemesColumn > p')).indexOf(e.target);
    updateTable(themeIndex, subThemeIndex);
  }
});
