import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchContracts } from '../../utils.jsx/api';
import useDebounce from '../../hooks/useDebounce';

export default function ContractsTable() {
  const [contracts, setContracts] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const debounced = useDebounce(search, 300);

  useEffect(() => {
    fetchContracts()
      .then(setContracts)
      .catch(() => setError('Error loading contracts'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = contracts.filter(c =>
    c.name.toLowerCase().includes(debounced.toLowerCase()) ||
    c.parties.toLowerCase().includes(debounced.toLowerCase())
  );

  if (loading) return <p>Loading…</p>;
  if (error) return <p>{error}</p>;
  if (!filtered.length) return <p>No contracts yet</p>;

  return (
    <div>
      <input
        className="border p-2 mb-4 w-full"
        placeholder="Search by name or parties"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Parties</th>
            <th className="p-2">Expiry</th>
            <th className="p-2">Status</th>
            <th className="p-2">Risk</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(c => (
            <tr key={c.id} className="border-t hover:bg-gray-50">
              <td className="p-2"><Link to={`/contracts/${c.id}`} className="text-blue-600">{c.name}</Link></td>
              <td className="p-2">{c.parties}</td>
              <td className="p-2">{c.expiry}</td>
              <td className="p-2">{c.status}</td>
              <td className="p-2">{c.risk}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
