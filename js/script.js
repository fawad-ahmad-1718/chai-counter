let chaiCount = 0;

function updateCounter() {
    document.getElementById("counter").innerText = chaiCount;
}

function addChai() {
    chaiCount++;
    updateCounter();
}

function removeChai() {

    if (chaiCount > 0) {
        chaiCount--;
        updateCounter();
    }

}