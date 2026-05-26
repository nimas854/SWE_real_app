// src/storage/contactStorage.js
// ─────────────────────────────────────────────────────────────
// All AsyncStorage operations for contacts.
// AsyncStorage is a key-value store that persists data on device
// even after the app is closed and reopened.
// ─────────────────────────────────────────────────────────────

import AsyncStorage from '@react-native-async-storage/async-storage';

const CONTACTS_KEY = '@contactvault_contacts';

/**
 * Load all contacts from AsyncStorage.
 * Returns an array (empty array if none saved yet).
 */
export const loadContacts = async () => {
  try {
    const json = await AsyncStorage.getItem(CONTACTS_KEY);
    return json != null ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Error loading contacts:', error);
    return [];
  }
};

/**
 * Save the full contacts array to AsyncStorage.
 * Overwrites whatever was there before.
 */
export const saveContacts = async (contacts) => {
  try {
    const json = JSON.stringify(contacts);
    await AsyncStorage.setItem(CONTACTS_KEY, json);
  } catch (error) {
    console.error('Error saving contacts:', error);
  }
};

/**
 * Add a single new contact.
 * Gives it a unique ID based on timestamp.
 */
export const addContact = async (contact) => {
  const contacts = await loadContacts();
  const newContact = {
    ...contact,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    isFavorite: false,
  };
  const updated = [...contacts, newContact];
  await saveContacts(updated);
  return newContact;
};

/**
 * Update an existing contact by its id.
 */
export const updateContact = async (updatedContact) => {
  const contacts = await loadContacts();
  const updated = contacts.map((c) =>
    c.id === updatedContact.id ? { ...c, ...updatedContact } : c
  );
  await saveContacts(updated);
};

/**
 * Delete a contact by its id.
 */
export const deleteContact = async (id) => {
  const contacts = await loadContacts();
  const updated = contacts.filter((c) => c.id !== id);
  await saveContacts(updated);
};

/**
 * Toggle the favorite status of a contact.
 */
export const toggleFavorite = async (id) => {
  const contacts = await loadContacts();
  const updated = contacts.map((c) =>
    c.id === id ? { ...c, isFavorite: !c.isFavorite } : c
  );
  await saveContacts(updated);
  return updated;
};
