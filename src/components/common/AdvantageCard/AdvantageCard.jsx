import './AdvantageCard.scss'

export default function AdvantageCard({ item }) {
  return (
    <div className="advantage-card">
      <div className="advantage-card__icon-wrap">
        <span className="material-symbols-outlined">{item.icon}</span>
      </div>
      <h3 className="advantage-card__title">{item.title}</h3>
      <p className="advantage-card__desc">{item.desc}</p>
    </div>
  )
}
