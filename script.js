const readButtons = document.querySelectorAll('.read-btn');
const navLinks = document.querySelectorAll('.nav-link');
const dispatchForm = document.querySelector('#dispatch-form');
const submittedList = document.querySelector('#submitted-list');

const submittedNotes = [];

function toggleStoryDetails(event) {
    const button = event.currentTarget;
    const storyBody = button.parentElement;
    const extraParagraph = storyBody.querySelector('.extra-text');

    if (extraParagraph.classList.contains('hidden')) {
        extraParagraph.classList.remove('hidden');
        button.textContent = 'Show Less';
    } else {
        extraParagraph.classList.add('hidden');
        button.textContent = 'Read Full Story';
    }
}

for (let i = 0; i < readButtons.length; i++) {
    readButtons[i].addEventListener('click', toggleStoryDetails);
}

function handleNavClick(event) {
    const clickedLink = event.currentTarget;

    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove('active');
    }

    clickedLink.classList.add('active');
}

for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', handleNavClick);
}

function handleFormSubmit(event) {
    event.preventDefault();

    const nameInput = document.querySelector('#reader-name');
    const topicSelect = document.querySelector('#reader-topic');
    const headlineInput = document.querySelector('#reader-headline');
    const noteInput = document.querySelector('#reader-note');

    const noteEntry = {
        author: nameInput.value,
        topic: topicSelect.value,
        headline: headlineInput.value,
        summary: noteInput.value
    };

    submittedNotes.push(noteEntry);

    const itemDiv = document.createElement('div');
    itemDiv.classList.add('submitted-item');

    const titleEl = document.createElement('h4');
    titleEl.textContent = noteEntry.headline;

    const summaryEl = document.createElement('p');
    summaryEl.textContent = noteEntry.summary;

    const metaEl = document.createElement('span');
    metaEl.textContent = noteEntry.topic + ' | By ' + noteEntry.author;

    itemDiv.appendChild(titleEl);
    itemDiv.appendChild(summaryEl);
    itemDiv.appendChild(metaEl);

    submittedList.appendChild(itemDiv);
    dispatchForm.reset();
}

dispatchForm.addEventListener('submit', handleFormSubmit);