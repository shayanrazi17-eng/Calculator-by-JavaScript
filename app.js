var getInp = document.getElementById('inp');

function btnClick(e) {
    getInp.value += e
}


function equalValues() {
    getInp.value = eval(getInp.value)
}


function clrall() {
    getInp.value = ''
}

function clr(){
    getInp.value = getInp.value.slice(0, -1)
}