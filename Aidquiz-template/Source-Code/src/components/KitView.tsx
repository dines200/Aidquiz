import { useState } from 'react';
import { CheckSquare, Square, PhoneCall, Trash2, Plus } from 'lucide-react';
import type { EmergencyContact, KitItem } from '../types';

interface Props {
  items: KitItem[];
  checkedIds: string[];
  onToggleItem: (id: string) => void;
  contacts: EmergencyContact[];
  onAddContact: (contact: Omit<EmergencyContact, 'id'>) => void;
  onRemoveContact: (id: string) => void;
}

export function KitView({
  items,
  checkedIds,
  onToggleItem,
  contacts,
  onAddContact,
  onRemoveContact,
}: Props) {
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [phone, setPhone] = useState('');

  const percent = items.length > 0 ? Math.round((checkedIds.length / items.length) * 100) : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onAddContact({
      name: name.trim(),
      relation: relation.trim() || 'Emergency Contact',
      phone: phone.trim(),
    });
    setName('');
    setRelation('');
    setPhone('');
  };

  return (
    <>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>
          Preparing &amp; Emergency Kit
        </h2>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
          Build your readiness checklist and contacts—saved offline on this device.
        </p>
      </div>

      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <strong style={{ fontSize: 14 }}>Preparedness Checklist</strong>
          <strong style={{ fontSize: 14, color: 'var(--teal)' }}>{percent}%</strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
          {checkedIds.length} of {items.length} essential items ready.
        </p>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              className={`kit-item ${checked ? 'checked' : ''}`}
              onClick={() => onToggleItem(item.id)}
              style={{ width: '100%', textAlign: 'left' }}
            >
              {checked ? (
                <CheckSquare size={20} color="var(--teal)" style={{ flexShrink: 0 }} />
              ) : (
                <Square size={20} color="var(--text-muted)" style={{ flexShrink: 0 }} />
              )}
              <div>
                <div className="kit-name">{item.name}</div>
                <div className="kit-note">{item.note}</div>
              </div>
            </button>
          );
        })}
      </section>

      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h3 className="section-title">Personal Emergency Contacts</h3>

        {contacts.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {contacts.map((c) => (
              <div
                key={c.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '10px 12px',
                  background: 'var(--surface-muted)',
                  borderRadius: 12,
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {c.relation} · {c.phone}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <a
                    href={`tel:${c.phone}`}
                    className="icon-btn"
                    style={{ width: 34, height: 34, color: 'var(--teal)' }}
                    aria-label={`Call ${c.name}`}
                  >
                    <PhoneCall size={15} />
                  </a>
                  <button
                    className="icon-btn"
                    style={{ width: 34, height: 34, color: 'var(--red)' }}
                    onClick={() => onRemoveContact(c.id)}
                    aria-label={`Remove ${c.name}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <form className="input-row" onSubmit={handleSubmit}>
          <input
            className="text-input"
            placeholder="Contact name (e.g. Mom, Neighbor)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="text-input"
            placeholder="Relation (optional)"
            value={relation}
            onChange={(e) => setRelation(e.target.value)}
          />
          <input
            className="text-input"
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button
            type="submit"
            className="secondary-btn"
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
          >
            <Plus size={15} /> Add Contact
          </button>
        </form>
      </section>
    </>
  );
}
