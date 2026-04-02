/////////////// LOGIC FOR SWITCHING BETWEEN THE TWO STLES ///////////////////

// get link that will control which css file is being used to display on website
const stylesheetLink = document.getElementById("site_theme");

//get toggle switch from nav bar
const styleToggleCheckbox = document.getElementById("styleToggle");

//check if user has selected the style or if it is default
const savedStyle = localStorage.getItem("selectedStyle");

//if previously toggled and the stylesheet is there then
if (savedStyle && stylesheetLink) {
    stylesheetLink.href = savedStyle; //apply the stylesheet 

    // checked = styles2.css , unchecked = styles.css
    styleToggleCheckbox.checked = (savedStyle === "styles2.css"); //set toggle swith buttom position 
}

//listener even to monitor whenever the toggle switch is changed 
styleToggleCheckbox.addEventListener("change", function()
    {
        //if toggle switch is chcked then use the second style
        if (styleToggleCheckbox.checked) {
            stylesheetLink.href = "styles2.css"
        
            localStorage.setItem("selectedStyle", "styles2.css"); //save as the current style 
        } 
        
        //otherwiswe we use the first style
        else {
            stylesheetLink.href = "styles1.css";

            localStorage.setItem("selectedStyle", "styles1.css");//save as the current style
        }
    }
);