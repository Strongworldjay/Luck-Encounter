import './RewardRollButton.css';

export default function RewardRollButton({ rerolls, className = '', disabled, onClick, children }) {
  const count = rerolls.toLocaleString();
  const description = `${count} ${rerolls === 1 ? 'reroll' : 'rerolls'}`;
  return <button
    type="button"
    className={`app-btn app-btn--primary reward-roll-button ${className}`}
    disabled={disabled}
    onClick={onClick}
    aria-description={description}
  >
    {children}
    <span className="reward-reroll-badge" title={description} aria-hidden="true">
      <span>↻</span><span>{count}</span>
    </span>
  </button>;
}
