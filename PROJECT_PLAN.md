# Project Plan – Contact Book

## 1. Requirements

1. Users must be able to add a new contact with Full Name, Phone Number and Email Address.
2. Users must be able to view all saved contacts in a clear and organised list.
3. Users must be able to edit the information of any existing contact.
4. Users must be able to delete contacts.
5. Users must be able to search contacts by name.
6. All contacts must be saved permanently using Local Storage so data is not lost after refresh.
7. Phone number and email fields must be validated before saving.

## 2. Classes and Functions Needed

### Class
- **ContactBook**
  - `constructor()`
  - `saveToStorage()`
  - `addContact(name, phone, email)`
  - `updateContact(id, name, phone, email)`
  - `deleteContact(id)`
  - `searchContacts(query)`
  - `getAllContacts()`

### Helper Functions
- `isValidEmail(email)`
- `isValidPhone(phone)`
- `renderContacts()`
- `startEdit(id)`
- `resetForm()`
- `deleteContact(id)`

## 3. Expected Input and Output

| Feature          | Input                          | Output                                      |
|------------------|--------------------------------|---------------------------------------------|
| Add Contact      | Name, Phone, Email             | New contact appears in the list             |
| Display Contacts | None                           | All contacts shown as cards                 |
| Edit Contact     | Updated Name / Phone / Email   | Contact details are updated                 |
| Delete Contact   | Click Delete + Confirm         | Contact is removed from list and storage    |
| Search           | Text typed in search box       | Only matching contacts are displayed        |
| Validation       | Invalid phone or email         | Alert message shown, contact is not saved   |