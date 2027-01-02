import { useCallback, useEffect, useState } from 'react';
import { deactivateSupportAccount, listSupportAccounts } from '../services/api.js';

// RA-09: the Super Admin can deactivate a support account, which ends its
// sessions immediately. Deactivating asks for a second click to confirm.
export default function SupportAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [confirmId, setConfirmId] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listSupportAccounts();
      setAccounts(Array.isArray(data.accounts) ? data.accounts : []);
    } catch (err) {
      setError(err.message || 'Could not load support accounts.');
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function onDeactivate(account) {
    setBusyId(account.id); setError(''); setNotice('');
    try {
      await deactivateSupportAccount(account.id);
      setNotice(`${account.email} has been deactivated and signed out.`);
      await load();
    } catch (err) {
      setError(err.message || 'Could not deactivate the account.');
    } finally { setBusyId(null); setConfirmId(null); }
  }

  return (
    <div className="pending-invites support-accounts">
      <p className="invite-info-title">Support accounts</p>
      {notice ? <div className="success-banner" role="status">{notice}</div> : null}
      {error ? <div className="banner" role="alert">{error}</div> : null}
      {loading ? (
        <p className="note" role="status">Loading support accounts…</p>
      ) : accounts.length === 0 ? (
        <p className="note">No support accounts yet.</p>
      ) : (
        <ul className="pending-list">
          {accounts.map((account) => (
            <li key={account.id} className="pending-item">
              <div className="pending-meta">
                <span className="pending-email">{account.email}</span>
                <span className="pending-detail">
                  {account.name}
                  {account.deactivatedAt ? ' · Deactivated' : ' · Active'}
                </span>
              </div>
              {account.deactivatedAt ? null : (
                <div className="pending-actions">
                  {confirmId === account.id ? (
                    <>
                      <button type="button" className="btn btn-secondary pending-btn"
                        disabled={busyId === account.id} onClick={() => onDeactivate(account)}>
                        {busyId === account.id ? 'Working…' : 'Confirm deactivate'}
                      </button>
                      <button type="button" className="btn btn-secondary pending-btn"
                        disabled={busyId === account.id} onClick={() => setConfirmId(null)}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button type="button" className="btn btn-secondary pending-btn"
                      onClick={() => setConfirmId(account.id)}>
                      Deactivate
                    </button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
