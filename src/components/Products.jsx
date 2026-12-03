import Icon from './Icon'
import { products } from '../data/products'
import { useLanguage } from '../context/LanguageContext'
import '../css/Products.css'

function Products() {
  const { lang, t } = useLanguage()
  const el = lang === 'el'

  return (
    <section id="products" className="products section">
      <div className="container">
        <div className="section-header">
          <h2>{t.products.h2}</h2>
          <p>{t.products.p}</p>
        </div>

        <ul className="products__board">
          {products.map((product) => (
            <li key={product.id} className="product">
              <Icon name={product.icon} size={40} className="product__icon" />
              <h3>{el ? product.name_el : product.name}</h3>
              <p>{el ? product.description_el : product.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Products
