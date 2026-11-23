import { useState } from 'react'
import Badge from '../Badge/Badge'
import Button from '../Button/Button'
import './ProductCard.scss'

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false)

  return (
    <article className="product-card" data-code={product.code}>
      <div className="product-card__media">
        <div className="product-card__badges">
          {product.tag && (
            <Badge variant="primary">{product.tag}</Badge>
          )}
          <Badge variant="subtle" icon="inventory_2">
            {product.packaging}
          </Badge>
        </div>

        {!imgError && product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="product-card__img"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="product-card__placeholder">
            <span className="material-symbols-outlined">construction</span>
            <span>{product.code}</span>
          </div>
        )}
      </div>

      <div className="product-card__content">
        <span className="product-card__meta">{product.category}</span>
        <h3 className="product-card__title">{product.title}</h3>

        <ul className="product-card__features">
          {product.features.map((item, idx) => (
            <li key={idx}>
              <span className="material-symbols-outlined">check_circle</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="product-card__footer">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            icon="arrow_back"
            iconPosition="end"
            href="#products"
          >
            مشاهده مشخصات فنی
          </Button>
        </div>
      </div>
    </article>
  )
}
