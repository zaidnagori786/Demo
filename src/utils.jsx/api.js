export async function fetchContracts() {
  const res = await fetch('/contracts.json');
  if (!res.ok) throw new Error('Failed to load contracts');
  return res.json();
}

export async function fetchContractById(id) {
  const data = await fetchContracts();
  return data.find(c => c.id === id);
}
