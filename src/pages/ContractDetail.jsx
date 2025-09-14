import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function ContractDetail() {
  const { id } = useParams(); // get :id from URL
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/contracts.json') // make sure contracts.json is in /public
      .then(res => res.json())
      .then(data => {
        const found = data.find(c => c.id === id);
        if (!found) setError('Contract not found');
        setContract(found);
      })
      .catch(() => setError('Error loading contract'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!contract) return null;

  return (
    <div className="p-6 space-y-6 max-w-3xl mx-auto">
      {/* Contract Metadata */}
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold mb-2">{contract.name}</h1>
        <p>Parties: {contract.parties}</p>
        <p>Start: {contract.start || 'N/A'} | Expiry: {contract.expiry}</p>
        <p>Status: {contract.status} | Risk: {contract.risk}</p>
      </div>

      {/* Clauses */}
      {contract.clauses && contract.clauses.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-2">Clauses:</h2>
          <ul className="space-y-2">
            {contract.clauses.map((clause, idx) => (
              <li key={idx} className="border rounded p-3 bg-gray-50">
                <p className="font-bold">{clause.title}</p>
                <p>{clause.summary}</p>
                <p className="text-sm text-gray-600">Confidence: {clause.confidence}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* AI Insights */}
      {contract.insights && contract.insights.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-2 mt-4">AI Insights:</h2>
          <ul className="space-y-2">
            {contract.insights.map((insight, idx) => (
              <li key={idx} className="p-3 rounded border-l-4"
                  style={{
                    borderColor:
                      insight.risk === 'High'
                        ? 'red'
                        : insight.risk === 'Medium'
                        ? 'orange'
                        : 'green',
                  }}
              >
                <p className="font-bold">{insight.risk}</p>
                <p>{insight.message}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Evidence */}
      {contract.evidence && contract.evidence.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-2 mt-4">Evidence:</h2>
          <ul className="space-y-2">
            {contract.evidence.map((evi, idx) => (
              <li key={idx} className="border rounded p-3 bg-gray-50">
                <p className="font-bold">{evi.source}</p>
                <p>{evi.snippet}</p>
                <p className="text-sm text-gray-600">Relevance: {evi.relevance}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
