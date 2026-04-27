/* hena bakhaly el data fel storage bta3 el browser */
const myKey = 'contacthub_contacts';

const startData = [
    {
        id: '1',
        name: 'Morgan Cunningham',
        phone: '+201004471927',
        email: 'mofajo@mailinator.com',
        address: 'Voluptatem voluptas',
        category: 'Work',
        isFavorite: false,
        isEmergency: true
    },
    {
        id: '2',
        name: 'Griffin Wilkerson',
        phone: '01251518484',
        email: 'nege@mailinator.com',
        address: 'Optio nihil ut moll',
        category: 'Friends',
        isFavorite: true,
        isEmergency: false
    },
    {
        id: '3',
        name: 'Phelan Ford',
        phone: '01025848965',
        email: 'tipugevozo@mailinator.com',
        address: 'Odio omnis rerum rer',
        category: 'School',
        isFavorite: true,
        isEmergency: true
    },
    {
        id: '4',
        name: 'Amr Ali Samir',
        phone: '01012345678',
        email: 'amr@example.com',
        address: 'Cairo, Egypt',
        category: 'Personal',
        isFavorite: false,
        isEmergency: false
    },
    {
        id: '5',
        name: 'Sarah Johnson',
        phone: '01198765432',
        email: 'sarah.j@workmail.com',
        address: 'New York, USA',
        category: 'Work',
        isFavorite: true,
        isEmergency: false
    }
];

/* de function betgeb el contacts mn el local storage */
export function getMyContacts() {
    let data = localStorage.getItem(myKey);
    
    if (data == null) {
        saveMyContacts(startData);
        return startData;
    }
    
    return JSON.parse(data);
}

export function saveMyContacts(contactsArray) {
    localStorage.setItem(myKey, JSON.stringify(contactsArray));
}

/* de btzawwd contact gded */
export function addNewOne(newContact) {
    let all = getMyContacts();
    all.push(newContact);
    saveMyContacts(all);
    return all;
}

export function deleteOne(id) {
    let all = getMyContacts();
    let filtered = [];
    
    for (let i = 0; i < all.length; i++) {
        if (all[i].id != id) {
            filtered.push(all[i]);
        }
    }
    
    saveMyContacts(filtered);
    return filtered;
}

export function updateOne(edited) {
    let all = getMyContacts();
    for (let i = 0; i < all.length; i++) {
        if (all[i].id == edited.id) {
            all[i] = edited;
        }
    }
    saveMyContacts(all);
    return all;
}
