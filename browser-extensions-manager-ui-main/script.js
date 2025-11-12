// ======================
// JSON
// ======================
const extensions = [
    {
        Logo_src:"assets/images/logo-devlens.svg",
        header:"DevLens",
        description:"Quickly inspect page layouts and visualize element boundaries.",
        isActive:true,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-style-spy.svg",
        header:"StyleSpy",
        description:"instantly analyze and copy CSS from any webpage element.",
        isActive:true,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-speed-boost.svg",
        header:"SpeedBoost",
        description:"Optimizes browser resource usage to accelerate page loading.",
        isActive:true,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-json-wizard.svg",
        header:"JSONWizard",
        description:"Formats, validates, and prettifies SON responses in-browser.",
        isActive:true,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-tab-master-pro.svg",
        header:"TabMaster Pro",
        description:"Organizes browser tabs into groups and sessions.",
        isActive:true,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-viewport-buddy.svg",
        header:"ViewportBuddy",
        description:"Simulates various screen resolutions directly within the browser.",
        isActive:true,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-markup-notes.svg",
        header:"Markup Notes",
        description:"Enables annotation and notes directly onto webpages for collaborative debugging.",
        isActive:true,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-grid-guides.svg",
        header:"GridGuides",
        description:"Overlay customizable grids and alignment guides on any webpage.",
        isActive:false,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-palette-picker.svg",
        header:"Palette Picker",
        description:"Instantly extracts color palettes from any webpage.",
        isActive:true,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-link-checker.svg",
        header:"LinkChecker",
        description:"Scans and highlights broken links on any page.",
        isActive:false,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-dom-snapshot.svg",
        header:"DOM Snapshot",
        description:"Capture and export DOM structures quickly.",
        isActive:true,
        isRemoved:false
    },
    {
        Logo_src:"assets/images/logo-console-plus.svg",
        header:"ConsolePlus",
        description:"Enhanced developer console with advanced filtering and logging.",
        isActive:true,
        isRemoved:false
    }
];
// ======================
// INITIAL LOAD OF CARDS
// ======================
const initialLoad = () =>{
    showAll.focus()
    showAll.click()
    filter(forToggle.sortMode)
}
document.addEventListener('DOMContentLoaded',initialLoad);
// ======================
// SORTING MODE FUNCTION
// ======================
const onLoad = (sort) =>{
    forToggle.sortMode =  sort.toUpperCase();
    filter(forToggle.sortMode)
};
// ======================
// CARD FILTER FUNCTION
// ======================
const filter = (mode) =>{
    const extensionActive = extensions.filter(active => {
        return !active.isRemoved  && active.isActive
    });
    const extensionInactive = extensions.filter(inactive => {
        return !inactive.isRemoved  && !inactive.isActive
    });
    const extensionAll = extensions.filter(extension => {
        return !extension.isRemoved;
    });
    if(mode == "ALL"){
        forToggle.isShow = "ALL"
        cardLoad(extensionAll)
    }
    else if(mode == "ACTIVE"){
        forToggle.isShow = "ACTIVE"
        cardLoad(extensionActive)
    }
    else{
        forToggle.isShow = "INACTIVE"
        cardLoad(extensionInactive)
    }
};
// ======================
// CARD LOAD LAYOUT
// ======================
const cardContainer = document.querySelector('.extension-panel');
const cardLayout = (cardNum) =>{
    cardNum<3 ? cardContainer.classList.add('few-cards') :cardContainer.classList.remove('few-cards');
}
// ======================
// CARD LOAD FUNCTION
// ======================
const cardLoad = (loadThis) => {
    cardContainer.innerHTML = "";
    cardLayout(loadThis.length);
    loadThis.forEach(extension =>{
        cardContainer.innerHTML += `
        <div class="card flex column inBetween">
            <div class="extension-details flex centerY">
            <div class="extension-logo-container">
                <img src="${extension.Logo_src}" alt="" class="extension-logo">
            </div>
            <div class="extension-description-container flex column">
                <h5 class="subheader">${extension.header}</h5>
                <div class="text">${extension.description}</div>
            </div>
            </div>
            <div class="extension-control flex inBetween centerY">
            <button class="remove" data-id="${extension.header}">Remove</button>
            <label class="toggle-switch">
                <input class="toggle" id="trigger" type="checkbox" data-id="${extension.header}" ${extension.isActive? "checked" : ""}>
                <span class="slider"></span>
            </label>
            </div>
        </div>
        `
    })
};
// ======================
// CARD BUTTONS FUNCTION
// ======================
cardContainer.addEventListener('click', (e) =>{
    const id = e.target.dataset.id;
    if(e.target.classList.contains('toggle')){
        extensions.some(extension =>{
            if(extension.header == id)extension.isActive = !extension.isActive   
        })
        filter(forToggle.isShow)
    }else if(e.target.classList.contains('remove')){
        extensions.forEach(extension =>{
            if(extension.header == id) extension.isRemoved = !extension.isRemoved
        })
        filter(forToggle.isShow)
    }
});
// ======================
// LIGHT / DARK THEME
// ======================
const icon = document.querySelector('.icon');
const themeIcon = document.querySelector('.icon-container');
const forToggle ={
    isDark: true,
    sortMode:'ALL'
};
const theme = () =>{
    forToggle.isDark = !forToggle.isDark;
    icon.src = forToggle.isDark ? 'assets/images/icon-sun.svg' : '/assets/images/icon-moon.svg';
    const body  = document.body
    body.classList.toggle('light');
};
themeIcon.addEventListener('click', theme);
// ======================
// FILTER BUTTON ANIMATION
// ======================
const filterBtns = document.querySelectorAll('.toggle-button');
Array.from(filterBtns).forEach(btn =>{
    btn.addEventListener('click',function(){
        Array.from(filterBtns).some(btn=>{
            const isActive = btn == document.activeElement;
            const setTextColor = isActive ? "var(--focus-filter-text)" : "var(--color-subheader)";
            const setBgColor = isActive ? "var(--focus-filter-bg)" : "var(--bg-filter-button)";
            btn.style.setProperty('color', setTextColor, 'important');
            btn.style.setProperty('background-color', setBgColor, 'important');
        })
    })
});
// ======================
// SORT MODE BUTTONS
// ======================
const showAll = document.querySelector('#all');
const showActive = document.querySelector('#active');
const showInactive = document.querySelector('#inactive');
showAll.addEventListener('click',(e) =>onLoad(e.target.textContent));
showActive.addEventListener('click',(e) =>onLoad(e.target.textContent));
showInactive.addEventListener('click',(e) =>onLoad(e.target.textContent));