import React, { useReducer, useState } from "react";

const ContactApp = () => {
  const initialState = [];

  const reducer = (state, action) => {
    switch (action.type) {
      case "add":
        return [...state, action.payload];

      case "edit":
        return state.map((contact) =>
          contact.id === action.payload.id
            ? { ...contact, ...action.payload }
            : contact
        );

      case "delete":
        return state.filter((contact) => contact.id !== action.payload);

      case "toggleFavorite":
        return state.map((contact) =>
          contact.id === action.payload
            ? { ...contact, favorite: !contact.favorite }
            : contact
        );

      default:
        return state;
    }
  };

  const [contacts, dispatch] = useReducer(reducer, initialState);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone) return;

    if (editingId) {
      dispatch({
        type: "edit",
        payload: { id: editingId, ...form },
      });
      setEditingId(null);
    } else {
      dispatch({
        type: "add",
        payload: {
          id: Date.now(),
          ...form,
          favorite: false,
        },
      });
    }

    setForm({ name: "", email: "", phone: "" });
  };

  const handleEdit = (contact) => {
    setForm({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
    });
    setEditingId(contact.id);
  };

  return (
    <div style={{ width: "400px", margin: "40px auto" }}>
      <h2>Contact Manager</h2>

      
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          {editingId ? "Update Contact" : "Add Contact"}
        </button>
      </form>

      <hr />

      
      {contacts.map((contact) => (
        <div
          key={contact.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
            background: contact.favorite ? "#fff7cc" : "white",
          }}
        >
          <h4>
            {contact.name} {contact.favorite && "⭐"}
          </h4>

          <p>{contact.email}</p>
          <p>{contact.phone}</p>

          <button onClick={() => handleEdit(contact)}>Edit</button>

          <button
            onClick={() =>
              dispatch({ type: "delete", payload: contact.id })
            }
          >
            Delete
          </button>

          <button
            onClick={() =>
              dispatch({ type: "toggleFavorite", payload: contact.id })
            }
          >
            Toggle Favorite
          </button>
        </div>
      ))}
    </div>
  );
};

export default ContactApp;