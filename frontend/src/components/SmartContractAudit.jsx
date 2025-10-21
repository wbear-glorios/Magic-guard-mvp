import React, { useState } from 'react';
import axios from 'axios';

const SmartContractAudit = () => {
  const [formData, setFormData] = useState({
    contractAddress: '',
    contractCode: '',
    blockchain: 'ethereum'
  });
  const [audit, setAudit] = useState(null);
  const [loading, setLoading] = useState(false);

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
      const response = await axios.post('/api/contracts/audit', formData);
      setAudit(response.data);
      setFormData({
        contractAddress: '',
        contractCode: '',
        blockchain: 'ethereum'
      });
    } catch (error) {
      console.error('Error auditing contract:', error);
      alert('Error auditing contract');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contract-audit">
      <h1>Smart Contract Security Audit</h1>
      
      <form onSubmit={handleSubmit} className="audit-form">
        <div className="form-group">
          <label>Contract Address:</label>
          <input
            type="text"
            name="contractAddress"
            value={formData.contractAddress}
            onChange={handleChange}
            required
            placeholder="0x..."
          />
        </div>

        <div className="form-group">
          <label>Blockchain:</label>
          <select name="blockchain" value={formData.blockchain} onChange={handleChange}>
            <option value="ethereum">Ethereum</option>
            <option value="bsc">Binance Smart Chain</option>
            <option value="polygon">Polygon</option>
            <option value="solana">Solana</option>
          </select>
        </div>

        <div className="form-group">
          <label>Contract Code (Solidity):</label>
          <textarea
            name="contractCode"
            value={formData.contractCode}
            onChange={handleChange}
            rows="10"
            placeholder="Paste your Solidity contract code here..."
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Auditing...' : 'Audit Contract'}
        </button>
      </form>

      {audit && (
        <div className="audit-result">
          <h2>Audit Results</h2>
          
          <div className="security-score">
            <h3>Security Score: {audit.audit.securityScore}/100</h3>
            <p className={`audit-status ${audit.audit.auditStatus.toLowerCase()}`}>
              Status: {audit.audit.auditStatus}
            </p>
          </div>
          
          <div className="vulnerabilities">
            <h4>Detected Vulnerabilities:</h4>
            {audit.audit.vulnerabilities.length === 0 ? (
              <p className="no-vulnerabilities">No vulnerabilities detected! ✅</p>
            ) : (
              <ul>
                {audit.audit.vulnerabilities.map((vuln, index) => (
                  <li key={index} className="vulnerability-item">
                    {vuln}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="recommendations">
            <h4>Recommendations:</h4>
            <p>
              {audit.audit.securityScore >= 80 
                ? 'Contract appears secure. Proceed with normal usage.'
                : 'Consider reviewing the contract with a security expert before deployment.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartContractAudit;