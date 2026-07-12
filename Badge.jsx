const BADGE_MAP = {
  available: 'bd-badge-available',
  unavailable: 'bd-badge-unavailable',
  emergency: 'bd-badge-emergency',
  urgent: 'bd-badge-emergency',
  normal: 'bd-badge-available',
  pending: 'bd-badge-pending',
  accepted: 'bd-badge-available',
  rejected: 'bd-badge-unavailable',
  in_progress: 'bd-badge-pending',
  fulfilled: 'bd-badge-fulfilled',
  cancelled: 'bd-badge-unavailable'
};

const Badge = ({ value }) => (
  <span className={`badge rounded-pill px-3 py-2 ${BADGE_MAP[value] || 'bg-secondary'}`}>
    {value?.replace('_', ' ')}
  </span>
);

export default Badge;