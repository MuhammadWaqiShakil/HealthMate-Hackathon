import React, { useEffect, useState } from 'react';
import api from '../api/apiClient';
import { useParams } from 'react-router-dom';

export default function ViewReport(){
  const { id } = useParams();
  const [report, setReport] = useState(null);

  useEffect(() => {
    (async ()=>{
      try {
        const { data } = await api.get(`/reports/${id}`);
        setReport(data);
      } catch(err){ console.error(err); }
    })();
  }, [id]);

  if(!report) return <div>Loading...</div>;
  const ai = report.aiInsight || {};
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{report.originalName}</h1>
      <div className="mt-4">
        <a href={report.url} target="_blank" rel="noreferrer">Open file</a>
      </div>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">AI Summary (English)</h2>
        <p>{ai.englishSummary}</p>
        <h2 className="text-lg font-semibold mt-4">Roman Urdu</h2>
        <p>{ai.romanUrduSummary}</p>
        <h3 className="mt-4 font-semibold">Highlights</h3>
        <ul>{(ai.highlights||[]).map((h,i)=>(<li key={i}>• {h}</li>))}</ul>
        <h3 className="mt-4 font-semibold">Suggested questions for doctor</h3>
        <ul>{(ai.suggestedQuestions||[]).map((q,i)=>(<li key={i}>• {q}</li>))}</ul>
      </section>
    </div>
  );
}
