// --- START: JSON File Credentials ---
const USERS = [
  { username: 'editor', password: 'password123', name: 'Editor Account' },
  { username: 'guest', password: 'news', name: 'Guest User' },
];
// --- END: JSON File Credentials ---

/**
 * Attempts to log in a user against the predefined USERS array.
 * @param {string} username
 * @param {string} password
 * @returns {object|null}
 */
export const loginUser = (username, password) => {
  const user = USERS.find(
    user => user.username === username && user.password === password
  );
  return user || null;
};
