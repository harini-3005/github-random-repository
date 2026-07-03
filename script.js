const languageSelect = document.getElementById("language");
const findBtn = document.getElementById("findBtn");
const refreshBtn = document.getElementById("refreshBtn");

const repoCard = document.getElementById("repoCard");

const repoName = document.getElementById("repoName");
const repoDescription = document.getElementById("repoDescription");
const repoStars = document.getElementById("repoStars");
const repoForks = document.getElementById("repoForks");
const repoIssues = document.getElementById("repoIssues");

const repoOwner = document.getElementById("repoOwner");
const repoUpdated = document.getElementById("repoUpdated");
const repoLanguage = document.getElementById("repoLanguage");
const repoLink = document.getElementById("repoLink");

findBtn.addEventListener("click", getRandomRepository);
refreshBtn.addEventListener("click", getRandomRepository);

async function getRandomRepository() {

    const language = languageSelect.value;

    const url = `https://api.github.com/search/repositories?q=language:${language}&sort=stars&order=desc&per_page=100`;

    showLoading();

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("GitHub API Error");
        }

        const data = await response.json();

        if (!data.items || data.items.length === 0) {
            throw new Error("No repositories found");
        }

        const randomRepo =
            data.items[Math.floor(Math.random() * data.items.length)];

        displayRepository(randomRepo);

    }

    catch (error) {

        showError(error.message);

    }

}

function displayRepository(repo) {

    repoCard.style.display = "block";

    refreshBtn.style.display = "block";

    repoCard.style.animation = "none";

    setTimeout(() => {

        repoCard.style.animation = "fadeIn .5s ease";

    }, 10);

    repoName.textContent = repo.name;

    repoDescription.textContent =
        repo.description || "No description available.";

    repoStars.textContent =
        repo.stargazers_count.toLocaleString();

    repoForks.textContent =
        repo.forks_count.toLocaleString();

    repoIssues.textContent =
        repo.open_issues_count.toLocaleString();

    repoOwner.textContent =
        repo.owner.login;

    repoLanguage.textContent =
        repo.language || "Unknown";

    repoLink.href =
        repo.html_url;

    const updatedDate = new Date(repo.updated_at);

    repoUpdated.textContent =
        updatedDate.toLocaleDateString();

}

function showLoading() {

    repoCard.style.display = "block";

    refreshBtn.style.display = "none";

    repoName.textContent = "Loading Repository...";

    repoDescription.textContent =
        "Please wait while we fetch a random repository from GitHub.";

    repoStars.textContent = "...";
    repoForks.textContent = "...";
    repoIssues.textContent = "...";

    repoOwner.textContent = "...";
    repoLanguage.textContent = languageSelect.value;
    repoUpdated.textContent = "...";

    repoLink.removeAttribute("href");

}

function showError(message) {

    repoCard.style.display = "block";

    refreshBtn.style.display = "none";

    repoName.textContent = "Something went wrong";

    repoDescription.textContent = message;

    repoStars.textContent = "-";
    repoForks.textContent = "-";
    repoIssues.textContent = "-";

    repoOwner.textContent = "-";
    repoLanguage.textContent = "-";
    repoUpdated.textContent = "-";

}