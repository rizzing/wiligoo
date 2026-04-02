function toggleFAQ(id) {
    let dropdown = document.getElementById(id);
    if(dropdown.classList.contains('opened')){
        dropdown.classList.remove("opened");
    }else{
        dropdown.classList.add("opened");
    }
}

