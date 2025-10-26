import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // State for contacts
  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Simulated REST API (in-memory)
  const fakeFetch = (data, method) =>
    new Promise((resolve) => {
      console.log(`[${method}] Simulating REST request...`);
      setTimeout(() => resolve(data), 400);
    });

  // Handle input change
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  // CREATE contact
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    const newContact = { id: Date.now(), ...formData };
    const added = await fakeFetch(newContact, "POST");
    setContacts((prev) => [...prev, added]);
    setFormData({ name: "", email: "", phone: "" });
  };

  // READ & render contacts (initial sample)
  useEffect(() => {
    const loadSample = async () => {
      const sample = [
        { id: 1, name: "Alice Johnson", email: "alice@mail.com", phone: "555-1234" },
        { id: 2, name: "Bob Smith", email: "bob@mail.com", phone: "555-5678" },
      ];
      const fetched = await fakeFetch(sample, "GET");
      setContacts(fetched);
    };
    loadSample();
  }, []);

  // UPDATE contact
  const handleEdit = async (id) => {
    const contact = contacts.find((c) => c.id === id);
    if (!contact) return;

    const newName = window.prompt("Edit Name:", contact.name);
    const newEmail = window.prompt("Edit Email:", contact.email);
    const newPhone = window.prompt("Edit Phone:", contact.phone);

    if (newName && newEmail && newPhone) {
      const updated = { ...contact, name: newName, email: newEmail, phone: newPhone };
      await fakeFetch(updated, "PUT");
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? updated : c))
      );
    }
  };

  // DELETE contact
  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this contact?");
    if (!confirmed) return;

    await fakeFetch({}, "DELETE");
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="App">
      <header>
        <h1>RESTful Contact Management</h1>
        <p>Manage your contacts with simulated RESTful operations.</p>
      </header>

      <main>
        <section id="add-contact">
          <h2>Add Contact</h2>
          <form id="contactForm" onSubmit={handleSubmit}>
            <input
              type="text"
              id="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              id="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              id="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <button type="submit">Add Contact</button>
          </form>
        </section>

        <section id="contacts-list">
          <h2>Contact List</h2>
          <ul id="contactContainer">
            {contacts.length === 0 ? (
              <li>No contacts yet.</li>
            ) : (
              contacts.map((contact) => (
                <li key={contact.id}>
                  <div className="info">
                    <strong>{contact.name}</strong>
                    <br />
                    <small>{contact.email}</small>
                    <br />
                    <small>{contact.phone}</small>
                  </div>
                  <div className="actions">
                    <button onClick={() => handleEdit(contact.id)}>Edit</button>
                    <button onClick={() => handleDelete(contact.id)}>Delete</button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </section>
      </main>

      <footer>
        <p>© 2025 RESTful Contact Management</p>
      </footer>
    </div>
  );
}

export default App;
