// Local storage database — will be replaced with Supabase later

function getMembers() {
  return JSON.parse(localStorage.getItem("members") || "[]");
}

function saveMembers(members) {
  localStorage.setItem("members", JSON.stringify(members));
}

function getMemberById(id) {
  return getMembers().find((m) => m.id === id);
}

function addMember(member) {
  const members = getMembers();
  member.id = Date.now().toString();
  member.createdAt = new Date().toISOString();
  members.push(member);
  saveMembers(members);
  return member;
}

function updateMember(id, data) {
  const members = getMembers();
  const index = members.findIndex((m) => m.id === id);
  if (index !== -1) {
    members[index] = { ...members[index], ...data };
    saveMembers(members);
  }
}

function deleteMember(id) {
  const members = getMembers().filter((m) => m.id !== id);
  saveMembers(members);
}

function getDaysUntilExpiry(endDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const end = new Date(endDate);
  end.setHours(0, 0, 0, 0);
  return Math.ceil((end - today) / (1000 * 60 * 60 * 24));
}

function getStatus(endDate) {
  const days = getDaysUntilExpiry(endDate);
  if (days < 0) return "expired";
  if (days <= 7) return "soon";
  return "active";
}

function guardAuth() {
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "index.html";
  }
}
