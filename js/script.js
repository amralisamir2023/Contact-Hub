/* dah el script el asasy bta3 el site elly bey-shaghal kol 7aga */

import { getMyContacts, addNewOne, updateOne, deleteOne, saveMyContacts } from './storage.js';
import { drawContacts, drawSideLists, clearMyForm, fillMyForm } from './ui.js';

let myContactsList = [];

function startApp() {
    myContactsList = getMyContacts();
    refreshAll();
    shaghalElEvents();
}

function refreshAll(dataToShow = myContactsList) {
    drawContacts(dataToShow);
    drawSideLists(myContactsList);
}

function shaghalElEvents() {
    const form = document.getElementById('contactForm');
    const search = document.getElementById('searchInput');
    const addBtn = document.getElementById('addBtn');
    
    /* lama ndoos save fe el modal */
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        saveHaga();
    });

    search.addEventListener('input', function(e) {
        let text = e.target.value.toLowerCase();
        
        let filtered = [];
        for (let i = 0; i < myContactsList.length; i++) {
            let p = myContactsList[i];
            if (p.name.toLowerCase().includes(text) || p.phone.includes(text) || p.email.toLowerCase().includes(text)) {
                filtered.push(p);
            }
        }
        
        refreshAll(filtered);
    });

    addBtn.addEventListener('click', function() {
        clearMyForm();
    });

    document.getElementById('contactsGrid').addEventListener('click', function(e) {
        let btn = e.target.closest('button');
        if (btn == null) return;

        let id = btn.getAttribute('data-id');
        
        let contact = null;
        for (let i = 0; i < myContactsList.length; i++) {
            if (myContactsList[i].id == id) {
                contact = myContactsList[i];
            }
        }

        if (btn.classList.contains('btn-del')) {
            emsa7(id, contact.name);
        } else if (btn.classList.contains('btn-edit')) {
            e3del(contact);
        } else if (btn.classList.contains('btn-fav')) {
            toggleStatus(id, 'isFavorite');
        } else if (btn.classList.contains('btn-emer')) {
            toggleStatus(id, 'isEmergency');
        }
    });
}

function saveHaga() {
    let id = document.getElementById('contactId').value;
    
    let newInfo = {
        id: id || Date.now().toString(),
        name: document.getElementById('contactName').value,
        phone: document.getElementById('contactPhone').value,
        email: document.getElementById('contactEmail').value,
        address: document.getElementById('contactAddress').value,
        category: document.getElementById('contactCategory').value,
        isFavorite: document.getElementById('contactIsFavorite').checked,
        isEmergency: document.getElementById('contactIsEmergency').checked
    };

    if (id != "") {
        myContactsList = updateOne(newInfo);
        Swal.fire("Tamam", "Contact et-3adel!", "success");
    } else {
        myContactsList = addNewOne(newInfo);
        Swal.fire("Mabrouk", "Contact et-zaf gded!", "success");
    }

    let myModal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
    myModal.hide();

    refreshAll();
}

/* function el mase7 m3aha swal confirm */
function emsa7(id, name) {
    Swal.fire({
        title: 'Enta mot-aked?',
        text: "Hay-emsa7 " + name + " khales!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ah, emsa7!',
        cancelButtonText: 'La2, khaleeh'
    }).then((result) => {
        if (result.isConfirmed) {
            myContactsList = deleteOne(id);
            refreshAll();
            Swal.fire("Done", "Et-masa7 khalas", "success");
        }
    });
}

function e3del(contact) {
    fillMyForm(contact);
    let modalEl = new bootstrap.Modal(document.getElementById('contactModal'));
    modalEl.show();
}

function toggleStatus(id, key) {
    for (let i = 0; i < myContactsList.length; i++) {
        if (myContactsList[i].id == id) {
            myContactsList[i][key] = !myContactsList[i][key];
        }
    }
    saveMyContacts(myContactsList);
    refreshAll();
}

document.addEventListener('DOMContentLoaded', startApp);
