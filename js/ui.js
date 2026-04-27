
const grid = document.getElementById('contactsGrid');
const favBox = document.getElementById('favoritesList');
const emerBox = document.getElementById('emergencyList');

function getInitials(name) {
    let parts = name.split(' ');
    let initials = "";
    if (parts[0]) initials += parts[0][0];
    if (parts[1]) initials += parts[1][0];
    return initials.toUpperCase();
}

function pickColor(name) {
    let colors = ['#6366f1', '#a855f7', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];
    let num = name.length % colors.length;
    return colors[num];
}

/* de el function elly bet7ot kol el contacts */
export function drawContacts(list) {
    grid.innerHTML = "";
    
    if (list.length == 0) {
        document.getElementById('noResults').classList.remove('d-none');
    } else {
        document.getElementById('noResults').classList.add('d-none');
    }

    for (let i = 0; i < list.length; i++) {
        let person = list[i];
        let initials = getInitials(person.name);
        let color = pickColor(person.name);
        
        let card = `
            <div class="col-md-6">
                <div class="contact-item-card">
                    <div class="d-flex">
                        <div class="user-avatar" style="background: ${color}">
                            ${initials}
                            ${person.isEmergency ? '<div class="mini-badge emergency-heart"><i class="fas fa-heart"></i></div>' : ''}
                            ${person.isFavorite ? '<div class="mini-badge fav-star"><i class="fas fa-star"></i></div>' : ''}
                        </div>
                        <div>
                            <h4 style="margin: 0; font-weight: bold;">${person.name}</h4>
                            <div style="font-size: 13px; color: gray;">
                                <i class="fas fa-phone"></i> ${person.phone}
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-3">
                        <p style="font-size: 12px; margin: 2px 0;"><i class="fas fa-envelope"></i> ${person.email}</p>
                        <p style="font-size: 12px; margin: 2px 0;"><i class="fas fa-map-marker-alt"></i> ${person.address}</p>
                        <div class="mt-2">
                            <span class="category-tag ${person.category.toLowerCase()}-tag">${person.category}</span>
                        </div>
                    </div>
                    
                    <hr>
                    
                    <div class="d-flex justify-content-between">
                        <div>
                            <a href="tel:${person.phone}" class="action-icon-btn d-inline-flex align-items-center justify-content-center text-decoration-none">
                                <i class="fas fa-phone"></i>
                            </a>
                            <a href="mailto:${person.email}" class="action-icon-btn d-inline-flex align-items-center justify-content-center text-decoration-none">
                                <i class="fas fa-envelope"></i>
                            </a>
                        </div>
                        <div>
                            <button class="action-icon-btn btn-fav" data-id="${person.id}">
                                <i class="${person.isFavorite ? 'fas' : 'far'} fa-star"></i>
                            </button>
                            <button class="action-icon-btn btn-emer" data-id="${person.id}">
                                <i class="fas fa-heartbeat"></i>
                            </button>
                            <button class="action-icon-btn btn-edit" data-id="${person.id}">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-icon-btn delete-red btn-del" data-id="${person.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    }
    
    updateNumbers(list);
}

/* bet7ot el side lists (fav w emergency) */
export function drawSideLists(all) {
    favBox.innerHTML = "";
    emerBox.innerHTML = "";
    
    for (let i = 0; i < all.length; i++) {
        let p = all[i];
        
        if (p.isFavorite) {
            favBox.innerHTML += `
                <div class="side-item-row">
                    <div style="width: 30px; height: 30px; border-radius: 50%; background: #ddd; margin-right: 10px; display: flex; align-items: center; justify-content: center; font-size: 10px;">${getInitials(p.name)}</div>
                    <div class="flex-grow-1" style="font-size: 13px;"><b>${p.name}</b></div>
                    <a href="tel:${p.phone}" style="color: orange;"><i class="fas fa-phone"></i></a>
                </div>
            `;
        }
        
        if (p.isEmergency) {
            emerBox.innerHTML += `
                <div class="side-item-row">
                    <div style="width: 30px; height: 30px; border-radius: 50%; background: #ddd; margin-right: 10px; display: flex; align-items: center; justify-content: center; font-size: 10px;">${getInitials(p.name)}</div>
                    <div class="flex-grow-1" style="font-size: 13px;"><b>${p.name}</b></div>
                    <a href="tel:${p.phone}" style="color: red;"><i class="fas fa-phone"></i></a>
                </div>
            `;
        }
    }
}

function updateNumbers(contacts) {
    let total = contacts.length;
    let favs = 0;
    let emers = 0;
    
    for (let i = 0; i < contacts.length; i++) {
        if (contacts[i].isFavorite) favs++;
        if (contacts[i].isEmergency) emers++;
    }
    
    document.getElementById('totalCount').innerText = total;
    document.getElementById('favCount').innerText = favs;
    document.getElementById('emergencyCount').innerText = emers;
    document.getElementById('contactsLabel').innerText = total;
}

export function clearMyForm() {
    document.getElementById('contactForm').reset();
    document.getElementById('contactId').value = "";
    document.getElementById('contactModalLabel').innerText = "Add New Contact";
}

export function fillMyForm(person) {
    document.getElementById('contactId').value = person.id;
    document.getElementById('contactName').value = person.name;
    document.getElementById('contactPhone').value = person.phone;
    document.getElementById('contactEmail').value = person.email;
    document.getElementById('contactAddress').value = person.address;
    document.getElementById('contactCategory').value = person.category;
    document.getElementById('contactIsFavorite').checked = person.isFavorite;
    document.getElementById('contactIsEmergency').checked = person.isEmergency;
    
    document.getElementById('contactModalLabel').innerText = "Edit Contact";
}
