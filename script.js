// ======================
// Contact Book Class
// ======================
class ContactBook {
  constructor() {
    this.contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    this.editingId = null;
  }

  // Save to Local Storage
  saveToStorage() {
    localStorage.setItem('contacts', JSON.stringify(this.contacts));
  }

  // Add new contact
  addContact(name, phone, email) {
    const newContact = {
      id: Date.now().toString(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim()
    };
    this.contacts.push(newContact);
    this.saveToStorage();
    return newContact;
  }

  // Update existing contact
  updateContact(id, name, phone, email) {
    const index = this.contacts.findIndex(c => c.id === id);
    if (index !== -1) {
      this.contacts[index] = {
        id,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim()
      };
      this.saveToStorage();
      return true;
    }
    return false;
  }

  // Delete contact
  deleteContact(id) {
    this.contacts = this.contacts.filter(c => c.id !== id);
    this.saveToStorage();
  }

  // Search contacts by name
  searchContacts(query) {
    const lowerQuery = query.toLowerCase().trim();
    if (!lowerQuery) return this.contacts;

    return this.contacts.filter(contact =>
      contact.name.toLowerCase().includes(lowerQuery)
    );
  }

  // Get all contacts
  getAllContacts() {
    return this.contacts;
  }
}

// ======================
// Validation Helpers
// ======================
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  // Accepts numbers, spaces, +, -, () and must have at least 7 digits
  const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
  return /^\d{7,15}$/.test(cleaned);
}

// ======================
// App Logic
// ======================
const book = new ContactBook();

const form = document.getElementById('contactForm');
const fullNameInput = document.getElementById('fullName');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const contactIdInput = document.getElementById('contactId');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const searchInput = document.getElementById('searchInput');
const contactsList = document.getElementById('contactsList');
const contactCount = document.getElementById('contactCount');

// Render contacts
function renderContacts(contactsToShow = null) {
  const contacts = contactsToShow || book.getAllContacts();
  contactCount.textContent = contacts.length;

  if (contacts.length === 0) {
    contactsList.innerHTML = `<div class="empty-state">No contacts found. Add your first contact above!</div>`;
    return;
  }

  let html = '';
  // Using a loop as required
  for (let i = 0; i < contacts.length; i++) {
    const c = contacts[i];
    html += `
      <div class="contact-card">
        <div class="contact-info">
          <h3>${c.name}</h3>
          <p> ${c.phone}</p>
          <p> ${c.email}</p>
        </div>
        <div class="contact-actions">
          <button class="edit-btn" onclick="startEdit('${c.id}')">Edit</button>
          <button class="delete-btn" onclick="deleteContact('${c.id}')">Delete</button>
        </div>
      </div>
    `;
  }
  contactsList.innerHTML = html;
}

// Form submit (Add or Update)
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = fullNameInput.value;
  const phone = phoneInput.value;
  const email = emailInput.value;

  // Validation
  if (!name.trim()) {
    alert('Full Name is required');
    return;
  }
  if (!isValidPhone(phone)) {
    alert('Please enter a valid phone number (7–15 digits)');
    return;
  }
  if (!isValidEmail(email)) {
    alert('Please enter a valid email address');
    return;
  }

  if (book.editingId) {
    // Update mode
    book.updateContact(book.editingId, name, phone, email);
    resetForm();
  } else {
    // Add mode
    book.addContact(name, phone, email);
  }

  form.reset();
  renderContacts();
});

// Start editing a contact
function startEdit(id) {
  const contact = book.getAllContacts().find(c => c.id === id);
  if (!contact) return;

  book.editingId = id;
  fullNameInput.value = contact.name;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;

  formTitle.textContent = 'Edit Contact';
  submitBtn.textContent = 'Update Contact';
  cancelBtn.classList.remove('hidden');

  // Scroll to form
  form.scrollIntoView({ behavior: 'smooth' });
}

// Cancel edit
cancelBtn.addEventListener('click', resetForm);

function resetForm() {
  book.editingId = null;
  form.reset();
  formTitle.textContent = 'Add New Contact';
  submitBtn.textContent = 'Add Contact';
  cancelBtn.classList.add('hidden');
}

// Delete contact
function deleteContact(id) {
  if (confirm('Are you sure you want to delete this contact?')) {
    book.deleteContact(id);
    renderContacts();
    if (book.editingId === id) resetForm();
  }
}

// Search
searchInput.addEventListener('input', function () {
  const results = book.searchContacts(this.value);
  renderContacts(results);
});

// Initial render
renderContacts();