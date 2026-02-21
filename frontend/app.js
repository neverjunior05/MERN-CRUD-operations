const API_BASE = 'http://localhost:1000/api';

console.log('✅ App.js started. API_BASE:', API_BASE);

// Get DOM elements
const form = document.getElementById('user-form');
const usersBody = document.getElementById('users-body');
const messageEl = document.getElementById('message');
const refreshBtn = document.getElementById('refresh');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');

// Load and display users
async function loadUsers() {
  console.log('Loading users...');
  try {
    const response = await fetch(`${API_BASE}/users`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    const users = await response.json();
    console.log('Users loaded:', users);
    
    usersBody.innerHTML = '';
    
    if (!users || users.length === 0) {
      usersBody.innerHTML = '<tr><td colspan="4">No users found</td></tr>';
      return;
    }
    
    users.forEach(user => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${escapeHtml(user.name)}</td>
        <td>${escapeHtml(user.email)}</td>
        <td>${escapeHtml(user.address)}</td>
        <td>
          <button class="btn" onclick="editUser('${user._id}')">Edit</button>
          <button class="btn" onclick="deleteUser('${user._id}')">Delete</button>
        </td>
      `;
      usersBody.appendChild(row);
    });
  } catch (error) {
    console.error('Error loading users:', error);
    usersBody.innerHTML = `<tr><td colspan="4" style="color: red;">Error: ${error.message}</td></tr>`;
  }
}

// HTML escape
function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}

// Show message
function showMessage(text, type = 'info') {
  messageEl.hidden = false;
  messageEl.textContent = text;
  messageEl.style.background = type === 'error' ? 'rgba(255, 60, 60, 0.15)' : 'rgba(34, 197, 94, 0.15)';
  messageEl.style.color = type === 'error' ? '#ff6b6b' : '#22c55e';
  setTimeout(() => { messageEl.hidden = true; }, 4000);
}

// Create/Update user
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  
  const userId = document.getElementById('user-id').value;
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const address = document.getElementById('address').value.trim();
  
  if (!name || !email || !address) {
    showMessage('All fields are required', 'error');
    return;
  }
  
  const payload = { name, email, address };
  const isUpdate = !!userId;
  
  try {
    const method = isUpdate ? 'PUT' : 'POST';
    const url = isUpdate ? `${API_BASE}/user/${userId}` : `${API_BASE}/user`;
    
    console.log(`${isUpdate ? 'Updating' : 'Creating'} user...`, payload);
    
    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }
    
    const result = await response.json();
    console.log('Success:', result);
    
    showMessage(isUpdate ? `Updated ${result.name}` : `Created ${result.name}`, 'success');
    resetForm();
    loadUsers();
  } catch (error) {
    console.error('Error:', error);
    showMessage(`Error: ${error.message}`, 'error');
  }
});

// Edit user
async function editUser(userId) {
  console.log('Editing user:', userId);
  try {
    const response = await fetch(`${API_BASE}/user/${userId}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    const user = await response.json();
    console.log('User data:', user);
    
    document.getElementById('user-id').value = user._id;
    document.getElementById('name').value = user.name;
    document.getElementById('email').value = user.email;
    document.getElementById('address').value = user.address;
    
    formTitle.textContent = 'Edit User';
    submitBtn.textContent = 'Update';
    cancelBtn.hidden = false;
  } catch (error) {
    console.error('Error loading user:', error);
    showMessage(`Error: ${error.message}`, 'error');
  }
}

// Delete user
async function deleteUser(userId) {
  if (!confirm('Are you sure?')) return;
  
  try {
    console.log('Deleting user:', userId);
    const response = await fetch(`${API_BASE}/user/${userId}`, { method: 'DELETE' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    showMessage('User deleted', 'success');
    loadUsers();
  } catch (error) {
    console.error('Error deleting user:', error);
    showMessage(`Error: ${error.message}`, 'error');
  }
}

// Reset form
function resetForm() {
  document.getElementById('user-id').value = '';
  form.reset();
  formTitle.textContent = 'Create User';
  submitBtn.textContent = 'Save';
  cancelBtn.hidden = true;
}

// Event listeners
refreshBtn.addEventListener('click', loadUsers);
cancelBtn.addEventListener('click', resetForm);

// Load users on page load
console.log('Page loaded. Loading initial user list...');
loadUsers();
