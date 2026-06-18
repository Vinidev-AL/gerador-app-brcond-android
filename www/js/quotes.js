function Pasted(event) {
    var e = event.target;
    e.Pasted = true;
    return true;
}
function verifica_pliques(e) {
    if (e.charCode == 39 || e.charCode == 34) {
        e.cancel = true;
        e.preventDefault();
        e.target.value = e.target.value.replace(/\'/g, "`");
        e.target.value = e.target.value.replace(/"/g, "``");
        return false;
    }
}
function Inputed(event) {
    if (event.target.Pasted != undefined && event.target.Pasted == true) {

        event.target.value = event.target.value.replace(/\'/g, "`");
        event.target.value = event.target.value.replace(/"/g, "``");
        event.target.Pasted = false;
    }
}
window.addEventListener('keypress', verifica_pliques, false);
window.addEventListener('paste', Pasted, false);
window.addEventListener('input', Inputed, false);
