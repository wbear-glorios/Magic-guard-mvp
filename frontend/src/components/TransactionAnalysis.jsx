import React, { useState } from 'react';
import axios from 'axios';

const TransactionAnalysis = () => {
  const [formData, setFormData] = useState({
    fromAddress: '',
    toAddress: '',
    amount: '',
    token: 'ETH',
    walletAge: '',
    transactionCount: '',
    description: ''
  });
  const [analysis, setAnalysis] = useState(null);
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
      const response = await axios.post('/api/transactions/analyze', {
        ...formData,
        amount: parseFloat(formData.amount),
        walletAge: parseInt(formData.walletAge),
        transactionCount: parseInt(formData.transactionCount)
      });
      
      setAnalysis(response.data);
      setFormData({
        fromAddress: '',
        toAddress: '',
        amount: '',
        token: 'ETH',
        walletAge: '',
        transactionCount: '',
        description: ''
      });
    } catch (error) {
      console.error('Error analyzing transaction:', error);
      alert('Error analyzing transaction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transaction-analysis">
      <h1>Transaction Risk Analysis</h1>
      
      <form onSubmit={handleSubmit} className="analysis-form">
        <div className="form-row">
          <div className="form-group">
            <label>From Address:</label>
            <input
              type="text"
              name="fromAddress"
              value={formData.fromAddress}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>To Address:</label>
            <input
              type="text"
              name="toAddress"
              value={formData.toAddress}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Amount:</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Token:</label>
            <select name="token" value={formData.token} onChange={handleChange}>
              <option value="ETH">ETH</option>
              <option value="BTC">BTC</option>
              <option value="USDT">USDT</option>
              <option value="USDC">USDC</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Wallet Age (days):</label>
            <input
              type="number"
              name="walletAge"
              value={formData.walletAge}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Transaction Count:</label>
            <input
              type="number"
              name="transactionCount"
              value={formData.transactionCount}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Analyzing...' : 'Analyze Transaction'}
        </button>
      </form>

      {analysis && (
        <div className={`analysis-result ${analysis.analysis.riskLevel}`}>
          <h2>Analysis Result</h2>
          <div className="risk-score">
            <h3>Risk Score: {analysis.analysis.riskScore}/100</h3>
            <p className={`risk-level ${analysis.analysis.riskLevel}`}>
              Risk Level: {analysis.analysis.riskLevel.toUpperCase()}
            </p>
          </div>
          
          <div className="risk-factors">
            <h4>Risk Factors:</h4>
            <ul>
              {analysis.analysis.riskFactors.map((factor, index) => (
                <li key={index}>{factor}</li>
              ))}
            </ul>
          </div>

          <div className="recommendation">
            <h4>Recommendation:</h4>
            <p>{analysis.analysis.recommendation}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionAnalysis;