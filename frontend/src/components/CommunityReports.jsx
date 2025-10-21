import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CommunityReports = () => {
  const [reports, setReports] = useState([]);
  const [formData, setFormData] = useState({
    transactionId: '',
    description: '',
    evidence: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await axios.get('/api/reports');
      setReports(response.data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await axios.post('/api/reports', formData);
      setFormData({
        transactionId: '',
        description: '',
        evidence: ''
      });
      fetchReports(); // Refresh the list
      alert('Report submitted successfully!');
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('Error submitting report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="community-reports">
      <h1>Community Scam Reports</h1>

      <div className="reports-container">
        <div className="submit-report">
          <h2>Submit New Report</h2>
          <form onSubmit={handleSubmit} className="report-form">
            <div className="form-group">
              <label>Transaction ID/Address:</label>
              <input
                type="text"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleChange}
                required
                placeholder="Transaction hash or wallet address"
              />
            </div>

            <div className="form-group">
              <label>Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="Describe the scam or suspicious activity..."
                required
              />
            </div>

            <div className="form-group">
              <label>Evidence (optional):</label>
              <textarea
                name="evidence"
                value={formData.evidence}
                onChange={handleChange}
                rows="3"
                placeholder="Any additional evidence or links..."
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </form>
        </div>

        <div className="reports-list">
          <h2>Recent Reports</h2>
          {reports.length === 0 ? (
            <p>No reports submitted yet.</p>
          ) : (
            <div className="reports-grid">
              {reports.map(report => (
                <div key={report.id} className="report-card">
                  <div className="report-header">
                    <span className="report-id">Report #{report.id}</span>
                    <span className={`report-status ${report.status}`}>
                      {report.status}
                    </span>
                  </div>
                  
                  <div className="report-content">
                    <p><strong>Transaction:</strong> {report.transactionId}</p>
                    <p><strong>Description:</strong> {report.description}</p>
                    {report.evidence && (
                      <p><strong>Evidence:</strong> {report.evidence}</p>
                    )}
                  </div>

                  <div className="report-footer">
                    <span className="report-date">
                      {new Date(report.createdAt).toLocaleDateString()}
                    </span>
                    <span className="report-votes">
                      Votes: {report.votes || 0}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunityReports;