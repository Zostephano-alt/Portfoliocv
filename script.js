
// Mampiseho ny CV
function afficherCV() {

    document.getElementById("portfolio").style.display = "none";

    document.getElementById("pageCV").style.display = "block";

    window.scrollTo(0, 0);
}


// Miverina any amin'ny portfolio
function retourPortfolio() {

    document.getElementById("pageCV").style.display = "none";

    document.getElementById("portfolio").style.display = "block";

    window.scrollTo(0, 0);
}


// Telecharger le CV en PDF
function telechargerCV() {

    window.print();

}
