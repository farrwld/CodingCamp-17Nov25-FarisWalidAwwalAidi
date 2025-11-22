const STORAGE_KEY = 'userMessageList';

const getMessageList = () => {
    const json = localStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
};

const saveMessageList = (list) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
};

const setWelcomeMessage = () => {
    let userName = sessionStorage.getItem('userName');

    if (!userName) {
        userName = prompt("Welcome! Please enter your name:");

        if (userName && userName.trim() !== "") {
            userName = userName.trim();
        } else {
            userName = "Guest";
        }
        sessionStorage.setItem('userName', userName);
    }

    const welcomeElement = document.getElementById('welcome-message');
    if (welcomeElement) {
        welcomeElement.textContent = `Hi ${userName}, Welcome To Our Website`;
    }
};

const setupCharCounter = () => {
    const messageInput = document.getElementById('inputMessage');
    const charCountElement = document.getElementById('charCount');
    const MAX_LENGTH = 200;

    if (!messageInput || !charCountElement) return;

    const updateCounter = () => {
        const currentLength = messageInput.value.length;

        let countText;
        let countClass = 'text-gray-500 bg-white px-1 rounded-sm';

        if (currentLength > MAX_LENGTH) {
            countText = `${currentLength} / ${MAX_LENGTH}`;
            countClass = 'text-red-600 font-bold bg-white px-1 rounded-sm';
        } else {
            countText = `${currentLength} / ${MAX_LENGTH}`;
            countClass = 'text-gray-500 bg-white px-1 rounded-sm';
        }

        charCountElement.textContent = countText;
        charCountElement.className = 'absolute bottom-2 right-2 text-xs ' + countClass;
    };

    updateCounter();
    messageInput.addEventListener('input', updateCounter);
};

const updateCurrentTime = () => {
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        timeElement.textContent = new Date().toLocaleString('en-GB', {
            weekday: 'short', year: 'numeric', month: 'short', day: '2-digit',
            hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short'
        });
    }
};
setInterval(updateCurrentTime, 1000);

const setupLiveValidation = () => {
    const formInputs = document.querySelectorAll('#messageForm input, #messageForm textarea');

    formInputs.forEach(input => {
        input.addEventListener('input', function () {
            if (this.checkValidity() === false) {
                this.setCustomValidity('');
            }
        });
        input.addEventListener('invalid', function () {
            this.setCustomValidity('Please fill out this field to submit the form.');
        });
    });

    const genderInputs = document.querySelectorAll('input[name="gender"]');
    genderInputs.forEach(radio => {
        radio.addEventListener('change', function () {
            document.querySelector('input[name="gender"]').setCustomValidity('');
        });
    });
};

const setupFormSubmit = () => {
    const formElement = document.getElementById('messageForm');

    if (!formElement) return;

    formElement.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = document.getElementById('inputName').value;
        const dob = document.getElementById('inputDOB').value;
        let message = document.getElementById('inputMessage').value;
        const genderElement = document.querySelector('input[name="gender"]:checked');
        const gender = genderElement ? genderElement.value : null;

        const MAX_MESSAGE_LENGTH = 200;

        if (message.length > MAX_MESSAGE_LENGTH) {
            alert(`🚫 Submission Failed! Your message exceeds the maximum limit of ${MAX_MESSAGE_LENGTH} characters. Please shorten your message.`);
            return;
        }

        if (!name.trim() || !dob.trim() || !message.trim() || !gender) {
            alert("⚠️ All form fields are required!");
            return;
        }

        document.getElementById('outputName').textContent = name;
        document.getElementById('outputDOB').textContent = dob;
        document.getElementById('outputGender').textContent = gender;
        document.getElementById('outputMessage').textContent = message;

        this.reset();
        document.getElementById('charCount').textContent = '0 / 200';
        alert("✅ Message successfully submitted!");
    });
};

const setupActiveLinkObserver = () => {
    const sections = document.querySelectorAll('#home-content, #about-me, #portfolio-section, #contact-form');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('header');

    if (!header) return;

    const observerOptions = {
        root: null,
        rootMargin: `-${header.offsetHeight + 1}px 0px 0px 0px`,
        threshold: 0.1
    };

    const observerCallback = (entries) => {
        navLinks.forEach(link => {
            link.classList.remove('active-blue', 'active-red');
        });

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                const currentLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

                if (currentLink) {
                    const activeClass = (sectionId === 'contact-form') ? 'active-red' : 'active-blue';
                    currentLink.classList.add(activeClass);
                }
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(section => observer.observe(section));
};

document.addEventListener('DOMContentLoaded', () => {

    setWelcomeMessage();
    updateCurrentTime();
    setupFormSubmit();
    setupLiveValidation();
    setupCharCounter();
    setupActiveLinkObserver();

});